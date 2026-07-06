import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { isPrime, generateRandomPrime } from '../utils/rsaMath';

interface InputPanelProps {
  p: string;
  q: string;
  m: string;
  setP: (val: string) => void;
  setQ: (val: string) => void;
  setM: (val: string) => void;
}

export function InputPanel({ p, q, m, setP, setQ, setM }: InputPanelProps) {
  const pNum = parseInt(p);
  const qNum = parseInt(q);
  const pIsPrime = p === '' || isPrime(pNum);
  const qIsPrime = q === '' || isPrime(qNum);

  const handleRandomize = () => {
    let newP = generateRandomPrime(100);
    let newQ = generateRandomPrime(100);
    while (newQ === newP) {
      newQ = generateRandomPrime(100);
    }
    setP(newP.toString());
    setQ(newQ.toString());
  };

  return (
    <div className="bg-cyber-card rounded-xl p-6 shadow-lg border border-cyber-blue/20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-cyber-blue flex items-center gap-2">
          1. Prime Selection & Message
        </h2>
        <button 
          onClick={handleRandomize}
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-cyber-dark hover:bg-cyber-blue/10 border border-cyber-blue/30 rounded-lg transition-colors text-cyber-blue"
        >
          <RefreshCw size={16} />
          Random Primes
        </button>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm text-cyber-muted">Prime 1 (<span className="font-math italic text-cyber-neonGreen">p</span>)</label>
            <input 
              type="number" 
              value={p}
              onChange={(e) => setP(e.target.value)}
              className={`w-full bg-cyber-dark border rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 ${pIsPrime ? 'border-cyber-blue/30 focus:ring-cyber-blue' : 'border-red-500 focus:ring-red-500'}`}
              placeholder="e.g. 11"
            />
            {!pIsPrime && (
              <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                <AlertTriangle size={12} /> Angka ini bukan bilangan prima!
              </p>
            )}
          </div>
          <div className="space-y-2">
            <label className="block text-sm text-cyber-muted">Prime 2 (<span className="font-math italic text-cyber-neonGreen">q</span>)</label>
            <input 
              type="number" 
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className={`w-full bg-cyber-dark border rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 ${qIsPrime ? 'border-cyber-blue/30 focus:ring-cyber-blue' : 'border-red-500 focus:ring-red-500'}`}
              placeholder="e.g. 13"
            />
            {!qIsPrime && (
              <p className="text-red-500 text-xs flex items-center gap-1 mt-1">
                <AlertTriangle size={12} /> Angka ini bukan bilangan prima!
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm text-cyber-muted">Message / Plaintext (<span className="font-math italic text-cyber-purple">M</span>) as Number</label>
          <input 
            type="number" 
            value={m}
            onChange={(e) => setM(e.target.value)}
            className="w-full bg-cyber-dark border border-cyber-purple/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyber-purple"
            placeholder="e.g. 7"
          />
        </div>
      </div>
    </div>
  );
}
