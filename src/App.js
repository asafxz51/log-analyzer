// frontend/src/App.js
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import LogTable from './components/LogTable';
import Charts from './components/Charts';
import UploadForm from './components/UploadForm';
import ExportControls from './components/ExportControls';
import './App.css';

function App() {
  const [uploadId, setUploadId] = useState(null);
  const [filters, setFilters] = useState({});
  const [uploadInfo, setUploadInfo] = useState('');
  const [appError, setAppError] = useState('');

  const handleFilterChange = useCallback((newFilters) => {
    // Clear empty values from filters
    const activeFilters = Object.entries(newFilters).reduce((a, [k, v]) => (v ? (a[k] = v, a) : a), {});
    setFilters({ uploadId, ...activeFilters });
  }, [uploadId]);

  const handleUploadSuccess = (newUploadId, count) => {
    setUploadId(newUploadId);
    setFilters({ uploadId: newUploadId }); // Set initial filter to the new upload
    setUploadInfo(`${count} log entries processed.`);
    setAppError('');
  };

  return (
    <div className="app-container">
      <header className="app-header"><h1>Log Analyzer Dashboard</h1></header>
      <div className="app-body">
        <Sidebar onFilterChange={handleFilterChange} disabled={!uploadId} />
        <main className="main-content">
          <section className="card">
            <UploadForm onUploadSuccess={handleUploadSuccess} setAppError={setAppError} />
            {appError && <div className="error-message">{appError}</div>}
            {uploadInfo && !appError && <div className="success-message">{uploadInfo}</div>}
          </section>

          {uploadId && (
            <>
              <section className="card">
                <div className="dashboard-header">
                  <h2>Analysis Dashboard</h2>
                  <ExportControls filters={filters} />
                </div>
                <Charts filters={filters} />
              </section>
              <section className="card">
                <LogTable filters={filters} />
              </section>
            </>
          )}
          {!uploadId && <div className="placeholder">Please upload a log file to begin analysis.</div>}
        </main>
      </div>
    </div>
  );
}

export default App;