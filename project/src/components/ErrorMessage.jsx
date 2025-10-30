import { AlertCircle } from 'lucide-react';

export const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-500/90 backdrop-blur-sm text-white px-6 py-4 rounded-2xl shadow-lg flex items-center gap-3 max-w-2xl w-full animate-fade-in">
      <AlertCircle className="w-6 h-6 flex-shrink-0" />
      <p className="text-lg">{message}</p>
    </div>
  );
};
