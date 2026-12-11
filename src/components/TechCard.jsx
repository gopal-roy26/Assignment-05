function TechCard({ tech }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <img src={tech.icon} alt={tech.name} className="h-10 w-10" />
        {tech.badge && (
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-600">
            {tech.badge}
          </span>
        )}
      </div>

      <h3 className="mt-4 text-xl font-bold text-slate-900">{tech.name}</h3>
      <p className="mt-2 text-sm text-slate-500">{tech.description}</p>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span className="rounded bg-slate-100 px-2 py-1">{tech.category}</span>
        <span>{tech.difficulty}</span>
        <span>⭐ {tech.rating}</span>
      </div>

      <button className="mt-4 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white">
        Add to Stack
      </button>
    </div>
  );
}

export default TechCard;