// API service for admin dashboard
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class AdminApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  // Helper method for API calls
  async apiCall(endpoint, options = {}) {
    const url = `${this.baseURL}/admin${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`,
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Dashboard
  async getDashboardStats() {
    return this.apiCall('/dashboard/stats');
  }

  // User Management
  async getUsers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/users?${query}`);
  }

  async createUser(userData) {
    return this.apiCall('/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async updateUser(userId, userData) {
    return this.apiCall(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    });
  }

  async deleteUser(userId) {
    return this.apiCall(`/users/${userId}`, {
      method: 'DELETE'
    });
  }

  // Financial Management
  async getFinancialData(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/financial/data?${query}`);
  }

  // Report Management
  async getReports(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/reports?${query}`);
  }

  async generateReport(reportData) {
    return this.apiCall('/reports/generate', {
      method: 'POST',
      body: JSON.stringify(reportData)
    });
  }

  // System Settings
  async getSettings() {
    return this.apiCall('/settings');
  }

  async updateSettings(settings) {
    return this.apiCall('/settings', {
      method: 'PUT',
      body: JSON.stringify({ settings })
    });
  }

  // Content Management
  async getContent(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/content?${query}`);
  }

  async createContent(contentData) {
    return this.apiCall('/content', {
      method: 'POST',
      body: JSON.stringify(contentData)
    });
  }

  // Email Marketing
  async getCampaigns(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/campaigns?${query}`);
  }

  async createCampaign(campaignData) {
    return this.apiCall('/campaigns', {
      method: 'POST',
      body: JSON.stringify(campaignData)
    });
  }

  // Review Management
  async getReviews(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/reviews?${query}`);
  }

  async updateReviewStatus(reviewId, statusData) {
    return this.apiCall(`/reviews/${reviewId}/status`, {
      method: 'PUT',
      body: JSON.stringify(statusData)
    });
  }

  // Inventory Management
  async getInventory(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/inventory?${query}`);
  }

  async addStockMovement(movementData) {
    return this.apiCall('/inventory/movement', {
      method: 'POST',
      body: JSON.stringify(movementData)
    });
  }

  // Bookings Management
  async getBookings(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/bookings?${query}`);
  }

  async updateBookingStatus(bookingId, statusData) {
    return this.apiCall(`/bookings/${bookingId}/status`, {
      method: 'PUT',
      body: JSON.stringify(statusData)
    });
  }

  // Circuits Management
  async getCircuits(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/circuits?${query}`);
  }

  async createCircuit(circuitData) {
    return this.apiCall('/circuits', {
      method: 'POST',
      body: JSON.stringify(circuitData)
    });
  }

  async updateCircuit(circuitId, circuitData) {
    return this.apiCall(`/circuits/${circuitId}`, {
      method: 'PUT',
      body: JSON.stringify(circuitData)
    });
  }

  async deleteCircuit(circuitId) {
    return this.apiCall(`/circuits/${circuitId}`, {
      method: 'DELETE'
    });
  }

  // Clients Management
  async getClients(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.apiCall(`/clients?${query}`);
  }

  // Utility methods for data transformation
  transformUsers(users) {
    return users.map(user => ({
      ...user,
      fullName: user.full_name,
      isVerified: user.is_verified,
      isActive: user.is_active,
      loyaltyPoints: user.loyalty_points,
      createdAt: user.created_at,
      updatedAt: user.updated_at
    }));
  }

  transformBookings(bookings) {
    return bookings.map(booking => ({
      ...booking,
      customerName: booking.customer_name,
      circuitName: booking.circuit_name,
      duration: booking.duration_days,
      totalPrice: parseFloat(booking.total_price),
      finalPrice: parseFloat(booking.final_price),
      createdAt: booking.created_at,
      updatedAt: booking.updated_at
    }));
  }

  transformFinancialData(data) {
    return {
      revenue: {
        total: parseFloat(data.revenue.total || 0),
        monthly: parseFloat(data.revenue.monthly || 0),
        pending: parseFloat(data.revenue.pending || 0),
        refunds: parseFloat(data.revenue.refunds || 0)
      },
      transactions: data.transactions.map(t => ({
        ...t,
        amount: parseFloat(t.amount),
        date: t.payment_date
      })),
      paymentMethods: data.paymentMethods.map(pm => ({
        ...pm,
        total: parseFloat(pm.total)
      })),
      revenueByMonth: data.revenueByMonth.map(rm => ({
        ...rm,
        revenue: parseFloat(rm.revenue),
        transactions: parseInt(rm.transactions)
      }))
    };
  }

  transformReviews(reviews) {
    return reviews.map(review => ({
      ...review,
      customerName: review.customer_name,
      circuitName: review.circuit_name,
      bookingReference: review.booking_reference,
      createdAt: review.created_at,
      updatedAt: review.updated_at
    }));
  }

  transformInventory(inventory) {
    return inventory.map(item => ({
      ...item,
      unitPrice: parseFloat(item.unit_price),
      lastUpdated: item.last_updated,
      createdAt: item.created_at,
      updatedAt: item.updated_at
    }));
  }
}

// Create singleton instance
const adminApi = new AdminApiService();

export default adminApi;
