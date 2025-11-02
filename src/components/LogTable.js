import React, { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import { getLogs } from '../services/api';

const LogTable = ({ filters }) => {
 const [logs, setLogs] = useState([]);
 const [pagination, setPagination] = useState({});
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 const fetchLogs = useCallback(async (page = 1) => {
  if (!filters.uploadId) return;
  setLoading(true);
  setError('');
  try {
   const response = await getLogs({ ...filters, page });
   setLogs(response.data.logs);
   setPagination({
    currentPage: response.data.currentPage,
    totalPages: response.data.totalPages,
    totalLogs: response.data.totalLogs,
   });
  } catch (err) {
   setError('Could not fetch logs.');
  } finally {
   setLoading(false);
  }
 }, [filters]);

 useEffect(() => {
  fetchLogs(1);
 }, [fetchLogs]);

 if (loading) return <div className="centered-message">Loading logs...</div>;
 if (error) return <div className="error-message">{error}</div>;
 if (logs.length === 0) return <div className="centered-message">No logs match the current filters.</div>;

 const { currentPage, totalPages, totalLogs } = pagination;

 return (
  <div className="log-table-wrapper">
   <p>Showing <strong>{logs.length}</strong> of <strong>{totalLogs}</strong> matching entries.</p>
   <table className="log-table">
    <thead>
     <tr>
      <th>Timestamp</th>
      <th>Level</th>
      <th>Source</th>
      <th>Message</th>
     </tr>
    </thead>
    <tbody>
     {logs.map(log => (
      <tr key={log._id} className={`log-row-${log.level.toLowerCase()}`}>
       <td>{dayjs(log.timestamp).format('YYYY-MM-DD HH:mm:ss.SSS')}</td>
       <td><span className={`log-level log-level-${log.level.toLowerCase()}`}>{log.level}</span></td>
       <td>{log.source}</td>
       <td className="log-message">{log.message}</td>
      </tr>
     ))}
    </tbody>
   </table>
   <div className="pagination">
    <button onClick={() => fetchLogs(currentPage - 1)} disabled={currentPage <= 1}>Previous</button>
    <span>Page {currentPage} of {totalPages}</span>
    <button onClick={() => fetchLogs(currentPage + 1)} disabled={currentPage >= totalPages}>Next</button>
   </div>
  </div>
 );
};

export default LogTable;