import React from 'react';
import { motion } from 'framer-motion';
import { type EuclideanStep, type ModPowStep, gcd, gcdSteps } from '../utils/rsaMath';

interface CardProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

const Card = ({ title, children, delay = 0 }: CardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="bg-cyber-card rounded-xl p-5 shadow-lg border border-white/5"
  >
    <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">{title}</h3>
    {children}
  </motion.div>
);

export const FormulaCard = ({ p, q, n, phi }: { p: number, q: number, n: number, phi: number }) => (
  <Card title="1. n & φ (Phi) Calculation" delay={0.1}>
    <div className="space-y-4 text-cyber-text">
      <div>
        <p className="text-sm text-cyber-muted mb-1">Modulus Formula: <span className="font-math italic">n = p × q</span></p>
        <div className="bg-cyber-dark p-3 rounded border border-cyber-neonGreen/20 font-math text-lg">
          n = {p} × {q} = <span className="text-cyber-neonGreen font-bold">{n}</span>
        </div>
      </div>
      <div>
        <p className="text-sm text-cyber-muted mb-1">Euler's Totient: <span className="font-math italic">φ = (p - 1) × (q - 1)</span></p>
        <div className="bg-cyber-dark p-3 rounded border border-cyber-neonGreen/20 font-math text-lg">
          φ = ({p} - 1) × ({q} - 1)
          <br/>
          φ = {p - 1} × {q - 1} = <span className="text-cyber-neonGreen font-bold">{phi}</span>
        </div>
      </div>
    </div>
  </Card>
);

export const EValidityCard = ({ e, phi }: { e: number, phi: number }) => {
  const isCoprime = gcd(e, phi) === 1;
  const steps = gcdSteps(phi, e); // Standard way: larger number first

  return (
    <Card title="2. 'e' Validity Check" delay={0.2}>
      <div className="space-y-3 text-cyber-text">
        <p className="text-sm">
          Untuk menjadi public exponent yang valid, <span className="font-math italic">e</span> ({e}) dan <span className="font-math italic">φ</span> ({phi}) harus relatif prima, artinya Faktor Persekutuan Terbesar (FPB) mereka harus sama dengan 1.
        </p>
        
        <div className="bg-white/5 p-3 rounded-lg text-sm font-math">
          <p className="text-cyber-muted mb-2 text-xs">Pencarian nilai FPB dengan algoritma Euclidean (<span className="italic">a = q × b + r</span>):</p>
          <div className="space-y-1">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <span className="w-8 text-right text-cyber-muted">{step.a}</span>
                <span>=</span>
                <span className="w-6 text-right">{step.q}</span>
                <span className="text-cyber-muted">×</span>
                <span className="w-8 text-right">{step.b}</span>
                <span>+</span>
                <span className="w-8 font-bold text-cyber-blue">{step.r}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-3 rounded border font-math text-lg flex items-center gap-2 ${isCoprime ? 'bg-cyber-dark border-cyber-blue/30' : 'bg-red-900/20 border-red-500/50'}`}>
          FPB({phi}, {e}) = <span className={isCoprime ? 'text-cyber-blue font-bold' : 'text-red-500 font-bold'}>{gcd(e, phi)}</span>
        </div>
        {isCoprime ? (
          <p className="text-xs text-cyber-neonGreen">✓ Valid! {e} dan {phi} adalah relatif prima. Angka {e} bisa digunakan.</p>
        ) : (
          <p className="text-xs text-red-400">✗ Tidak valid. Pilih angka e yang lain.</p>
        )}
      </div>
    </Card>
  );
};

export const EuclideanTableCard = ({ steps, d }: { steps: EuclideanStep[], d: number }) => (
  <Card title="3. Extended Euclidean Algorithm (Finding d)" delay={0.3}>
    <div className="space-y-3 text-cyber-text">
      <p className="text-sm">
        Mencari <span className="font-math italic">d</span> dimana <span className="font-math italic">(e × d) mod φ = 1</span>.
        <br/>
        Ini dilakukan dengan tabel Extended Euclidean.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-cyber-dark text-cyber-muted text-xs uppercase">
            <tr>
              <th className="px-3 py-2 font-math italic">a</th>
              <th className="px-3 py-2 font-math italic">b</th>
              <th className="px-3 py-2 font-math italic">q (a/b)</th>
              <th className="px-3 py-2 font-math italic">r (a%b)</th>
              <th className="px-3 py-2 font-math italic">t1</th>
              <th className="px-3 py-2 font-math italic">t2</th>
              <th className="px-3 py-2 font-math italic">t (t1-q*t2)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-math">
            {steps.map((step, idx) => (
              <tr key={idx} className="hover:bg-white/5">
                <td className="px-3 py-2">{step.a}</td>
                <td className="px-3 py-2">{step.b}</td>
                <td className="px-3 py-2">{step.q}</td>
                <td className="px-3 py-2">{step.r}</td>
                <td className="px-3 py-2">{step.t1}</td>
                <td className="px-3 py-2">{step.t2}</td>
                <td className="px-3 py-2">{step.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-cyber-dark p-3 rounded border border-cyber-purple/30">
        <p className="text-sm">
          Hasil <span className="font-math italic">t1</span> di baris terakhir adalah <span className="font-math font-bold">{steps.length > 0 ? steps[steps.length - 1].t1 : ''}</span>.
        </p>
        <p className="text-sm mt-1">
          Jika negatif, kita tambah dengan <span className="font-math italic">φ</span>: <br/>
          <span className="font-math text-cyber-purple font-bold text-lg">d = {d}</span>
        </p>
      </div>
    </div>
  </Card>
);

export const ModPowCard = ({ title, base, exp, mod, steps, finalResult, isEncryption, delay = 0.4 }: { title: string, base: number, exp: number, mod: number, steps: ModPowStep[], finalResult: number, isEncryption: boolean, delay?: number }) => (
  <Card title={title} delay={delay}>
    <div className="space-y-3 text-cyber-text">
      <p className="text-sm">
        Rumus: <span className="font-math italic">{isEncryption ? 'C = M^e mod n' : 'M = C^d mod n'}</span>
      </p>
      <div className="bg-cyber-dark p-3 rounded border border-white/10 font-math text-center text-lg">
        {base}<sup>{exp}</sup> mod {mod}
      </div>
      <p className="text-xs text-cyber-muted">Menggunakan metode <i>Repeated Squaring</i> (Pangkat Modular Bertahap):</p>
      
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-lg text-xs font-math space-y-1">
            <div className="flex justify-between items-center border-b border-white/10 pb-1 mb-2">
              <span className="font-bold text-cyber-muted uppercase">Step {step.step}</span>
              <span>Pangkat (Exp): <span className="text-white font-bold">{step.exp}</span> <span className={step.isOdd ? 'text-cyber-neonGreen' : 'text-cyber-muted'}>({step.isOdd ? 'Ganjil' : 'Genap'})</span></span>
            </div>
            
            {step.isOdd ? (
              <div className="text-cyber-neonGreen">
                <span className="opacity-80">Pangkat ganjil, kalikan Result dengan Base:</span><br/>
                Result = ({step.prevResult} × {step.currentBase}) mod {mod} = <strong className="text-sm">{step.newResult}</strong>
              </div>
            ) : (
              <div className="text-cyber-muted">
                <span className="opacity-80">Pangkat genap, Result tidak berubah:</span><br/>
                Result = <strong className="text-sm">{step.newResult}</strong>
              </div>
            )}
            
            <div className="text-cyber-blue mt-2 pt-1 border-t border-white/5">
              <span className="opacity-80">Siapkan Base untuk langkah selanjutnya (Base dikuadratkan):</span><br/>
              Base = ({step.currentBase} × {step.currentBase}) mod {mod} = <strong className="text-sm">{step.newBase}</strong>
            </div>
          </div>
        ))}
      </div>
      
      <div className={`p-3 rounded border mt-2 text-center text-xl font-bold font-math ${isEncryption ? 'bg-cyber-blue/10 border-cyber-blue/50 text-cyber-blue' : 'bg-cyber-neonGreen/10 border-cyber-neonGreen/50 text-cyber-neonGreen'}`}>
        {isEncryption ? 'C' : 'M'} = {finalResult}
      </div>
    </div>
  </Card>
);
