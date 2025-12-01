'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';

interface FileUploadProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

export function FileUpload({ file, onFileChange }: FileUploadProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileChange(acceptedFiles[0]);
    }
  }, [onFileChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    multiple: false,
  });

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileChange(null);
  };

  return (
    <div
      {...getRootProps()}
      className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer
      ${isDragActive ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/10' : 'border-gray-300 dark:border-gray-600'}
      transition-colors`}
    >
      <input {...getInputProps()} />
      {file ? (
        <div className="flex flex-col items-center text-center">
            <div className="relative">
                <FileIcon className="w-16 h-16 text-gray-500 dark:text-gray-400" />
                <button
                    onClick={handleRemoveFile}
                    className="absolute top-0 right-0 p-1 bg-red-500 rounded-full text-white hover:bg-red-600"
                    aria-label="Remove file"
                >
                    <X size={16} />
                </button>
            </div>
          <p className="mt-4 font-semibold text-gray-700 dark:text-gray-300">{file.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            ({(file.size / 1024).toFixed(2)} KB)
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <UploadCloud className="w-16 h-16 text-gray-400 dark:text-gray-500" />
          <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300">
            {isDragActive ? 'Drop the file here' : 'Drag & drop a file here, or click to select'}
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Excel files (.xlsx, .xls) only
          </p>
        </div>
      )}
    </div>
  );
}
