import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { useWardrobe } from '../context/WardrobeContext';
import { WardrobeGrid } from '../components/wardrobe/WardrobeGrid';
import { WardrobeFilters } from '../components/wardrobe/WardrobeFilters';
import { AddItemModal } from '../components/wardrobe/AddItemModal';

export const WardrobePage = () => {
  const {
    items,
    loading,
    filterCategory,
    setFilterCategory,
    filterOccasion,
    setFilterOccasion,
    searchQuery,
    setSearchQuery,
    addItem,
    removeItem
  } = useWardrobe();

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">Digital Wardrobe</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Manage your clothing pieces, assign colors, occasions, and tags for AI styling.
            </p>
          </div>

          <WardrobeFilters
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
            filterOccasion={filterOccasion}
            setFilterOccasion={setFilterOccasion}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onAddItemClick={() => setIsModalOpen(true)}
          />

          <WardrobeGrid
            items={items}
            loading={loading}
            onDeleteItem={removeItem}
            onAddClick={() => setIsModalOpen(true)}
          />
        </main>
      </div>

      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addItem}
      />
    </div>
  );
};

export default WardrobePage;
