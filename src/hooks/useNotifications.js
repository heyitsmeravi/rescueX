import { useState, useEffect } from 'react';
import { notificationService } from '../api/notificationService';
import { realtimeIoTService } from '../services/websocket';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Initial fetch from REST API
    notificationService.getNotifications().then(list => {
      if (Array.isArray(list)) setNotifications(list);
    });

    // Subscribe to realtime notification events
    const unsubscribe = realtimeIoTService.subscribe('notification', (item) => {
      if (item) {
        setNotifications(prev => [item, ...prev]);
      }
    });

    return unsubscribe;
  }, []);

  const clearAllNotifications = async () => {
    await notificationService.clearNotifications();
    setNotifications([]);
  };

  return {
    notifications,
    setNotifications,
    clearAllNotifications
  };
};
