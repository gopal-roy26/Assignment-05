function YourStack({ stack, onRemove, onRemoveAll }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900">Your Stack</h3>
      <p className="mt-1 text-sm text-slate-400">
        {stack.length === 0
          ? "No technologies selected yet."
          : stack.length + " Technology Selected"}
      </p>

      {stack.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-400">
          Your stack is empty.
        </div>
      ) : (
        <div>
          <div className="mt-4 flex flex-col gap-3">
            {stack.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-100 px-3 py-2"
              >
                <img src={item.icon} alt={item.name} className="h-8 w-8" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.category}</p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="px-2 text-lg text-slate-400 hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={onRemoveAll}
            className="mt-5 w-full rounded-lg border border-red-500 py-2 font-semibold text-red-500 hover:bg-red-50"
          >
            Remove All
          </button>
        </div>
      )}
    </div>
  );
}

export default YourStack;