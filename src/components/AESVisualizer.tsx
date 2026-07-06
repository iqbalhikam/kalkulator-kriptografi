import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Play, FastForward, Info } from 'lucide-react';
import { textToHexMatrix, subBytes, shiftRows, mixColumnsDummy, addRoundKeyDummy, getRandomCiphertext, sBox } from '../lib/aesMath';

export default function AESVisualizer() {
  const [plaintext, setPlaintext] = useState('HELLO WORLD AES!');
  const [activeStep, setActiveStep] = useState(0);
  const [selectedHex, setSelectedHex] = useState<{val: string, r: number, c: number} | null>(null);
  
  // Matrix states
  const [stateMatrix, setStateMatrix] = useState<string[][]>(textToHexMatrix(plaintext));
  const [subBytesMatrix, setSubBytesMatrix] = useState<string[][]>([]);
  const [shiftRowsMatrix, setShiftRowsMatrix] = useState<string[][]>([]);
  const [mixColsMatrix, setMixColsMatrix] = useState<string[][]>([]);
  const [finalMatrix, setFinalMatrix] = useState<string[][]>([]);
  const [isShiftAnimated, setIsShiftAnimated] = useState(false);
  const [ciphertext, setCiphertext] = useState('');

  // Update matrices when plaintext changes
  useEffect(() => {
    const initial = textToHexMatrix(plaintext);
    setStateMatrix(initial);
    const sb = subBytes(initial);
    setSubBytesMatrix(sb);
    const sr = shiftRows(sb);
    setShiftRowsMatrix(sr);
    const mc = mixColumnsDummy(sr);
    setMixColsMatrix(mc);
    const ak = addRoundKeyDummy(mc);
    setFinalMatrix(ak);
    setIsShiftAnimated(false);
    setCiphertext('');
  }, [plaintext]);

  const handleShiftAnimate = () => {
    setIsShiftAnimated(true);
  };

  const handleFastForward = () => {
    setCiphertext(getRandomCiphertext());
  };

  const renderGrid = (matrix: string[][], interactive: boolean = false, animated: boolean = false) => {
    if (!matrix || matrix.length === 0) return null;
    
    return (
      <div className="grid grid-rows-4 gap-1 w-48">
        {matrix.map((row, rIdx) => {
          // Calculate shift for animation
          const shiftOffsets = [0, -1, -2, -3]; // Row 0: 0, Row 1: -1 col, etc.
          
          return (
            <div key={rIdx} className="grid grid-cols-4 gap-1 relative">
              {row.map((val, cIdx) => {
                let actualColIndex = cIdx;
                if (animated && isShiftAnimated) {
                  // After animation, we show the already shifted array visually matching its data
                  actualColIndex = cIdx; 
                }

                return (
                  <motion.div
                    key={`${rIdx}-${cIdx}`}
                    layout={animated}
                    initial={animated ? { x: 0 } : false}
                    animate={animated && isShiftAnimated ? { 
                      x: shiftOffsets[rIdx] === 0 ? 0 : 
                         // A simple simulation of jumping to the left. 
                         // In a real flex/grid layout it's tricky without absolute positioning.
                         // We will rely on Framer layout animations by conditionally rendering 
                         // the shifted matrix data after button click.
                         0
                    } : {}}
                    onClick={() => interactive && setSelectedHex({val, r: rIdx, c: cIdx})}
                    className={`h-10 w-10 flex items-center justify-center rounded text-sm font-mono font-bold transition-colors
                      ${interactive ? 'cursor-pointer hover:bg-cyber-blue hover:text-white' : ''}
                      ${selectedHex?.r === rIdx && selectedHex?.c === cIdx ? 'bg-cyber-blue text-white ring-2 ring-white' : 'bg-cyber-dark text-cyber-text border border-white/10'}
                      ${animated && isShiftAnimated && rIdx > 0 ? 'bg-cyber-purple/20 border-cyber-purple/50 text-cyber-purple' : ''}
                    `}
                  >
                    {val}
                  </motion.div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-cyber-card rounded-xl p-6 shadow-lg border border-white/5 space-y-8 animate-fade-in">
      
      {/* Header & Input */}
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-2xl font-bold text-cyber-neonGreen flex items-center gap-2 mb-4">
          <Shield size={28} />
          AES-256 Visualizer (Ronde 1)
        </h2>
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="space-y-2">
            <label className="block text-sm text-cyber-muted">Input Plaintext (Max 16 Karakter)</label>
            <input 
              type="text" 
              maxLength={16}
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              className="w-full bg-cyber-dark border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyber-neonGreen"
            />
            <p className="text-xs text-cyber-muted">Teks otomatis diubah menjadi format Matrix 4x4 State (Column-major order).</p>
          </div>
          <div>
            <p className="text-sm text-cyber-muted mb-2">Initial State Matrix (Hex):</p>
            {renderGrid(stateMatrix)}
          </div>
        </div>
      </div>

      {/* Edu-Mode Timeline */}
      <div className="space-y-12">
        <h3 className="text-xl font-bold text-white border-l-4 border-cyber-blue pl-3">Step-by-Step Ronde 1</h3>

        {/* Step 1: SubBytes */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <div className="inline-block px-3 py-1 bg-cyber-blue/20 text-cyber-blue rounded-full text-xs font-bold mb-2">STEP 1</div>
            <h4 className="text-lg font-bold text-white">SubBytes (Substitusi S-Box)</h4>
            <p className="text-sm text-cyber-muted">
              Setiap byte pada state matrix diganti dengan byte lain menggunakan tabel substitusi (Rijndael S-Box). Ini memberikan sifat <em>Non-linearity</em> pada AES.
            </p>
            <p className="text-xs text-cyber-neonGreen flex items-center gap-1"><Info size={14} /> Klik salah satu kotak hex di samping untuk melihat prosesnya.</p>
            
            {selectedHex && (
              <div className="mt-4 p-4 bg-cyber-dark rounded-lg border border-cyber-blue/30 text-sm font-mono">
                <p>Nilai Awal: <span className="text-white font-bold">{selectedHex.val}</span></p>
                <p className="text-cyber-muted text-xs mt-1">S-Box Index: {parseInt(selectedHex.val, 16)}</p>
                <p className="mt-2">Nilai SubBytes: <span className="text-cyber-neonGreen font-bold text-lg">{subBytesMatrix[selectedHex.r][selectedHex.c]}</span></p>
              </div>
            )}
          </div>
          <div className="flex justify-center">
            {renderGrid(subBytesMatrix, true)}
          </div>
        </div>

        {/* Step 2: ShiftRows */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3 order-2 md:order-1 flex justify-center">
            {/* If animated, show the shifted matrix, otherwise show subBytes matrix */}
            {renderGrid(isShiftAnimated ? shiftRowsMatrix : subBytesMatrix, false, true)}
          </div>
          <div className="space-y-3 order-1 md:order-2">
            <div className="inline-block px-3 py-1 bg-cyber-purple/20 text-cyber-purple rounded-full text-xs font-bold mb-2">STEP 2</div>
            <h4 className="text-lg font-bold text-white">ShiftRows (Pergeseran Baris)</h4>
            <p className="text-sm text-cyber-muted">
              Baris-baris matriks digeser secara melingkar ke kiri:
              <br/>- Baris 0: Tidak digeser.
              <br/>- Baris 1: Digeser 1 posisi.
              <br/>- Baris 2: Digeser 2 posisi.
              <br/>- Baris 3: Digeser 3 posisi.
            </p>
            <button 
              onClick={handleShiftAnimate}
              disabled={isShiftAnimated}
              className="mt-3 flex items-center gap-2 px-4 py-2 bg-cyber-purple text-white rounded-lg hover:bg-cyber-purple/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play size={16} fill="currentColor" />
              {isShiftAnimated ? 'Telah Digeser' : 'Jalankan Animasi ShiftRows'}
            </button>
          </div>
        </div>

        {/* Step 3: MixColumns */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <div className="inline-block px-3 py-1 bg-cyber-neonGreen/20 text-cyber-neonGreen rounded-full text-xs font-bold mb-2">STEP 3</div>
            <h4 className="text-lg font-bold text-white">MixColumns</h4>
            <p className="text-sm text-cyber-muted">
              Operasi transformasi linear pada setiap kolom matriks.
              Tahap ini memastikan perubahan 1 huruf akan menyebar ke seluruh blok <strong>(Diffusion)</strong>.
            </p>
          </div>
          <div className="flex justify-center">
            {renderGrid(mixColsMatrix)}
          </div>
        </div>

        {/* Step 4: AddRoundKey */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
           <div className="space-y-3 order-2 md:order-1 flex justify-center relative">
            {renderGrid(finalMatrix)}
          </div>
          <div className="space-y-3 order-1 md:order-2">
            <div className="inline-block px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-bold mb-2">STEP 4</div>
            <h4 className="text-lg font-bold text-white">AddRoundKey (XOR)</h4>
            <p className="text-sm text-cyber-muted">
              Setiap byte dari *State Matrix* di-XOR dengan *Round Key* khusus untuk ronde ini. Ini mengakhiri proses Ronde ke-1 AES.
            </p>
          </div>
        </div>
      </div>

      {/* Conclusion / Fast Forward */}
      <div className="mt-12 pt-8 border-t border-white/10 text-center">
        <h3 className="text-xl font-bold text-white mb-4">Selesai Ronde 1!</h3>
        <p className="text-sm text-cyber-muted max-w-2xl mx-auto mb-6">
          Dalam enkripsi AES-256 yang sesungguhnya, proses ini (Ronde 1 hingga 14) diulang terus menerus dengan Round Key yang berbeda-beda hingga menghasilkan *Ciphertext* final yang sangat aman.
        </p>
        <button 
          onClick={handleFastForward}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-cyber-dark font-bold rounded-xl hover:bg-gray-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]"
        >
          <FastForward size={20} fill="currentColor" />
          Fast Forward 13 Rounds
        </button>

        {ciphertext && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 p-6 bg-cyber-dark border border-cyber-neonGreen/50 rounded-xl"
          >
            <p className="text-sm text-cyber-neonGreen mb-2">FINAL CIPHERTEXT (Base64 Output)</p>
            <p className="font-mono text-2xl text-white break-all">{ciphertext}</p>
          </motion.div>
        )}
      </div>

    </div>
  );
}
