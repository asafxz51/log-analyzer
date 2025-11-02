import React, { useState } from 'react';
import { uploadLogFile } from '../services/api';

const UploadForm = ({ onUploadSuccess, setAppError }) => {
 const [file, setFile] = useState(null);
 const [isUploading, setIsUploading] = useState(false);

 const handleFileChange = (e) => setFile(e.target.files[0]);

 const handleUpload = async () => {
  if (!file) {
   setAppError('Please select a file.');
   return;
  }
  setIsUploading(true);
  setAppError('');

  const formData = new FormData();
  formData.append('logFile', file);

  try {
   const response = await uploadLogFile(formData);
   onUploadSuccess(response.data.uploadId, response.data.count);
  } catch (error) {
   const msg = error.response?.data?.error || 'Failed to upload file.';
   setAppError(msg);
  } finally {
   setIsUploading(false);
  }
 };

 return (
  <div className="upload-form">
   <input type="file" onChange={handleFileChange} accept=".log,.txt,.json" disabled={isUploading} />
   <button onClick={handleUpload} disabled={isUploading || !file}>
    {isUploading ? 'Processing...' : 'Upload & Analyze'}
   </button>
  </div>
 );
};

export default UploadForm;