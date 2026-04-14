import { mockData } from "./mockData";

// Mock rental service - uses local mock data instead of backend
export const rentalService = {
  getAllRentals: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    return {
      success: true,
      rentals: mockData.rentals,
      count: mockData.rentals.length,
    };
  },

  getRentalById: async (id) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const rental = mockData.rentals.find((r) => r.id === id || r._id === id);
    if (!rental) {
      throw new Error("Rental not found");
    }

    return {
      success: true,
      rental,
    };
  },

  createRental: async (rentalData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Get token to verify user is authenticated
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("User must be authenticated to create rental");
    }

    // Get user from localStorage
    const userData = localStorage.getItem("user");
    const user = userData ? JSON.parse(userData) : null;

    if (!user) {
      throw new Error("User not found");
    }

    // Create new rental
    const newRental = {
      id: `${mockData.rentals.length + 1}`,
      _id: `${mockData.rentals.length + 1}`,
      ...rentalData,
      userId: user.id,
      userName: user.name,
      userRating: user.ratings?.average || 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      reviews: [],
    };

    mockData.rentals.push(newRental);

    return {
      success: true,
      rental: newRental,
      message: "Rental created successfully",
    };
  },

  updateRental: async (id, rentalData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const index = mockData.rentals.findIndex(
      (r) => r.id === id || r._id === id,
    );
    if (index === -1) {
      throw new Error("Rental not found");
    }

    mockData.rentals[index] = {
      ...mockData.rentals[index],
      ...rentalData,
      updatedAt: new Date(),
    };

    return {
      success: true,
      rental: mockData.rentals[index],
      message: "Rental updated successfully",
    };
  },

  deleteRental: async (id) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const index = mockData.rentals.findIndex(
      (r) => r.id === id || r._id === id,
    );
    if (index === -1) {
      throw new Error("Rental not found");
    }

    mockData.rentals.splice(index, 1);

    return {
      success: true,
      message: "Rental deleted successfully",
    };
  },

  // Cart operations
  addToCart: async (rentalId) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("User must be authenticated to add to cart");
    }

    // Check if item already in cart
    const existingItem = mockData.cart.find(
      (item) => item.id === rentalId || item._id === rentalId,
    );
    if (existingItem) {
      throw new Error("Item already in cart");
    }

    // Find rental
    const rental = mockData.rentals.find(
      (r) => r.id === rentalId || r._id === rentalId,
    );
    if (!rental) {
      throw new Error("Rental not found");
    }

    // Add to cart with mock structure
    const cartItem = {
      id: rentalId,
      _id: rentalId,
      rental: rental,
      quantity: 1,
      addedAt: new Date(),
    };

    mockData.cart.push(cartItem);

    return {
      success: true,
      cartItem,
      message: "Item added to cart",
      cartCount: mockData.cart.length,
    };
  },

  removeFromCart: async (rentalId) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const index = mockData.cart.findIndex(
      (item) => item.id === rentalId || item._id === rentalId,
    );
    if (index === -1) {
      throw new Error("Item not found in cart");
    }

    mockData.cart.splice(index, 1);

    return {
      success: true,
      message: "Item removed from cart",
      cartCount: mockData.cart.length,
    };
  },

  getCart: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const token = localStorage.getItem("token");
    if (!token) {
      return { items: [] };
    }

    return {
      success: true,
      items: mockData.cart,
      count: mockData.cart.length,
    };
  },

  clearCart: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    mockData.cart = [];

    return {
      success: true,
      message: "Cart cleared",
      items: [],
    };
  },

  // Payment operations
  initiatePayment: async (paymentData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const paymentId = `pay_${Date.now()}`;

    const payment = {
      id: paymentId,
      _id: paymentId,
      ...paymentData,
      status: "initiated",
      createdAt: new Date(),
    };

    mockData.payments.push(payment);

    return {
      success: true,
      payment,
      paymentId,
      transactionHash: `0x${Math.random().toString(16).slice(2)}`,
      message: "Payment initiated successfully",
    };
  },

  verifyPayment: async (paymentId) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const payment = mockData.payments.find(
      (p) => p.id === paymentId || p._id === paymentId,
    );
    if (!payment) {
      throw new Error("Payment not found");
    }

    payment.status = "completed";
    payment.completedAt = new Date();

    return {
      success: true,
      payment,
      message: "Payment verified successfully",
    };
  },

  // KYC operations
  submitKYC: async (kycData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("User must be authenticated to submit KYC");
    }

    const userData = localStorage.getItem("user");
    const user = userData ? JSON.parse(userData) : null;

    if (!user) {
      throw new Error("User not found");
    }

    // Mock KYC document creation
    const kycDocument = {
      id: `kyc_${Date.now()}`,
      _id: `kyc_${Date.now()}`,
      userId: user.id,
      ...kycData,
      status: "pending",
      submissionDate: new Date(),
    };

    mockData.kycDocuments.push(kycDocument);

    // Update user's KYC status
    const userData_updated = {
      ...user,
      kyc: {
        ...user.kyc,
        status: "pending",
        submissionDate: new Date().toISOString(),
      },
    };

    localStorage.setItem("user", JSON.stringify(userData_updated));

    return {
      success: true,
      kycDocument,
      message:
        "KYC submitted successfully. It will be verified within 24 hours.",
    };
  },

  getKYCStatus: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    const userData = localStorage.getItem("user");
    const user = userData ? JSON.parse(userData) : null;

    if (!user) {
      return {
        status: "not_submitted",
        message: "No KYC data found",
      };
    }

    return {
      success: true,
      status: user.kyc?.status || "not_submitted",
      kyc: user.kyc || {},
    };
  },

  // Additional utility methods for mock data
  getRentalsByCategory: (category) => {
    return mockData.rentals.filter(
      (r) => r.category && r.category.toLowerCase() === category.toLowerCase(),
    );
  },

  searchRentals: (query) => {
    const searchTerm = query.toLowerCase();
    return mockData.rentals.filter(
      (r) =>
        r.name.toLowerCase().includes(searchTerm) ||
        r.description.toLowerCase().includes(searchTerm) ||
        r.category.toLowerCase().includes(searchTerm),
    );
  },
};
