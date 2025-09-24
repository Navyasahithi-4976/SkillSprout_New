import { useState, useEffect } from 'react';

interface StoredData {
  [key: string]: any;
}

export const useOfflineStorage = () => {
  const [data, setData] = useState<StoredData>({});
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Load data from localStorage on init
    const loadStoredData = () => {
      try {
        const stored = localStorage.getItem('gamifiedLearningData');
        if (stored) {
          setData(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Error loading stored data:', error);
      }
    };

    loadStoredData();

    // Listen for online/offline events
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const saveData = (key: string, value: any) => {
    try {
      const newData = { ...data, [key]: value };
      setData(newData);
      localStorage.setItem('gamifiedLearningData', JSON.stringify(newData));
      
      // If online, attempt to sync with remote storage
      if (isOnline) {
        syncToRemote(key, value);
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const getData = (key: string) => {
    return data[key];
  };

  const syncToRemote = async (key: string, value: any) => {
    // Placeholder for remote sync functionality
    // In a real implementation, this would sync with Supabase or another backend
    try {
      // await supabase.from('user_data').upsert({ key, value, user_id: userId });
      console.log('Data synced to remote storage:', key, value);
    } catch (error) {
      console.error('Error syncing to remote storage:', error);
    }
  };

  const clearData = () => {
    setData({});
    localStorage.removeItem('gamifiedLearningData');
  };

  return {
    data,
    saveData,
    getData,
    clearData,
    isOnline
  };
};