const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

// Import database configuration
const { pool, testConnection } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Test database connection
testConnection();

// Import routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// JWT middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// Admin middleware
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database: ${process.env.DB_NAME || 'project_madagascar_travel_agency'}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

    module.exports = app;

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const [users] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // Check password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name, phone: user.phone, role: user.role }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Circuits routes
app.get('/api/circuits', async (req, res) => {
  try {
    const [circuits] = await db.execute(
      'SELECT * FROM circuits WHERE status = ? ORDER BY created_at DESC',
      ['active']
    );
    res.json(circuits);
  } catch (error) {
    console.error('Get circuits error:', error);
    res.status(500).json({ error: 'Failed to fetch circuits' });
  }
});

app.get('/api/circuits/:id', async (req, res) => {
  try {
    const [circuits] = await db.execute(
      'SELECT * FROM circuits WHERE id = ? AND status = ?',
      [req.params.id, 'active']
    );

    if (circuits.length === 0) {
      return res.status(404).json({ error: 'Circuit not found' });
    }

    res.json(circuits[0]);
  } catch (error) {
    console.error('Get circuit error:', error);
    res.status(500).json({ error: 'Failed to fetch circuit' });
  }
});

app.post('/api/circuits', authenticateToken, requireAdmin, upload.single('featured_image'), async (req, res) => {
  try {
    const { name, description, price, duration_days, max_participants, difficulty } = req.body;
    const featured_image = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await db.execute(
      'INSERT INTO circuits (name, description, price, duration_days, max_participants, featured_image, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, description, parseFloat(price), parseInt(duration_days), max_participants ? parseInt(max_participants) : null, featured_image, difficulty]
    );

    res.status(201).json({
      message: 'Circuit created successfully',
      circuit: { id: result.insertId, name, description, price, duration_days, max_participants, featured_image, difficulty }
    });
  } catch (error) {
    console.error('Create circuit error:', error);
    res.status(500).json({ error: 'Failed to create circuit' });
  }
});

app.put('/api/circuits/:id', authenticateToken, requireAdmin, upload.single('featured_image'), async (req, res) => {
  try {
    const { name, description, price, duration_days, max_participants, difficulty } = req.body;
    const featured_image = req.file ? `/uploads/${req.file.filename}` : null;

    let query = 'UPDATE circuits SET name = ?, description = ?, price = ?, duration_days = ?, max_participants = ?, difficulty = ?';
    let params = [name, description, parseFloat(price), parseInt(duration_days), max_participants ? parseInt(max_participants) : null, difficulty];

    if (featured_image) {
      query += ', featured_image = ?';
      params.push(featured_image);
    }

    query += ' WHERE id = ?';
    params.push(req.params.id);

    await db.execute(query, params);

    res.json({ message: 'Circuit updated successfully' });
  } catch (error) {
    console.error('Update circuit error:', error);
    res.status(500).json({ error: 'Failed to update circuit' });
  }
});

app.delete('/api/circuits/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    await db.execute('UPDATE circuits SET status = ? WHERE id = ?', ['inactive', req.params.id]);
    res.json({ message: 'Circuit deleted successfully' });
  } catch (error) {
    console.error('Delete circuit error:', error);
    res.status(500).json({ error: 'Failed to delete circuit' });
  }
});

// Bookings routes
app.get('/api/bookings', authenticateToken, async (req, res) => {
  try {
    let query = `
      SELECT b.*, c.name as circuit_name, u.first_name, u.last_name, u.email as user_email
      FROM bookings b
      JOIN circuits c ON b.circuit_id = c.id
      JOIN users u ON b.user_id = u.id
    `;

    if (req.user.role === 'client') {
      query += ' WHERE b.user_id = ?';
      const [bookings] = await db.execute(query, [req.user.id]);
      res.json(bookings);
    } else {
      const [bookings] = await db.execute(query);
      res.json(bookings);
    }
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

app.post('/api/bookings', authenticateToken, async (req, res) => {
  try {
    const { circuit_id, start_date, num_participants, notes, participants } = req.body;

    // Get circuit details
    const [circuits] = await db.execute('SELECT * FROM circuits WHERE id = ?', [circuit_id]);
    if (circuits.length === 0) {
      return res.status(404).json({ error: 'Circuit not found' });
    }

    const circuit = circuits[0];
    const total_price = circuit.price * num_participants;

    // Create booking
    const [result] = await db.execute(
      'INSERT INTO bookings (user_id, circuit_id, start_date, num_participants, total_price, notes) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, circuit_id, start_date, num_participants, total_price, notes]
    );

    // Add participants
    if (participants && participants.length > 0) {
      for (const participant of participants) {
        await db.execute(
          'INSERT INTO booking_participants (booking_id, full_name, email, phone) VALUES (?, ?, ?, ?)',
          [result.insertId, participant.full_name, participant.email, participant.phone]
        );
      }
    }

    res.status(201).json({
      message: 'Booking created successfully',
      booking: { id: result.insertId, circuit_id, start_date, num_participants, total_price, status: 'pending' }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

app.put('/api/bookings/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    await db.execute('UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Booking status updated successfully' });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
});

// Contact messages route
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    const [result] = await db.execute(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, subject, message]
    );

    res.status(201).json({
      message: 'Message sent successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Contact message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Start server
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(console.error);
