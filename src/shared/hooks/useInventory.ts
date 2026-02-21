import { useState, useEffect } from 'react';

export const useInventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch inventory
    const fetchInventory = async () => {
      try {
        const response = await fetch('/api/inventory');
        const data = await response.json();
        setInventory(data);
      } catch (error) {
        console.error('Error fetching inventory:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, []);

  const updateStock = (productId: string, quantity: number) => {
    setInventory(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, stock: item.stock - quantity }
          : item
      )
    );
  };

  return { inventory, loading, updateStock };
};
