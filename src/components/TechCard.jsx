const badgeColors = {
  Popular: "bg-sky-50 text-sky-600",
  Versatile: "bg-green-50 text-green-600",
  Fast: "bg-orange-50 text-orange-600",
  Standard: "bg-green-50 text-green-600",
  "Top SQL": "bg-blue-50 text-blue-600",
  Cache: "bg-red-50 text-red-600",
  Ubiquitous: "bg-yellow-50 text-yellow-600",
  Essential: "bg-sky-50 text-sky-600",
  Robust: "bg-sky-50 text-sky-600",
  Modern: "bg-cyan-50 text-cyan-600",
  Containers: "bg-sky-50 text-sky-600",
};

function TechCard({ tech, onAdd, isAdded }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <img src={tech.icon} alt={tech.name} className="h-10 w-10" />
        {tech.badge && (
          <span
            className={
              "rounded-full px-3 py-1 text-xs font-medium " + badgeColors[tech.badge]
            }
          >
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

      <button
        onClick={() => onAdd(tech)}
        disabled={isAdded}
        className={
          isAdded
            ? "mt-4 w-full cursor-not-allowed rounded-xl bg-slate-200 py-3 font-semibold text-slate-500"
            : "mt-4 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white"
        }
      >
        {isAdded ? "✓ Added to Stack" : "Add to Stack"}
      </button>
    </div>
  );
}

export default TechCard;