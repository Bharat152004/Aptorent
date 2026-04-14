// Mock API Helper - Provides utility functions for mock data management
import { mockData, defaultMockUser } from "./mockData";

export const mockDataHelper = {
  // Initialize app with demo user logged in
  initializeDemo: () => {
    // Set demo user as logged in
    const token = `mock_token_demo_${Date.now()}`;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(defaultMockUser));

    return {
      token,
      user: defaultMockUser,
    };
  },

  // Get all categories from rentals
  getAllCategories: () => {
    const categories = new Set();
    mockData.rentals.forEach((rental) => {
      if (rental.category) {
        categories.add(rental.category);
      }
    });
    return Array.from(categories);
  },

  // Get rentals by category with pagination
  getRentalsByCategory: (category, page = 1, limit = 12) => {
    const filtered = mockData.rentals.filter(
      (r) => r.category && r.category.toLowerCase() === category.toLowerCase(),
    );

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      rentals: filtered.slice(startIndex, endIndex),
      total: filtered.length,
      pages: Math.ceil(filtered.length / limit),
      currentPage: page,
    };
  },

  // Search rentals with pagination
  searchRentals: (query, page = 1, limit = 12) => {
    const searchTerm = query.toLowerCase();
    const filtered = mockData.rentals.filter(
      (r) =>
        (r.name && r.name.toLowerCase().includes(searchTerm)) ||
        (r.description && r.description.toLowerCase().includes(searchTerm)) ||
        (r.category && r.category.toLowerCase().includes(searchTerm)) ||
        (r.location && r.location.toLowerCase().includes(searchTerm)),
    );

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    return {
      rentals: filtered.slice(startIndex, endIndex),
      total: filtered.length,
      pages: Math.ceil(filtered.length / limit),
      currentPage: page,
    };
  },

  // Get user by ID
  getUserById: (userId) => {
    return mockData.users.find((u) => u.id === userId || u._id === userId);
  },

  // Get all user rentals
  getUserRentals: (userId) => {
    return mockData.rentals.filter((r) => r.userId === userId);
  },

  // Get user orders
  getUserOrders: (userId) => {
    return mockData.orders.filter((o) => o.userId === userId);
  },

  // Get user order details
  getOrderDetails: (orderId) => {
    return mockData.orders.find((o) => o.id === orderId || o._id === orderId);
  },

  // Add review to rental
  addReview: (rentalId, review) => {
    const rental = mockData.rentals.find(
      (r) => r.id === rentalId || r._id === rentalId,
    );
    if (rental) {
      if (!rental.reviews) {
        rental.reviews = [];
      }
      rental.reviews.push({
        ...review,
        date: new Date(),
      });

      // Update user rating
      const avgRating =
        rental.reviews.reduce((sum, r) => sum + r.rating, 0) /
        rental.reviews.length;
      rental.userRating = avgRating;

      return rental;
    }
    return null;
  },

  // Get trending rentals (highest rated)
  getTrendingRentals: (limit = 6) => {
    return [...mockData.rentals]
      .sort((a, b) => (b.userRating || 0) - (a.userRating || 0))
      .slice(0, limit);
  },

  // Get new rentals
  getNewRentals: (limit = 6) => {
    return [...mockData.rentals]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  },

  // Get featured rentals (random selection)
  getFeaturedRentals: (limit = 8) => {
    const shuffled = [...mockData.rentals].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, limit);
  },

  // Format currency
  formatCurrency: (amount, currency = "INR") => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(amount);
  },

  // Format date
  formatDate: (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  },

  // Get rental stats
  getRentalStats: () => {
    return {
      totalRentals: mockData.rentals.length,
      totalUsers: mockData.users.length,
      totalOrders: mockData.orders.length,
      averageRating: (
        mockData.rentals.reduce((sum, r) => sum + (r.userRating || 0), 0) /
        mockData.rentals.length
      ).toFixed(1),
      activeOrders: mockData.orders.filter((o) => o.status === "active").length,
      completedOrders: mockData.orders.filter((o) => o.status === "completed")
        .length,
    };
  },
};

export default mockDataHelper;
