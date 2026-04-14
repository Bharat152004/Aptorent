import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from './UserContext';
import { useAuth } from './AuthContext';
import { rentalService } from '../services/rentalService';
import { mockData } from '../services/mockData';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const { user } = useUser();
  const { isAuthenticated } = useAuth();

  // Load cart and purchase history on mount
  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated) {
        try {
          setLoading(true);
          const response = await rentalService.getCart();
          setCartItems(response.items || []);
          
          // Load purchase history from mock data
          const userOrders = mockData.orders.filter(order => order.userId === user?.id);
          setPurchaseHistory(userOrders);
        } catch (error) {
          console.error('Error loading cart:', error);
          setError(error.message);
        } finally {
          setLoading(false);
        }
      }
    };

    loadCart();
  }, [isAuthenticated, user?.id]);

  const addToCart = async (item) => {
    if (!isAuthenticated) {
      throw new Error('User must be authenticated to add items to cart');
    }

    try {
      // Get the rental ID, handling both raw items and items with rental property
      const rentalId = item.rental?._id || item._id || item.id;
      if (!rentalId) {
        throw new Error('Invalid item: missing rental ID');
      }

      // Add to backend cart
      const response = await rentalService.addToCart(rentalId);
      
      // Update local cart state
      setCartItems(prevItems => {
        const existingItem = prevItems.find(i => i.rental?._id === rentalId || i.rental?.id === rentalId);
        if (existingItem) {
          return prevItems.map(i =>
            (i.rental?._id === rentalId || i.rental?.id === rentalId) 
              ? { ...i, quantity: i.quantity + 1 } 
              : i
          );
        }
        // If item has rental property, use it directly, otherwise wrap the item
        const rentalItem = item.rental ? item.rental : item;
        return [...prevItems, { rental: rentalItem, quantity: 1 }];
      });

      return response;
    } catch (error) {
      console.error('Error adding to cart:', error);
      setError(error.message);
      throw error;
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      // Remove from backend cart
      await rentalService.removeFromCart(itemId);
      
      // Update local cart state
      setCartItems(prevItems => 
        prevItems.filter(item => item.rental?._id !== itemId && item.rental?.id !== itemId)
      );
    } catch (error) {
      console.error('Error removing from cart:', error);
      setError(error.message);
      throw error;
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) {
      await removeFromCart(itemId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        (item.rental?._id === itemId || item.rental?.id === itemId)
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = async () => {
    try {
      await rentalService.clearCart();
      setCartItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      setError(error.message);
      throw error;
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.rental?.price || item.rental?.rentAmount || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const processCheckout = async (walletAddress) => {
    if (!isAuthenticated) {
      throw new Error('User must be authenticated to checkout');
    }

    setLoading(true);
    setError(null);

    try {
      // Use provided wallet address or fall back to user's wallet address
      if (!walletAddress) {
        walletAddress = user?.walletAddress || '0xdefaultwallet';
      }

      if (!walletAddress) {
        throw new Error('No wallet address found');
      }

      // Calculate total amount
      const totalAmount = getCartTotal();
      
      // Create mock order
      const newOrder = {
        id: `order_${Date.now()}`,
        _id: `order_${Date.now()}`,
        userId: user?.id,
        items: cartItems.map(item => ({
          id: item.rental?.id || item.rental?._id,
          name: item.rental?.name,
          quantity: item.quantity,
          price: item.rental?.rentAmount || item.rental?.price,
          category: item.rental?.category
        })),
        status: 'active',
        totalAmount: totalAmount,
        deposit: cartItems.reduce((sum, item) => sum + (item.rental?.deposit || 0) * item.quantity, 0),
        rentalStartDate: new Date(),
        rentalEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days rental
        createdAt: new Date(),
        returnDate: null,
        walletAddress: walletAddress
      };

      // Add to mock data
      mockData.orders.push(newOrder);
      setPurchaseHistory(prev => [...prev, newOrder]);

      // Create mock payment
      const payment = await rentalService.initiatePayment({
        orderId: newOrder.id,
        userId: user?.id,
        amount: totalAmount,
        currency: 'INR',
        walletAddress: walletAddress,
        items: newOrder.items
      });

      // Verify payment (auto-approve in mock)
      await rentalService.verifyPayment(payment.paymentId);

      // Clear cart after successful checkout
      await clearCart();

      return {
        success: true,
        order: newOrder,
        payment: payment,
        message: 'Checkout successful! Your rental has been booked.'
      };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cancelOrder = async (orderId) => {
    try {
      setLoading(true);
      
      // Find and update order status
      const orderIndex = mockData.orders.findIndex(o => o.id === orderId || o._id === orderId);
      if (orderIndex === -1) {
        throw new Error('Order not found');
      }

      mockData.orders[orderIndex].status = 'cancelled';
      mockData.orders[orderIndex].returnDate = new Date();

      // Update purchase history
      setPurchaseHistory(prev =>
        prev.map(order =>
          (order.id === orderId || order._id === orderId)
            ? { ...order, status: 'cancelled', returnDate: new Date() }
            : order
        )
      );

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      return {
        success: true,
        message: 'Order cancelled successfully'
      };
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const returnOrder = async (orderId) => {
    try {
      setLoading(true);

      // Find and update order status
      const orderIndex = mockData.orders.findIndex(o => o.id === orderId || o._id === orderId);
      if (orderIndex === -1) {
        throw new Error('Order not found');
      }

      mockData.orders[orderIndex].status = 'completed';
      mockData.orders[orderIndex].returnDate = new Date();

      // Update purchase history
      setPurchaseHistory(prev =>
        prev.map(order =>
          (order.id === orderId || order._id === orderId)
            ? { ...order, status: 'completed', returnDate: new Date() }
            : order
        )
      );

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      return {
        success: true,
        message: 'Item returned successfully'
      };
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      loading,
      error,
      purchaseHistory,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount,
      processCheckout,
      cancelOrder,
      returnOrder
    }}>
      {children}
    </CartContext.Provider>
  );
}; 