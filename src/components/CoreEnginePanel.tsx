import { useEffect } from 'react';
import { getValidExponents } from '../utils/rsaMath';

interface CoreEnginePanelProps {
  n: number | null;
  phi: number | null;
  e: string;
  setE: (val: string) => void;
  d: number | null;
}

export function CoreEnginePanel({ n, phi, e, setE, d }: CoreEnginePanelProps) {
  const validEs = phi ? getValidExponents(phi) : [];

  // Auto-select first valid E if none is selected or selected is invalid
  useEffect(() => {
    if (validEs.length > 0) {
      const eNum = parseInt(e);
      if (!eNum || !validEs.includes(eNum)) {
        setE(validEs[0].toString());
      }
    }
  }, [validEs, e, setE]);

  return (
    <div className="bg-cyber-card rounded-xl p-6 shadow-lg border border-cyber-neonGreen/20">
      <h2 className="text-xl font-bold text-cyber-neonGreen mb-6">
        2. Core RSA Parameters
      </h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="p-4 bg-cyber-dark rounded-lg border border-cyber-neonGreen/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyber-neonGreen"></div>
          <p className="text-sm text-cyber-muted mb-1">Modulus (<span className="font-math italic">n</span>)</p>
          <p className="text-3xl font-bold font-math text-white">
            {n !== null && !isNaN(n) ? n : '-'}
          </p>
        </div>

        <div className="p-4 bg-cyber-dark rounded-lg border border-cyber-neonGreen/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyber-neonGreen"></div>
          <p className="text-sm text-cyber-muted mb-1">Totient (<span className="font-math italic">φ</span>)</p>
          <p className="text-3xl font-bold font-math text-white">
            {phi !== null && !isNaN(phi) ? phi : '-'}
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-sm text-cyber-muted">Public Exponent (<span className="font-math italic text-cyber-blue">e</span>)</label>
          <select 
            value={e}
            onChange={(evt) => setE(evt.target.value)}
            disabled={validEs.length === 0}
            className="w-full bg-cyber-dark border border-cyber-blue/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyber-blue disabled:opacity-50"
          >
            <option value="">Select an E...</option>
            {validEs.map(val => (
              <option key={val} value={val}>{val}</option>
            ))}
          </select>
          <p className="text-xs text-cyber-muted mt-1">Recommended values relative prime to φ</p>
        </div>

        <div className="p-4 bg-cyber-dark rounded-lg border border-cyber-purple/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-cyber-purple"></div>
          <p className="text-sm text-cyber-muted mb-1">Private Exponent (<span className="font-math italic text-cyber-purple">d</span>)</p>
          <p className="text-2xl font-bold font-math text-cyber-purple">
            {d !== null && d !== -1 && !isNaN(d) ? d : '-'}
          </p>
        </div>
      </div>
    </div>
  );
}
