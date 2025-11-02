import React from 'react';
import { Pie, Bar } from 'react-chartjs-2';

// IMPORTANT: Chart.js v3+ requires you to manually register the components you use.
import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 BarElement,
 ArcElement,
 Title,
 Tooltip,
 Legend,
} from 'chart.js';
import useChartData from '../hooks/useChartData'; // This is a new helper file, code below.

// This line registers the necessary components with Chart.js.
ChartJS.register(
 CategoryScale,
 LinearScale,
 BarElement,
 ArcElement,
 Title,
 Tooltip,
 Legend
);

const chartOptions = {
 responsive: true,
 maintainAspectRatio: false,
 plugins: {
  legend: {
   position: 'top',
  },
 },
};

const Charts = ({ filters }) => {
 // This custom hook cleans up our component by handling all the data fetching.
 const { severityData, frequencyData, loading, error } = useChartData(filters);

 if (loading) return <div className="centered-message">Loading charts...</div>;
 if (error) return <div className="error-message">Could not load chart data.</div>;

 return (
  <div className="charts-grid">
   <div className="chart-container">
    <h4>Severity Distribution</h4>
    <div className="chart-wrapper">
     {severityData ? <Pie data={severityData} options={chartOptions} /> : <p>No data</p>}
    </div>
   </div>
   <div className="chart-container">
    <h4>Error Frequency (per Hour)</h4>
    <div className="chart-wrapper">
     {frequencyData ? <Bar data={frequencyData} options={chartOptions} /> : <p>No error data</p>}
    </div>
   </div>
  </div>
 );
};

export default Charts;