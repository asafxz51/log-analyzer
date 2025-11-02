import React, { useState, useEffect, useCallback } from 'react';
import { useDebounce } from 'use-debounce'; // You'll need to install this: npm install use-debounce

const Sidebar = ({ onFilterChange, disabled }) => {
 const [keyword, setKeyword] = useState('');
 const [levels, setLevels] = useState([]);
 const [startDate, setStartDate] = useState('');
 const [endDate, setEndDate] = useState('');

 const [debouncedKeyword] = useDebounce(keyword, 500);

 const handleLevelChange = (e) => {
  const { value, checked } = e.target;
  setLevels(prev => checked ? [...prev, value] : prev.filter(l => l !== value));
 };

 // Memoize the onFilterChange call
 const memoizedOnFilterChange = useCallback(onFilterChange, []);

 useEffect(() => {
  memoizedOnFilterChange({
   keyword: debouncedKeyword,
   level: levels.join(','),
   startDate,
   endDate,
  });
 }, [debouncedKeyword, levels, startDate, endDate, memoizedOnFilterChange]);

 return (
  <aside className={`sidebar ${disabled ? 'disabled' : ''}`}>
   <h3>Filters</h3>
   <div className="filter-group">
    <label>Keyword Search</label>
    <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g., 'timeout', 'failed'" />
   </div>
   <div className="filter-group">
    <label>Severity Level</label>
    {['ERROR', 'WARN', 'INFO', 'DEBUG'].map(level => (
     <label key={level} className="checkbox-label">
      <input type="checkbox" value={level} checked={levels.includes(level)} onChange={handleLevelChange} />
      {level}
     </label>
    ))}
   </div>
   <div className="filter-group">
    <label>Time Range</label>
    <input type="datetime-local" value={startDate} onChange={e => setStartDate(e.target.value)} />
    <input type="datetime-local" value={endDate} onChange={e => setEndDate(e.target.value)} />
   </div>
  </aside>
 );
};

export default Sidebar;