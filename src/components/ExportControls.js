// frontend/src/components/ExportControls.js
import React, { useState } from 'react';
import { exportLogs } from '../services/api';

const ExportControls = ({ filters }) => {
 const [isExporting, setIsExporting] = useState(false);

 const handleExport = async (format) => {
  setIsExporting(true);
  try {
   await exportLogs(filters, format);
  } catch (error) {
   console.error('Export failed:', error);
   alert('Could not export logs.');
  } finally {
   setIsExporting(false);
  }
 };

 return (
  <div className="export-controls">
   <button onClick={() => handleExport('csv')} disabled={isExporting}>
    {isExporting ? '...' : 'Export CSV'}
   </button>
   <button onClick={() => handleExport('json')} disabled={isExporting}>
    {isExporting ? '...' : 'Export JSON'}
   </button>
  </div>
 );
};

export default ExportControls;