// src/components/Dashboard.tsx

import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const Dashboard: React.FC = () => {
  const [excelFile, setExcelFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setExcelFile(file);
    }
  };

  const handleUpload = () => {
    if (!excelFile) {
      alert('Please choose an Excel file first.');
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: 'array' });

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      console.log('Parsed Excel Data:', jsonData);
      alert('File parsed successfully! Check the console for data.');
    };

    reader.readAsArrayBuffer(excelFile);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Excel File Upload & Parsing
        </h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2" htmlFor="file">
            Choose Excel File
          </label>
          <input
            type="file"
            accept=".xlsx, .xls"
            id="file"
            onChange={handleFileChange}
            className="w-full px-3 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleUpload}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Upload
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
