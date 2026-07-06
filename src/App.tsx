import { useState, useMemo } from 'react';
import { Shield, BookOpen } from 'lucide-react';
import { InputPanel } from './components/InputPanel';
import { CoreEnginePanel } from './components/CoreEnginePanel';
import { FormulaCard, EValidityCard, EuclideanTableCard, ModPowCard } from './components/EduCards';
import AESVisualizer from './components/AESVisualizer';
import { isPrime, extendedEuclideanSteps, modPowSteps } from './utils/rsaMath';

function App() {
  const [p, setP] = useState<string>('11');
  const [q, setQ] = useState<string>('13');
  const [m, setM] = useState<string>('7');
  const [e, setE] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'rsa' | 'aes'>('rsa');

  // Derived states
  const pNum = parseInt(p);
  const qNum = parseInt(q);
  const mNum = parseInt(m);
  const eNum = parseInt(e);

  const isValidPrimes = !isNaN(pNum) && !isNaN(qNum) && isPrime(pNum) && isPrime(qNum) && pNum !== qNum;

  const n = isValidPrimes ? pNum * qNum : null;
  const phi = isValidPrimes ? (pNum - 1) * (qNum - 1) : null;

  const euclideanData = useMemo(() => {
    if (phi && eNum && !isNaN(eNum)) {
      return extendedEuclideanSteps(eNum, phi);
    }
    return { steps: [], d: null };
  }, [eNum, phi]);

  const d = euclideanData.d;

  const encryptionData = useMemo(() => {
    if (n && eNum && !isNaN(mNum) && !isNaN(eNum)) {
      return modPowSteps(mNum, eNum, n);
    }
    return { steps: [], result: null };
  }, [mNum, eNum, n]);

  const decryptionData = useMemo(() => {
    if (n && d && d !== -1 && encryptionData.result !== null) {
      return modPowSteps(encryptionData.result, d, n);
    }
    return { steps: [], result: null };
  }, [encryptionData.result, d, n]);

  return (
    <div className="min-h-screen bg-cyber-dark text-cyber-text font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyber-blue/10 rounded-xl border border-cyber-blue/30">
              <Shield className="text-cyber-blue" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-linear-to-r from-cyber-neonGreen to-cyber-blue bg-clip-text text-transparent">
                Crypto Edu-Tools
              </h1>
              <p className="text-cyber-muted mt-1 flex items-center gap-2">
                <BookOpen size={16} /> Interactive Cryptography Learning
              </p>
            </div>
          </div>
          
          <div className="flex bg-cyber-dark border border-white/10 rounded-lg p-1">
            <button 
              onClick={() => setActiveTab('rsa')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${activeTab === 'rsa' ? 'bg-cyber-blue text-white' : 'text-cyber-muted hover:text-white'}`}
            >
              RSA Calculator
            </button>
            <button 
              onClick={() => setActiveTab('aes')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-colors ${activeTab === 'aes' ? 'bg-cyber-neonGreen text-white' : 'text-cyber-muted hover:text-white'}`}
            >
              AES Visualizer
            </button>
          </div>
        </header>

        {activeTab === 'rsa' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Interactive Inputs & Core Engine (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <InputPanel p={p} q={q} m={m} setP={setP} setQ={setQ} setM={setM} />
            <CoreEnginePanel n={n} phi={phi} e={e} setE={setE} d={d} />
          </div>

          {/* Right Column: Edu-Mode Step-by-Step (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-cyber-card rounded-xl p-6 shadow-lg border border-white/5 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <BookOpen className="text-cyber-neonGreen" size={24} />
                  Step-by-Step Breakdown (Edu-Mode)
                </h2>
              </div>

              {!isValidPrimes ? (
                <div className="flex flex-col items-center justify-center h-64 text-cyber-muted text-center border-2 border-dashed border-white/10 rounded-xl">
                  <Shield size={48} className="mb-4 opacity-20" />
                  <p>Masukkan dua bilangan prima yang berbeda (p & q)<br/>untuk melihat langkah-langkah RSA.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {n !== null && phi !== null && (
                    <FormulaCard p={pNum} q={qNum} n={n} phi={phi} />
                  )}
                  
                  {eNum ? (
                    <EValidityCard e={eNum} phi={phi!} />
                  ) : null}

                  {euclideanData.steps.length > 0 && d !== null ? (
                    <EuclideanTableCard steps={euclideanData.steps} d={d} />
                  ) : null}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {encryptionData.result !== null && (
                      <ModPowCard 
                        title="4. Encryption (C = M^e mod n)" 
                        base={mNum} 
                        exp={eNum} 
                        mod={n!} 
                        steps={encryptionData.steps} 
                        finalResult={encryptionData.result} 
                        isEncryption={true}
                        delay={0.4}
                      />
                    )}
                    
                    {decryptionData.result !== null && d !== null && (
                      <ModPowCard 
                        title="5. Decryption (M = C^d mod n)" 
                        base={encryptionData.result} 
                        exp={d as number} 
                        mod={n!} 
                        steps={decryptionData.steps} 
                        finalResult={decryptionData.result} 
                        isEncryption={false}
                        delay={0.5}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        ) : (
          <AESVisualizer />
        )}
      </div>
    </div>
  );
}

export default App;
