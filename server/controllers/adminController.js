const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper function for queries
const query = async (sql, params) => {
  const connection = await pool.getConnection();
  try {
    const [results] = await connection.execute(sql, params);
    return results;
  } finally {
    connection.release();
  }
};

// Admin Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    // Récupérer les statistiques depuis la base de données
    const [
      totalUsers,
      totalBookings,
      totalRevenue,
      totalCircuits,
      activeBookings,
      pendingBookings,
      recentBookings,
      popularCircuits
    ] = await Promise.all([
      query('SELECT COUNT(*) as count FROM users WHERE role = "client"'),
      query('SELECT COUNT(*) as count FROM bookings'),
      query('SELECT SUM(final_price) as total FROM bookings WHERE payment_status = "paid"'),
      query('SELECT COUNT(*) as count FROM circuits WHERE status = "active"'),
      query('SELECT COUNT(*) as count FROM bookings WHERE status = "confirmed"'),
      query('SELECT COUNT(*) as count FROM bookings WHERE status = "pending"'),
      query(`
        SELECT b.*, u.full_name, c.name as circuit_name 
        FROM bookings b 
        JOIN users u ON b.user_id = u.id 
        JOIN circuits c ON b.circuit_id = c.id 
        ORDER BY b.created_at DESC 
        LIMIT 5
      `),
      query(`
        SELECT c.*, COUNT(b.id) as booking_count 
        FROM circuits c 
        LEFT JOIN bookings b ON c.id = b.circuit_id 
        WHERE c.status = "active" 
        GROUP BY c.id 
        ORDER BY booking_count DESC 
        LIMIT 5
      `)
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers: totalUsers[0].count,
          totalBookings: totalBookings[0].count,
          totalRevenue: totalRevenue[0].total || 0,
          totalCircuits: totalCircuits[0].count,
          activeBookings: activeBookings[0].count,
          pendingBookings: pendingBookings[0].count
        },
        recentBookings: recentBookings,
        popularCircuits: popularCircuits
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ success: false, message: 'Error fetching dashboard stats' });
  }
};

// User Management
exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', role = '', status = '' } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE 1=1';
    let queryParams = [];

    if (search) {
      whereClause += ' AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)';
      queryParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (role) {
      whereClause += ' AND role = ?';
      queryParams.push(role);
    }

    if (status) {
      whereClause += ' AND is_active = ?';
      queryParams.push(status === 'active' ? 1 : 0);
    }

    const [users, totalResult] = await Promise.all([
      query(`
        SELECT id, email, first_name, last_name, full_name, phone, role, 
               nationality, loyalty_points, is_verified, is_active, 
               last_login, created_at, updated_at
        FROM users 
        ${whereClause}
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM users 
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        users: users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0].total,
          pages: Math.ceil(totalResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ success: false, message: 'Error fetching users' });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { email, password, first_name, last_name, phone, role, nationality } = req.body;

    // Check if user exists
    const existingUser = await query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser[0].length > 0) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await query(`
      INSERT INTO users (email, password, first_name, last_name, phone, role, nationality, is_verified)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [email, hashedPassword, first_name, last_name, phone, role, nationality, role === 'admin' ? 1 : 0]);

    res.json({
      success: true,
      message: 'User created successfully',
      data: { id: result[0].insertId }
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ success: false, message: 'Error creating user' });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, phone, role, nationality, is_active } = req.body;

    const result = await query(`
      UPDATE users 
      SET first_name = ?, last_name = ?, phone = ?, role = ?, nationality = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [first_name, last_name, phone, role, nationality, is_active ? 1 : 0, id]);

    if (result[0].affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      message: 'User updated successfully'
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ success: false, message: 'Error updating user' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user has bookings
    const bookings = await query('SELECT COUNT(*) as count FROM bookings WHERE user_id = ?', [id]);
    if (bookings[0][0].count > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot delete user with existing bookings' 
      });
    }

    const result = await query('DELETE FROM users WHERE id = ?', [id]);

    if (result[0].affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ success: false, message: 'Error deleting user' });
  }
};

// Financial Management
exports.getFinancialData = async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    
    let dateFilter = '';
    if (period === 'day') {
      dateFilter = 'AND DATE(p.payment_date) = CURDATE()';
    } else if (period === 'week') {
      dateFilter = 'AND YEARWEEK(p.payment_date) = YEARWEEK(CURDATE())';
    } else if (period === 'month') {
      dateFilter = 'AND MONTH(p.payment_date) = MONTH(CURDATE()) AND YEAR(p.payment_date) = YEAR(CURDATE())';
    } else if (period === 'year') {
      dateFilter = 'AND YEAR(p.payment_date) = YEAR(CURDATE())';
    }

    const [
      totalRevenue,
      monthlyRevenue,
      pendingRevenue,
      refunds,
      transactions,
      paymentMethods,
      revenueByMonth
    ] = await Promise.all([
      query(`SELECT SUM(p.amount) as total FROM payments p WHERE p.payment_status = 'completed' ${dateFilter}`),
      query(`SELECT SUM(p.amount) as total FROM payments p WHERE p.payment_status = 'completed' AND MONTH(p.payment_date) = MONTH(CURDATE()) AND YEAR(p.payment_date) = YEAR(CURDATE())`),
      query(`SELECT SUM(b.final_price) as total FROM bookings b WHERE b.payment_status = 'pending'`),
      query(`SELECT SUM(p.amount) as total FROM payments p WHERE p.payment_status = 'refunded' ${dateFilter}`),
      query(`
        SELECT p.*, b.booking_reference, u.full_name as customer_name, c.name as circuit_name
        FROM payments p
        JOIN bookings b ON p.booking_id = b.id
        JOIN users u ON b.user_id = u.id
        JOIN circuits c ON b.circuit_id = c.id
        ORDER BY p.payment_date DESC
        LIMIT 50
      `),
      query(`
        SELECT payment_method, COUNT(*) as count, SUM(amount) as total
        FROM payments 
        WHERE payment_status = 'completed' ${dateFilter}
        GROUP BY payment_method
      `),
      query(`
        SELECT 
          DATE_FORMAT(payment_date, '%Y-%m') as month,
          SUM(amount) as revenue,
          COUNT(*) as transactions
        FROM payments 
        WHERE payment_status = 'completed'
        GROUP BY DATE_FORMAT(payment_date, '%Y-%m')
        ORDER BY month DESC
        LIMIT 12
      `)
    ]);

    res.json({
      success: true,
      data: {
        revenue: {
          total: totalRevenue[0].total || 0,
          monthly: monthlyRevenue[0].total || 0,
          pending: pendingRevenue[0].total || 0,
          refunds: refunds[0].total || 0
        },
        transactions: transactions,
        paymentMethods: paymentMethods,
        revenueByMonth: revenueByMonth
      }
    });
  } catch (error) {
    console.error('Financial data error:', error);
    res.status(500).json({ success: false, message: 'Error fetching financial data' });
  }
};

// Report Management
exports.getReports = async (req, res) => {
  try {
    const { type = 'all', status = 'all', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE 1=1';
    let queryParams = [];

    if (type !== 'all') {
      whereClause += ' AND type = ?';
      queryParams.push(type);
    }

    if (status !== 'all') {
      whereClause += ' AND status = ?';
      queryParams.push(status);
    }

    const [reports, totalResult] = await Promise.all([
      query(`
        SELECT * FROM reports 
        ${whereClause}
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM reports 
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        reports: reports[0],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0][0].total,
          pages: Math.ceil(totalResult[0][0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ success: false, message: 'Error fetching reports' });
  }
};

exports.generateReport = async (req, res) => {
  try {
    const { type, title, filters } = req.body;
    
    let reportData = {};
    
    switch (type) {
      case 'financial':
        const [revenue, expenses, profit] = await Promise.all([
          query('SELECT SUM(final_price) as total FROM bookings WHERE payment_status = "paid"'),
          query('SELECT SUM(amount) as total FROM payments WHERE payment_status = "completed"'),
          query('SELECT (SELECT SUM(final_price) FROM bookings WHERE payment_status = "paid") - (SELECT SUM(amount) FROM payments WHERE payment_status = "completed") as profit')
        ]);
        reportData = {
          revenue: revenue[0][0].total || 0,
          expenses: expenses[0][0].total || 0,
          profit: profit[0][0].profit || 0
        };
        break;
        
      case 'booking':
        const [bookingsByStatus, bookingsByMonth] = await Promise.all([
          query('SELECT status, COUNT(*) as count FROM bookings GROUP BY status'),
          query('SELECT DATE_FORMAT(created_at, "%Y-%m") as month, COUNT(*) as count FROM bookings GROUP BY DATE_FORMAT(created_at, "%Y-%m") ORDER BY month DESC LIMIT 12')
        ]);
        reportData = {
          byStatus: bookingsByStatus[0],
          byMonth: bookingsByMonth[0]
        };
        break;
        
      case 'user':
        const [usersByRole, usersByMonth] = await Promise.all([
          query('SELECT role, COUNT(*) as count FROM users GROUP BY role'),
          query('SELECT DATE_FORMAT(created_at, "%Y-%m") as month, COUNT(*) as count FROM users GROUP BY DATE_FORMAT(created_at, "%Y-%m") ORDER BY month DESC LIMIT 12')
        ]);
        reportData = {
          byRole: usersByRole[0],
          byMonth: usersByMonth[0]
        };
        break;
        
      default:
        return res.status(400).json({ success: false, message: 'Invalid report type' });
    }

    // Save report to database
    const result = await query(`
      INSERT INTO reports (title, type, status, data, created_by)
      VALUES (?, ?, 'completed', ?, ?)
    `, [title, type, JSON.stringify(reportData), req.user.id]);

    res.json({
      success: true,
      message: 'Report generated successfully',
      data: {
        reportId: result[0].insertId,
        reportData
      }
    });
  } catch (error) {
    console.error('Generate report error:', error);
    res.status(500).json({ success: false, message: 'Error generating report' });
  }
};

// System Settings
exports.getSettings = async (req, res) => {
  try {
    const settings = await query('SELECT * FROM system_settings ORDER BY key_name');
    
    res.json({
      success: true,
      data: settings
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ success: false, message: 'Error fetching settings' });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const { settings } = req.body;
    
    for (const [key, value] of Object.entries(settings)) {
      await query(`
        UPDATE system_settings 
        SET value = ?, updated_at = CURRENT_TIMESTAMP
        WHERE key_name = ?
      `, [value, key]);
    }

    res.json({
      success: true,
      message: 'Settings updated successfully'
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ success: false, message: 'Error updating settings' });
  }
};

// Content Management
exports.getContent = async (req, res) => {
  try {
    const { type = 'all', status = 'published', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE 1=1';
    let queryParams = [];

    if (type !== 'all') {
      whereClause += ' AND type = ?';
      queryParams.push(type);
    }

    if (status !== 'all') {
      whereClause += ' AND status = ?';
      queryParams.push(status);
    }

    const [content, totalResult] = await Promise.all([
      query(`
        SELECT c.*, u.full_name as author_name
        FROM content_pages c
        JOIN users u ON c.author_id = u.id
        ${whereClause}
        ORDER BY c.created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM content_pages 
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        content: content[0],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0][0].total,
          pages: Math.ceil(totalResult[0][0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get content error:', error);
    res.status(500).json({ success: false, message: 'Error fetching content' });
  }
};

exports.createContent = async (req, res) => {
  try {
    const { title, slug, content, excerpt, type, status, featured_image, seo_title, seo_description, tags } = req.body;

    const result = await query(`
      INSERT INTO content_pages (title, slug, content, excerpt, type, status, featured_image, seo_title, seo_description, tags, author_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [title, slug, content, excerpt, type, status, featured_image, seo_title, seo_description, JSON.stringify(tags), req.user.id]);

    res.json({
      success: true,
      message: 'Content created successfully',
      data: { id: result[0].insertId }
    });
  } catch (error) {
    console.error('Create content error:', error);
    res.status(500).json({ success: false, message: 'Error creating content' });
  }
};

// Email Marketing
exports.getCampaigns = async (req, res) => {
  try {
    const { status = 'all', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = status !== 'all' ? 'WHERE status = ?' : 'WHERE 1=1';
    let queryParams = status !== 'all' ? [status] : [];

    const [campaigns, totalResult] = await Promise.all([
      query(`
        SELECT c.*, u.full_name as created_by_name
        FROM email_campaigns c
        JOIN users u ON c.created_by = u.id
        ${whereClause}
        ORDER BY c.created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM email_campaigns 
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        campaigns: campaigns[0],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0][0].total,
          pages: Math.ceil(totalResult[0][0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get campaigns error:', error);
    res.status(500).json({ success: false, message: 'Error fetching campaigns' });
  }
};

exports.createCampaign = async (req, res) => {
  try {
    const { name, subject, content, type, target_audience, scheduled_for } = req.body;

    const result = await query(`
      INSERT INTO email_campaigns (name, subject, content, type, target_audience, scheduled_for, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [name, subject, content, type, JSON.stringify(target_audience), scheduled_for, req.user.id]);

    res.json({
      success: true,
      message: 'Campaign created successfully',
      data: { id: result[0].insertId }
    });
  } catch (error) {
    console.error('Create campaign error:', error);
    res.status(500).json({ success: false, message: 'Error creating campaign' });
  }
};

// Review Management
exports.getReviews = async (req, res) => {
  try {
    const { status = 'all', rating = 'all', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE 1=1';
    let queryParams = [];

    if (status !== 'all') {
      whereClause += ' AND r.status = ?';
      queryParams.push(status);
    }

    if (rating !== 'all') {
      whereClause += ' AND r.rating = ?';
      queryParams.push(parseInt(rating));
    }

    const [reviews, totalResult] = await Promise.all([
      query(`
        SELECT r.*, u.full_name as customer_name, c.name as circuit_name, b.booking_reference
        FROM reviews r
        JOIN users u ON r.user_id = u.id
        JOIN circuits c ON r.circuit_id = c.id
        JOIN bookings b ON r.booking_id = b.id
        ${whereClause}
        ORDER BY r.created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM reviews r
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        reviews: reviews[0],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0][0].total,
          pages: Math.ceil(totalResult[0][0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ success: false, message: 'Error fetching reviews' });
  }
};

exports.updateReviewStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, response } = req.body;

    const result = await query(`
      UPDATE reviews 
      SET status = ?, response = ?, response_by = ?, response_date = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [status, response, req.user.id, id]);

    if (result[0].affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    res.json({
      success: true,
      message: 'Review updated successfully'
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ success: false, message: 'Error updating review' });
  }
};

// Inventory Management
exports.getInventory = async (req, res) => {
  try {
    const { category = 'all', status = 'all', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE 1=1';
    let queryParams = [];

    if (category !== 'all') {
      whereClause += ' AND category = ?';
      queryParams.push(category);
    }

    if (status !== 'all') {
      whereClause += ' AND status = ?';
      queryParams.push(status);
    }

    const [inventory, totalResult] = await Promise.all([
      query(`
        SELECT * FROM inventory_items 
        ${whereClause}
        ORDER BY name ASC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM inventory_items 
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        inventory: inventory[0],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0][0].total,
          pages: Math.ceil(totalResult[0][0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({ success: false, message: 'Error fetching inventory' });
  }
};

exports.addStockMovement = async (req, res) => {
  try {
    const { item_id, movement_type, quantity, reason } = req.body;

    // Get current stock
    const [item] = await query('SELECT quantity FROM inventory_items WHERE id = ?', [item_id]);
    if (item[0].length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    const currentQuantity = item[0][0].quantity;
    const newQuantity = movement_type === 'in' ? currentQuantity + quantity : currentQuantity - quantity;

    if (newQuantity < 0) {
      return res.status(400).json({ success: false, message: 'Insufficient stock' });
    }

    // Update item quantity
    await query(`
      UPDATE inventory_items 
      SET quantity = ?, last_updated = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [newQuantity, item_id]);

    // Add stock movement
    await query(`
      INSERT INTO stock_movements (item_id, movement_type, quantity, reason, operator_id)
      VALUES (?, ?, ?, ?, ?)
    `, [item_id, movement_type, quantity, reason, req.user.id]);

    res.json({
      success: true,
      message: 'Stock movement recorded successfully'
    });
  } catch (error) {
    console.error('Add stock movement error:', error);
    res.status(500).json({ success: false, message: 'Error adding stock movement' });
  }
};

// Bookings Management
exports.getBookings = async (req, res) => {
  try {
    const { status = 'all', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = status !== 'all' ? 'WHERE b.status = ?' : 'WHERE 1=1';
    let queryParams = status !== 'all' ? [status] : [];

    const [bookings, totalResult] = await Promise.all([
      query(`
        SELECT b.*, u.full_name as customer_name, c.name as circuit_name, c.duration_days
        FROM bookings b
        JOIN users u ON b.user_id = u.id
        JOIN circuits c ON b.circuit_id = c.id
        ${whereClause}
        ORDER BY b.created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM bookings b
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        bookings: bookings,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0].total,
          pages: Math.ceil(totalResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ success: false, message: 'Error fetching bookings' });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, cancellation_reason } = req.body;

    const result = await query(`
      UPDATE bookings 
      SET status = ?, cancellation_reason = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [status, cancellation_reason, id]);

    if (result[0].affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully'
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ success: false, message: 'Error updating booking status' });
  }
};

// Circuits Management
exports.getCircuits = async (req, res) => {
  try {
    const { status = 'all', category = 'all', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE 1=1';
    let queryParams = [];

    if (status !== 'all') {
      whereClause += ' AND status = ?';
      queryParams.push(status);
    }

    if (category !== 'all') {
      whereClause += ' AND category = ?';
      queryParams.push(category);
    }

    const [circuits, totalResult] = await Promise.all([
      query(`
        SELECT c.*, u.full_name as created_by_name
        FROM circuits c
        LEFT JOIN users u ON c.created_by = u.id
        ${whereClause}
        ORDER BY c.created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM circuits c
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        circuits: circuits,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0].total,
          pages: Math.ceil(totalResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get circuits error:', error);
    res.status(500).json({ success: false, message: 'Error fetching circuits' });
  }
};

// Create Circuit
exports.createCircuit = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      short_description,
      price,
      original_price,
      duration_days,
      duration_nights,
      max_participants,
      min_participants,
      featured_image,
      difficulty,
      category,
      status,
      is_featured,
      rating = 0,
      review_count = 0,
      booking_count = 0
    } = req.body;

    console.log('Creating circuit with data:', { name, slug, description, price, difficulty, category, status });

    // Validation
    if (!name || !description || !price) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, description, and price are required' 
      });
    }

    // Generate slug if not provided
    const circuitSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    // Try simple insert first with basic fields
    const basicFields = [
      'name', 'slug', 'description', 'price', 'duration_days', 
      'max_participants', 'featured_image', 'difficulty', 'status'
    ];
    
    const basicValues = [
      name, circuitSlug, description, price, duration_days || 1,
      max_participants || 10, featured_image || '', difficulty || 'easy', status || 'active'
    ];
    
    const basicPlaceholders = basicFields.map(() => '?').join(', ');
    
    const sql = `
      INSERT INTO circuits (${basicFields.join(', ')})
      VALUES (${basicPlaceholders})
    `;
    
    console.log('SQL Query:', sql);
    console.log('Values:', basicValues);
    
    const [result] = await query(sql, basicValues);
    
    console.log('Insert result:', result);

    // Return the created circuit
    const [newCircuit] = await query('SELECT * FROM circuits WHERE id = ?', [result.insertId]);
    
    res.status(201).json({
      success: true,
      message: 'Circuit created successfully',
      data: newCircuit[0]
    });
  } catch (error) {
    console.error('Create circuit error:', error);
    console.error('Error details:', error.message);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating circuit',
      error: error.message 
    });
  }
};

// Update Circuit
exports.updateCircuit = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      slug,
      description,
      price,
      duration_days,
      max_participants,
      featured_image,
      difficulty,
      status
    } = req.body;

    console.log('Updating circuit with data:', { id, name, slug, description, price, difficulty, status });

    // Check if circuit exists
    const [existingCircuit] = await query('SELECT * FROM circuits WHERE id = ?', [id]);
    if (existingCircuit.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Circuit not found' 
      });
    }

    // Build dynamic update query
    const updateFields = [];
    const updateValues = [];
    
    if (name !== undefined) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }
    if (slug !== undefined) {
      updateFields.push('slug = ?');
      updateValues.push(slug);
    }
    if (description !== undefined) {
      updateFields.push('description = ?');
      updateValues.push(description);
    }
    if (price !== undefined) {
      updateFields.push('price = ?');
      updateValues.push(price);
    }
    if (duration_days !== undefined) {
      updateFields.push('duration_days = ?');
      updateValues.push(duration_days);
    }
    if (max_participants !== undefined) {
      updateFields.push('max_participants = ?');
      updateValues.push(max_participants);
    }
    if (featured_image !== undefined) {
      updateFields.push('featured_image = ?');
      updateValues.push(featured_image);
    }
    if (difficulty !== undefined) {
      updateFields.push('difficulty = ?');
      updateValues.push(difficulty);
    }
    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }
    
    updateFields.push('updated_at = NOW()');
    updateValues.push(id);
    
    const sql = `UPDATE circuits SET ${updateFields.join(', ')} WHERE id = ?`;
    
    console.log('Update SQL:', sql);
    console.log('Update values:', updateValues);
    
    await query(sql, updateValues);

    // Return updated circuit
    const [updatedCircuit] = await query('SELECT * FROM circuits WHERE id = ?', [id]);
    
    res.json({
      success: true,
      message: 'Circuit updated successfully',
      data: updatedCircuit[0]
    });
  } catch (error) {
    console.error('Update circuit error:', error);
    console.error('Error details:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating circuit',
      error: error.message 
    });
  }
};

// Delete Circuit
exports.deleteCircuit = async (req, res) => {
  try {
    const { id } = req.params;

    console.log('Deleting circuit with id:', id);

    // Check if circuit exists
    const [existingCircuit] = await query('SELECT * FROM circuits WHERE id = ?', [id]);
    if (existingCircuit.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Circuit not found' 
      });
    }

    // Simple delete without booking check for now
    await query('DELETE FROM circuits WHERE id = ?', [id]);
    
    res.json({
      success: true,
      message: 'Circuit deleted successfully'
    });
  } catch (error) {
    console.error('Delete circuit error:', error);
    console.error('Error details:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting circuit',
      error: error.message 
    });
  }
};

// Clients Management
exports.getClients = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE role = "client"';
    let queryParams = [];

    if (search) {
      whereClause += ' AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)';
      queryParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const [clients, totalResult] = await Promise.all([
      query(`
        SELECT id, email, first_name, last_name, full_name, phone, nationality, 
               loyalty_points, is_verified, last_login, created_at
        FROM users 
        ${whereClause}
        ORDER BY created_at DESC 
        LIMIT ? OFFSET ?
      `, [...queryParams, parseInt(limit), offset]),
      
      query(`
        SELECT COUNT(*) as total 
        FROM users 
        ${whereClause}
      `, queryParams)
    ]);

    res.json({
      success: true,
      data: {
        clients: clients,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: totalResult[0].total,
          pages: Math.ceil(totalResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get clients error:', error);
    res.status(500).json({ success: false, message: 'Error fetching clients' });
  }
};
