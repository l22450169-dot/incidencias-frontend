function ErrorBox({ errores }) {
  if (errores.length === 0) return null

  return (
    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
      {errores.map((mensaje, i) => (
        <p key={i}>{mensaje}</p>
      ))}
    </div>
  )
}

export default ErrorBox