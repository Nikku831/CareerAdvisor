import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message = "Analyzing your data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
      <p className="text-gray-600 mt-4 text-center">{message}</p>
    </div>
  );
};

export default LoadingSpinner;