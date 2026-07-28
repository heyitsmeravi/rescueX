import { useState, useEffect } from 'react';
import { analyticsService } from '../api/analyticsService';

export const useAnalytics = (period = '7d') => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    analyticsService.getAnalytics(period).then(data => {
      setAnalyticsData(data);
      setLoading(false);
    });
  }, [period]);

  return { analyticsData, loading };
};
