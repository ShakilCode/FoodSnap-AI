import NutritionChart from "./NutritionChart";

const StatBadge = ({ label, value, color }) => (
  <div className={`rounded-xl p-3 ${color}`}>
    <p className="text-xs font-medium text-gray-500 mb-0.5">{label}</p>
    <p className="text-base font-bold text-gray-900">{value ?? "—"}</p>
  </div>
);

// Converts 0.99 → "99%", 1 → "100%", handles already-string values
const formatConfidence = (raw) => {
  if (raw === null || raw === undefined) return null;
  const num = parseFloat(raw);
  if (!isNaN(num)) {
    const pct = num <= 1 ? Math.round(num * 100) : Math.round(num);
    return `${pct}%`;
  }
  return String(raw);
};

const ResultCard = ({ result }) => {
  if (!result) return null;
  const n = result.nutrition;
  const confidenceDisplay = formatConfidence(result.confidence);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Food Title */}
      <div className="px-5 pt-5 pb-4 border-b border-gray-100">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{result.food}</h2>
            {/* Fix #3 — clarify serving size */}
            <p className="text-sm text-gray-400 mt-0.5">Nutrition per 100g</p>
          </div>
          {/* Fix #2 — show confidence as percentage */}
          {confidenceDisplay && (
            <span className="shrink-0 inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-100">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              {confidenceDisplay} match
            </span>
          )}
        </div>
      </div>

      {n && (
        <>
          {/* Stat Grid */}
          <div className="px-5 pt-4 grid grid-cols-2 gap-2">
            <StatBadge label="Calories" value={n.Calories} color="bg-orange-50" />
            <StatBadge label="Protein" value={n.Protein} color="bg-blue-50" />
            <StatBadge label="Carbohydrates" value={n.Carbohydrates} color="bg-yellow-50" />
            <StatBadge label="Fat" value={n.Fat} color="bg-pink-50" />
            <div className="col-span-2">
              <StatBadge label="Fiber" value={n.Fiber} color="bg-green-50" />
            </div>
          </div>

          {/* Chart */}
          <div className="px-5 pb-5 pt-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Chart Overview
            </p>
            <NutritionChart nutrition={n} />
          </div>
        </>
      )}
    </div>
  );
};

export default ResultCard;