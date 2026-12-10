export const campo = (error) =>
  `w-full rounded-lg border px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
    error ? 'border-red-400' : 'border-slate-300'
  }`
  