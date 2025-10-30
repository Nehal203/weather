import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

export const SearchBar = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mb-8">
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city name..."
          className="w-full px-6 py-5 pr-14 text-lg rounded-2xl border-2 border-white/30 bg-white/20 backdrop-blur-md text-white placeholder-white/70 focus:outline-none focus:border-white/60 transition-all duration-300 shadow-lg"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/40 disabled:bg-white/10 disabled:cursor-not-allowed p-3 rounded-xl transition-all duration-300"
        >
          {isLoading ? (
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          ) : (
            <Search className="w-6 h-6 text-white" />
          )}
        </button>
      </div>
    </form>
  );
};
