import UploadForm from "./components/UploadForm";
import ResultCard from "./components/ResultCard";

function App() {
  const [result, setResult] = useState(null); // null = nothing shown on first load
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-lg">
            🍃
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-none">FoodSnap AI</h1>
            <p className="text-xs text-gray-400 mt-0.5">Instant Food Recognition & Nutrition Analysis</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            What's on your plate?
          </h2>
          <p className="text-gray-500 text-base max-w-md mx-auto">
            Upload a photo of any food and its identify food and get instant nutritional insights powered by AI.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: Upload */}
          <div>
            <UploadForm setResult={setResult} setLoading={setLoading} />
          </div>

          {/* Right: Result */}
          <div>
            {loading ? (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 flex flex-col items-center justify-center gap-4 aspect-square">
                <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin" />
                <p className="text-gray-500 text-sm font-medium">Analyzing your food...</p>
              </div>
            ) : result ? (
              <ResultCard result={result} />
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 flex flex-col items-center justify-center gap-3 aspect-square text-center">
                <div className="text-5xl opacity-30">🥗</div>
                <p className="text-gray-400 text-sm">
                  Your nutrition results will appear here after uploading a food photo.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;