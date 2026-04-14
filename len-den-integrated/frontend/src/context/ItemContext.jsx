import React, { createContext, useState, useContext, useEffect } from 'react';
import { rentalService } from '../services/rentalService';
import { mockData } from '../services/mockData';

// Create context
const ItemContext = createContext();

// Provider component
export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch items from mock data on component mount
  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const response = await rentalService.getAllRentals();
        setItems(response.rentals || []);
      } catch (error) {
        console.error("Error fetching items:", error);
        setError(error.message);
        // Fallback to mock data if error
        setItems(mockData.rentals);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  // Get all items
  const getAllItems = () => {
    return items;
  };

  // Get item by id
  const getItemById = async (id) => {
    try {
      // First check local items
      const item = items.find(i => i.id === id || i._id === id);
      if (item) {
        return { success: true, rental: item };
      }

      // Fallback to service call
      const response = await rentalService.getRentalById(id);
      return response;
    } catch (error) {
      console.error("Error fetching item:", error);
      throw error;
    }
  };

  // Get items by category
  const getItemsByCategory = (category) => {
    // Case-insensitive comparison to improve matching
    return items.filter(item => 
      item.category && item.category.toLowerCase() === category.toLowerCase()
    );
  };

  // Get items by user
  const getItemsByUser = (userId) => {
    return items.filter(item => item.userId === userId);
  };

  // Add new item
  const addItem = async (itemData) => {
    try {
      setLoading(true);
      const response = await rentalService.createRental(itemData);
      
      // Add to local items
      setItems(prevItems => [...prevItems, response.rental]);
      
      return response;
    } catch (error) {
      console.error("Error adding item:", error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Update item
  const updateItem = async (id, itemData) => {
    try {
      setLoading(true);
      const response = await rentalService.updateRental(id, itemData);
      
      // Update local items
      setItems(prevItems =>
        prevItems.map(item =>
          (item.id === id || item._id === id) ? response.rental : item
        )
      );
      
      return response;
    } catch (error) {
      console.error("Error updating item:", error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Delete item
  const deleteItem = async (id) => {
    try {
      setLoading(true);
      const response = await rentalService.deleteRental(id);
      
      // Remove from local items
      setItems(prevItems =>
        prevItems.filter(item => item.id !== id && item._id !== id)
      );
      
      return response;
    } catch (error) {
      console.error("Error deleting item:", error);
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Search items
  const searchItems = (query) => {
    const searchTerm = query.toLowerCase();
    return items.filter(item =>
      (item.name && item.name.toLowerCase().includes(searchTerm)) ||
      (item.description && item.description.toLowerCase().includes(searchTerm)) ||
      (item.category && item.category.toLowerCase().includes(searchTerm))
    );
  };

  return (
    <ItemContext.Provider value={{ 
      items, 
      loading,
      error,
      getAllItems, 
      getItemById, 
      getItemsByCategory,
      getItemsByUser,
      addItem,
      updateItem,
      deleteItem,
      searchItems
    }}>
      {children}
    </ItemContext.Provider>
  );
};

// Custom hook for using the context
export const useItems = () => {
  const context = useContext(ItemContext);
  if (!context) {
    throw new Error('useItems must be used within an ItemProvider');
  }
  return context;
}; 