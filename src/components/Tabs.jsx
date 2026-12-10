function Tabs({ tabs, activa, onCambiar }) {
  return (
    <div className="flex gap-6 border-b border-slate-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onCambiar(tab.id)}
          className={`-mb-px border-b-2 pb-3 text-base font-medium transition-colors ${
            activa === tab.id
              ? 'border-amber-600 text-amber-700'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {tab.texto}
        </button>
      ))}
    </div>
  )
}

export default Tabs