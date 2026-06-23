import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';

export default function Input({ label, error, success, required, inputRef, ...props }) {
  const ref = useRef(null);
  const resolvedRef = inputRef || ref;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          ref={resolvedRef}
          className={`w-full px-3 py-2.5 border rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 transition-colors ${
            error ? 'border-red-500' : success ? 'border-emerald-500' : 'border-slate-300'
          }`}
          {...props}
        />
        {success && !error && (
          <Check size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
