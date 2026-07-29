import React, { createContext, useContext, useState, useEffect } from 'react';
import { wardrobeService } from '../services/wardrobeService';
import { useAuth } from './AuthContext';

const WardrobeContext = createContext();

export const WardrobeProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterOccasion, setFilterOccasion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchItems = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const params = {};
      if (filterCategory !== 'All') params.category = filterCategory;
      if (filterOccasion !== 'All') params.occasion = filterOccasion;
      const data = await wardrobeService.getItems(params);
      setItems(data);
    } catch (error) {
      console.error("Failed to load wardrobe items", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [isAuthenticated, filterCategory, filterOccasion]);

  const addItem = async (itemData) => {
    const newItem = await wardrobeService.createItem(itemData);
    setItems(prev => [newItem, ...prev]);
    return newItem;
  };

  const removeItem = async (id) => {
    await wardrobeService.deleteItem(id);
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const filteredItems = items.filter(item => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.color.toLowerCase().includes(q) ||
      (item.subcategory && item.subcategory.toLowerCase().includes(q)) ||
      (item.tags && item.tags.toLowerCase().includes(q))
    );
  });

  return (
    <WardrobeContext.Provider value={{
      items: filteredItems,
      allItems: items,
      loading,
      filterCategory,
      setFilterCategory,
      filterOccasion,
      setFilterOccasion,
      searchQuery,
      setSearchQuery,
      fetchItems,
      addItem,
      removeItem
    }}>
      {children}
    </WardrobeContext.Provider>
  );
};

export const useWardrobe = () => useContext(WardrobeContext);
