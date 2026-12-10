function Timeline({ pasos }) {
  return (
    <ol>
      {pasos.map((paso, i) => (
        <li key={i} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span className={`mt-1.5 h-3.5 w-3.5 rounded-full ${paso.color}`} />
            {i < pasos.length - 1 && <span className="w-px flex-1 bg-slate-300" />}
          </div>
          <div className="pb-5">
            <p className="font-semibold text-slate-900">{paso.titulo}</p>
            <p className="text-sm text-slate-500">{paso.fecha}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default Timeline