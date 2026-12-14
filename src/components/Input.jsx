import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export function Input({
  label,
  id,
  type = 'text',
  error,
  helperText,
  icon: Icon,
  multiline = false,
  rows = 4,
  className = '',
  required = false,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const baseFieldClasses = `w-full rounded-xl border bg-white text-sm text-[#13112B] placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-2 ${
    error
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
      : 'border-slate-200 focus:border-violet-500 focus:ring-violet-200/70'
  }`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-[#1E1038]">
          {label}
          {required && <span className="text-pink-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {Icon && !multiline && (
          <Icon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}

        {multiline ? (
          <textarea
            id={id}
            rows={rows}
            className={`${baseFieldClasses} px-4 py-3 resize-y min-h-[110px]`}
            {...props}
          />
        ) : (
          <input
            id={id}
            type={inputType}
            className={`${baseFieldClasses} py-2.5 ${Icon ? 'pl-10' : 'px-4'} ${
              isPassword ? 'pr-11' : 'pr-4'
            }`}
            {...props}
          />
        )}

        {isPassword && !multiline && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-700 p-1 rounded-lg transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>

      {error ? (
        <p className="text-xs font-medium text-rose-600">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-slate-500">{helperText}</p>
      ) : null}
    </div>
  );
}

