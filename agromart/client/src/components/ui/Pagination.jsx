export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;
  const range = [];
  for (let i = Math.max(1, page - 2); i <= Math.min(pages, page + 2); i++) range.push(i);

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button onClick={() => onPage(page - 1)} disabled={page === 1}
        className="px-3 py-2 rounded-xl text-sm font-medium border border-gray-200 disabled:opacity-40 hover:border-forest-600 hover:text-forest-600 transition-colors">
        ← Prev
      </button>
      {range[0] > 1 && <><button onClick={() => onPage(1)} className="px-3 py-2 rounded-xl text-sm border border-gray-200 hover:border-forest-600 hover:text-forest-600 transition-colors">1</button><span className="text-gray-400">…</span></>}
      {range.map((p) => (
        <button key={p} onClick={() => onPage(p)}
          className={`px-3 py-2 rounded-xl text-sm font-medium border transition-colors ${p === page ? 'bg-forest-600 text-white border-forest-600' : 'border-gray-200 hover:border-forest-600 hover:text-forest-600'}`}>
          {p}
        </button>
      ))}
      {range[range.length - 1] < pages && <><span className="text-gray-400">…</span><button onClick={() => onPage(pages)} className="px-3 py-2 rounded-xl text-sm border border-gray-200 hover:border-forest-600 hover:text-forest-600 transition-colors">{pages}</button></>}
      <button onClick={() => onPage(page + 1)} disabled={page === pages}
        className="px-3 py-2 rounded-xl text-sm font-medium border border-gray-200 disabled:opacity-40 hover:border-forest-600 hover:text-forest-600 transition-colors">
        Next →
      </button>
    </div>
  );
}
