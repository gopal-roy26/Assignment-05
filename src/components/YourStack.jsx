function YourStack() {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900">Your Stack</h3>
      <p className="mt-1 text-sm text-slate-400">No technologies selected yet.</p>
      <div className="mt-4 rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-400">
        Your stack is empty.
      </div>
    </div>
  );
}

export default YourStack;