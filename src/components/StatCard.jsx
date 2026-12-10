function StatCard({ rotulo, valor, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm uppercase tracking-wide text-slate-500">{rotulo}</p>
      <p className={`mt-2 text-4xl font-semibold ${color}`}>{valor}</p>
    </div>
  )
}

export default StatCard