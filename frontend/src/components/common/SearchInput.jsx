import { useState, useEffect, useRef } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function SearchInput({ onSearch, placeholder = 'Enter a keyword...', initialValue = '', loading = false, size = 'lg' }) {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef(null);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) onSearch?.(value.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setValue('');
      inputRef.current?.blur();
    }
  };

  const sizeClasses = size === 'lg'
    ? 'py-4 pl-14 pr-32 text-lg rounded-2xl'
    : 'py-2.5 pl-11 pr-24 text-sm rounded-xl';

  const iconSize = size === 'lg' ? 'w-6 h-6 left-4' : 'w-5 h-5 left-3';

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <MagnifyingGlassIcon className={`absolute ${iconSize} top-1/2 -translate-y-1/2 text-slate-400`} />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`w-full ${sizeClasses} bg-slate-800/80 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all`}
      />
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
        {value && (
          <button type="button" onClick={() => setValue('')} className="text-slate-400 hover:text-slate-200 p-1">
            <XMarkIcon className="w-5 h-5" />
          </button>
        )}
        <button
          type="submit"
          disabled={!value.trim() || loading}
          className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Analyzing
            </span>
          ) : 'Analyze'}
        </button>
      </div>
    </form>
  );
}
