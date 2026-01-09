
import React, { useState } from 'react';
import { 
  Upload, 
  AlertCircle, 
  Dna,
  ArrowRight,
  Cpu,
  Microscope,
  BookOpen,
  Binary,
  Leaf,
  Zap,
  Globe
} from 'lucide-react';
import { CsvData, MicrobeAnalysis } from './types';
import { analyzeMicrobe } from './services/geminiService';
import AnalysisDashboard from './components/AnalysisDashboard';

const App: React.FC = () => {
  const [data, setData] = useState<CsvData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<MicrobeAnalysis[]>([]);
  const [activeAnalysis, setActiveAnalysis] = useState<MicrobeAnalysis | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n').filter(line => line.trim() !== '');
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        const nameIdx = headers.findIndex(h => h.includes('name') || h.includes('microbe') || h.includes('species'));
        
        if (nameIdx === -1) throw new Error("Could not find a 'Microbe Name' column in your file.");

        const rows = lines.slice(1).map(line => {
          const values = line.split(',');
          const obj: Record<string, any> = {};
          headers.forEach((header, i) => { obj[header] = values[i]?.trim(); });
          return obj;
        });

        setData({ headers, rows });
        setLoading(false);
      } catch (err: any) {
        setError(err.message || "Something went wrong while reading the file.");
        setLoading(false);
      }
    };
    reader.readAsText(file);
  };

  const startAnalysis = async () => {
    if (!data) return;
    setLoading(true);
    setError(null);
    try {
      const allResults: MicrobeAnalysis[] = [];
      const sampleRows = data.rows.slice(0, 5); // Analyze up to 5 samples
      for (const row of sampleRows) {
        const res = await analyzeMicrobe(row);
        allResults.push(res);
      }
      setResults(allResults);
      if (allResults.length > 0) setActiveAnalysis(allResults[0]);
    } catch (err: any) {
      setError("The analysis pipeline was interrupted. Please check your data.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setResults([]);
    setActiveAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="h-20 glass-card fixed top-0 w-full z-50 px-8 flex items-center justify-between border-b border-slate-200/60">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={reset}>
          <div className="p-2 bg-emerald-600 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-emerald-600/20">
            <Dna className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tight text-slate-900 uppercase italic">BioSustain</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-1"><BookOpen className="w-3 h-3"/> Research Tool</span>
            <span className="flex items-center gap-1"><Cpu className="w-3 h-3"/> AI Engine</span>
          </div>
          {data && (
            <button onClick={reset} className="px-5 py-2 rounded-full border border-slate-200 text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-50 hover:text-emerald-700 transition-all text-slate-600">
              New Upload
            </button>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Landing Page */}
        {!data && !results.length && (
          <div className="flex flex-col items-center py-12 text-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6 max-w-4xl">
              <h1 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">
                Tiny Giants: <span className="gradient-text">Massive Future</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
                An AI-powered platform that transforms raw laboratory datasets into actionable scientific insights and sustainable cultivation strategies.
              </p>
            </div>

            <label className="relative group cursor-pointer block w-full max-w-xl">
              <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
              <div className="h-64 glass-card rounded-[3rem] border-2 border-dashed border-slate-200 group-hover:border-emerald-500 transition-all flex flex-col items-center justify-center gap-4 hover:shadow-xl">
                <div className="p-6 bg-emerald-600 rounded-2xl group-hover:scale-110 transition-transform shadow-lg">
                  <Upload className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-slate-800">Upload CSV Dataset</p>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Microbe name column required</p>
                </div>
              </div>
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
              <div className="glass-card p-6 rounded-[2rem] border-slate-100 text-left">
                <div className="mb-4 p-2 bg-emerald-50 rounded-xl w-fit text-emerald-600"><Zap className="w-5 h-5"/></div>
                <h3 className="text-md font-bold text-slate-900 mb-2">Yield Prediction</h3>
                <p className="text-sm text-slate-500">Predict industrial production yields and metabolic outputs using Gemini AI.</p>
              </div>
              
              <div className="glass-card p-6 rounded-[2rem] border-slate-100 text-left">
                <div className="mb-4 p-2 bg-emerald-50 rounded-xl w-fit text-emerald-600"><Globe className="w-5 h-5"/></div>
                <h3 className="text-md font-bold text-slate-900 mb-2">Sustainability Scores</h3>
                <p className="text-sm text-slate-500">Calculate Eco-Scores to minimize carbon footprints in laboratory protocols.</p>
              </div>

              <div className="glass-card p-6 rounded-[2rem] border-slate-100 text-left">
                <div className="mb-4 p-2 bg-emerald-50 rounded-xl w-fit text-emerald-600"><Binary className="w-5 h-5"/></div>
                <h3 className="text-md font-bold text-slate-900 mb-2">Growth Simulations</h3>
                <p className="text-sm text-slate-500">Generate high-fidelity growth curves to optimize cultivation timing.</p>
              </div>
            </div>
          </div>
        )}

        {/* Preview State */}
        {data && results.length === 0 && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Dataset Preview</h2>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                  Ready to analyze {data.rows.length} entries
                </p>
              </div>
              <button 
                disabled={loading}
                onClick={startAnalysis}
                className="group px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-lg flex items-center gap-3 transition-all disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Run Analysis"}
                {!loading && <ArrowRight className="w-5 h-5" />}
              </button>
            </div>

            <div className="glass-card rounded-[2rem] overflow-hidden border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <tr>{data.headers.map((h, i) => <th key={i} className="px-6 py-4">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.rows.slice(0, 5).map((row, i) => (
                      <tr key={i} className="hover:bg-emerald-50 transition-colors">
                        {data.headers.map((h, j) => <td key={j} className="px-6 py-4 text-sm font-medium text-slate-600">{row[h]}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Results */}
        {results.length > 0 && (
          <AnalysisDashboard 
            results={results} 
            active={activeAnalysis} 
            onSelect={setActiveAnalysis} 
          />
        )}

        {error && (
          <div className="mt-8 p-6 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-4 text-rose-600">
            <AlertCircle className="w-5 h-5" />
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
