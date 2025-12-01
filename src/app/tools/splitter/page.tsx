'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileUp, Download, XCircle, ArrowLeft } from 'lucide-react';
import { FileUpload } from '@/components/FileUpload';
import { LoadingIndicator } from '@/components/LoadingIndicator';

export default function SplitterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    setError(null);
    setDownloadUrl(null);
  };

  const handleSplit = async () => {
    if (!file) {
      setError('Please upload a file first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/splitter', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Something went wrong');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-8 self-start">
            <Link href="/" className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <ArrowLeft className="mr-2" />
                <span>Back to Tools</span>
            </Link>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Excel Sheet Splitter</h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Upload an Excel file to split it into individual sheets.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <FileUpload file={file} onFileChange={handleFileChange} />
          </div>
          
          <div className="flex flex-col items-center">
            <button
              onClick={handleSplit}
              disabled={!file || isLoading}
              className="w-full flex items-center justify-center px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <LoadingIndicator text="Splitting..." />
              ) : (
                <>
                  <FileUp className="mr-2" />
                  <span>Split Sheets</span>
                </>
              )}
            </button>

            {error && (
              <div className="mt-4 flex items-center text-red-500">
                <XCircle className="mr-2" />
                <span>{error}</span>
              </div>
            )}

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="split-sheets.zip"
                className="mt-6 w-full flex items-center justify-center px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="mr-2" />
                <span>Download ZIP</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
