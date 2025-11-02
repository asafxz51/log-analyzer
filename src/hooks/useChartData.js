import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { getSeverityAnalytics, getErrorFrequency } from '../services/api';

const useChartData = (filters) => {
 const [severityData, setSeverityData] = useState(null);
 const [frequencyData, setFrequencyData] = useState(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(false);

 useEffect(() => {
  if (!filters.uploadId) {
   setLoading(false);
   return;
  }

  const fetchChartData = async () => {
   setLoading(true);
   setError(false);
   try {
    const [sevRes, freqRes] = await Promise.all([
     getSeverityAnalytics(filters),
     getErrorFrequency(filters),
    ]);

    if (sevRes.data && sevRes.data.length > 0) {
     setSeverityData({
      labels: sevRes.data.map(d => d._id),
      datasets: [{
       data: sevRes.data.map(d => d.count),
       backgroundColor: sevRes.data.map(d => {
        if (d._id === 'ERROR') return '#ef4444';
        if (d._id === 'WARN') return '#f97316';
        if (d._id === 'INFO') return '#3b82f6';
        return '#8b5cf6';
       }),
      }],
     });
    } else {
     setSeverityData(null);
    }

    if (freqRes.data && freqRes.data.length > 0) {
     setFrequencyData({
      labels: freqRes.data.map(d => dayjs(d._id).format('MMM D, HH:00')),
      datasets: [{
       label: 'Errors per Hour',
       data: freqRes.data.map(d => d.count),
       backgroundColor: '#ef4444',
      }],
     });
    } else {
     setFrequencyData(null);
    }
   } catch (err) {
    console.error("Chart data error:", err);
    setError(true);
   } finally {
    setLoading(false);
   }
  };

  fetchChartData();
 }, [filters]);

 return { severityData, frequencyData, loading, error };
};

export default useChartData;