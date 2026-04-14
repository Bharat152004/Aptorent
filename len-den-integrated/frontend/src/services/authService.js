import { mockData, defaultMockUser } from "./mockData";

// Mock authentication service - uses local mock data instead of backend
export const authService = {
  login: async (email, password) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Find user in mock data
    const user = mockData.users.find((u) => u.email === email);

    if (!user || user.password !== password) {
      throw new Error("Invalid email or password");
    }

    // Generate mock token
    const token = `mock_token_${user.id}_${Date.now()}`;

    return {
      success: true,
      token,
      user: {
        id: user.id,
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        role: user.role,
        address: user.address,
        walletAddress: user.walletAddress,
        memberSince: user.memberSince,
        bio: user.bio,
        kyc: user.kyc,
        ratings: user.ratings,
        trustScore: user.trustScore,
        data: user.data,
      },
    };
  },

  register: async (userData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Check if user already exists
    const existingUser = mockData.users.find((u) => u.email === userData.email);
    if (existingUser) {
      throw new Error("Email already registered");
    }

    // Create new mock user
    const newUser = {
      id: `${mockData.users.length + 1}`,
      _id: `${mockData.users.length + 1}`,
      name: userData.name,
      email: userData.email,
      username: userData.username,
      password: userData.password,
      role: userData.role || "renter",
      address: userData.address || "",
      walletAddress: "",
      memberSince: new Date().getFullYear().toString(),
      bio: "",
      isLoggedIn: true,
      kyc: {
        verified: false,
        idNumber: "",
        idType: "",
        idDocument: null,
        submissionDate: null,
        verificationDate: null,
        status: "not_submitted",
      },
      ratings: {
        average: 0,
        count: 0,
        distribution: [
          { stars: 5, percentage: 0 },
          { stars: 4, percentage: 0 },
          { stars: 3, percentage: 0 },
          { stars: 2, percentage: 0 },
          { stars: 1, percentage: 0 },
        ],
      },
      trustScore: 50,
      data: {
        listings: 0,
        transactions: 0,
        bookings: 0,
        favorites: 0,
      },
    };

    // Add to mock data
    mockData.users.push(newUser);

    // Generate mock token
    const token = `mock_token_${newUser.id}_${Date.now()}`;

    return {
      success: true,
      token,
      user: {
        id: newUser.id,
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        username: newUser.username,
        role: newUser.role,
        address: newUser.address,
        kyc: newUser.kyc,
        ratings: newUser.ratings,
        trustScore: newUser.trustScore,
        data: newUser.data,
      },
    };
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return null;

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Get user from stored data
      const userData = localStorage.getItem("user");
      if (userData) {
        return JSON.parse(userData);
      }

      // Fallback to default user if no stored data
      return defaultMockUser;
    } catch (error) {
      console.error("Error getting current user:", error);
      return null;
    }
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token");
  },

  updateProfile: async (userData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Not authenticated");
    }

    // Get the stored user and merge with new data
    const storedUser = localStorage.getItem("user");
    const updatedUser = storedUser
      ? { ...JSON.parse(storedUser), ...userData }
      : userData;

    // Save updated user
    localStorage.setItem("user", JSON.stringify(updatedUser));

    return {
      success: true,
      user: updatedUser,
      message: "Profile updated successfully",
    };
  },

  forgotPassword: async (email) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Check if user exists
    const user = mockData.users.find((u) => u.email === email);
    if (!user) {
      throw new Error("No user found with this email");
    }

    // Generate mock reset token
    const resetToken = `reset_token_${user.id}_${Date.now()}`;

    return {
      success: true,
      message: "Password reset link has been sent to your email",
      resetToken, // In real app, this would be sent via email
    };
  },

  resetPassword: async (token, password) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (!token) {
      throw new Error("Invalid reset token");
    }

    return {
      success: true,
      message: "Password has been reset successfully",
      redirectTo: "/login",
    };
  },
};
