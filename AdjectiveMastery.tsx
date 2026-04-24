import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  Star, 
  Info,
  Trophy,
  Zap,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---

interface Exercise {
  id: number;
  noun: string;
  baseAdj: string;
  options: string[];
  correct: string;
  translation: string;
  reason: string;
}

// --- Data ---

const EXERCISES: Exercise[] = [
  { id: 1, noun: "El libro", baseAdj: "nuevo", options: ["nuevo", "nueva", "nuevos"], correct: "nuevo", translation: "Նոր գիրք", reason: "Արական, եզակի" },
  { id: 2, noun: "La flor", baseAdj: "rojo", options: ["rojo", "roja", "rojas"], correct: "roja", translation: "Կարմիր ծաղիկ", reason: "Իգական, եզակի" },
  { id: 3, noun: "Los gatos", baseAdj: "pequeño", options: ["pequeño", "pequeños", "pequeñas"], correct: "pequeños", translation: "Փոքր կատուներ", reason: "Արական, հոգնակի" },
  { id: 4, noun: "Las manzanas", baseAdj: "verde", options: ["verde", "verdes"], correct: "verdes", translation: "Կանաչ խնձորներ", reason: "Համընդհանուր վերջավորություն -e, հոգնակի" },
  { id: 5, noun: "El coche", baseAdj: "rápido", options: ["rápido", "rápida", "rápidos"], correct: "rápido", translation: "Արագ մեքենա", reason: "Արական, եզակի" },
  { id: 6, noun: "La mesa", baseAdj: "limpio", options: ["limpio", "limpia", "limpias"], correct: "limpia", translation: "Մաքուր սեղան", reason: "Իգական, եզակի" },
  { id: 7, noun: "Los zapatos", baseAdj: "sucio", options: ["sucio", "sucitos", "sucios"], correct: "sucios", translation: "Կեղտոտ կոշիկներ", reason: "Արական, հոգնակի" },
  { id: 8, noun: "Las camisas", baseAdj: "blanco", options: ["blanco", "blanca", "blancas"], correct: "blancas", translation: "Սպիտակ շապիկներ", reason: "Իգական, հոգնակի" },
  { id: 9, noun: "El sol", baseAdj: "brillante", options: ["brillante", "brillantes"], correct: "brillante", translation: "Փայլուն արև", reason: "Համընդհանուր վերջավորություն -e, եզակի" },
  { id: 10, noun: "La luna", baseAdj: "hermoso", options: ["hermoso", "hermosa", "hermosas"], correct: "hermosa", translation: "Գեղեցիկ լուսին", reason: "Իգական, եզակի" },
  { id: 11, noun: "Los edificios", baseAdj: "alto", options: ["alto", "alta", "altos"], correct: "altos", translation: "Բարձր շենքեր", reason: "Արական, հոգնակի" },
  { id: 12, noun: "Las puertas", baseAdj: "cerrado", options: ["cerrado", "cerrada", "cerradas"], correct: "cerradas", translation: "Փակ դռներ", reason: "Իգական, հոգնակի" },
  { id: 13, noun: "El perro", baseAdj: "bueno", options: ["bueno", "buena", "buenos"], correct: "bueno", translation: "Լավ շուն", reason: "Արական, եզակի" },
  { id: 14, noun: "La comida", baseAdj: "delicioso", options: ["delicioso", "deliciosa", "deliciosas"], correct: "deliciosa", translation: "Համեղ ուտելիք", reason: "Իգական, եզակի" },
  { id: 15, noun: "Los exámenes", baseAdj: "difícil", options: ["difícil", "difíciles"], correct: "difíciles", translation: "Դժվար քննություններ", reason: "Բաղաձայնով վերջացող, հոգնակի (+es)" },
  { id: 16, noun: "La lección", baseAdj: "fácil", options: ["fácil", "fáciles"], correct: "fácil", translation: "Հեշտ դաս", reason: "Իգական, եզակի (բաղաձայնով)" },
  { id: 17, noun: "Los árboles", baseAdj: "grande", options: ["grande", "grandes"], correct: "grandes", translation: "Մեծ ծառեր", reason: "Համընդհանուր վերջավորություն -e, հոգնակի" },
  { id: 18, noun: "La ciudad", baseAdj: "antiguo", options: ["antiguo", "antigua", "antiguas"], correct: "antigua", translation: "Հին քաղաք", reason: "Իգական, եզակի" },
  { id: 19, noun: "Los mares", baseAdj: "azul", options: ["azul", "azules"], correct: "azules", translation: "Կապույտ ծովեր", reason: "Հոգնակի (+es)" },
  { id: 20, noun: "Las estrellas", baseAdj: "amarillo", options: ["amarillo", "amarilla", "amarillas"], correct: "amarillas", translation: "Դեղին աստղեր", reason: "Իգական, հոգնակի" },
  { id: 21, noun: "El hombre", baseAdj: "pobre", options: ["pobre", "pobres"], correct: "pobre", translation: "Աղքատ մարդ", reason: "Համընդհանուր վերջավորություն -e, եզակի" },
  { id: 22, noun: "Las mujeres", baseAdj: "inteligente", options: ["inteligente", "inteligentes"], correct: "inteligentes", translation: "Խելացի կանայք", reason: "Համընդհանուր վերջավորություն -e, հոգնակի" },
  { id: 23, noun: "El niño", baseAdj: "feliz", options: ["feliz", "felices"], correct: "feliz", translation: "Երջանիկ երեխա", reason: "Եզակի" },
  { id: 24, noun: "Las chicas", baseAdj: "alegre", options: ["alegre", "alegres"], correct: "alegres", translation: "Ուրախ աղջիկներ", reason: "Համընդհանուր վերջավորություն -e, հոգնակի" },
  { id: 25, noun: "El trabajo", baseAdj: "duro", options: ["duro", "dura", "duros"], correct: "duro", translation: "Ծանր աշխատանք", reason: "Արական, եզակի" },
  { id: 26, noun: "La ventana", baseAdj: "abierto", options: ["abierto", "abierta", "abiertas"], correct: "abierta", translation: "Բաց պատուհան", reason: "Իգական, եզակի" },
  { id: 27, noun: "Los pantalones", baseAdj: "corto", options: ["corto", "cortos", "cortas"], correct: "cortos", translation: "Կարճ տաբատ", reason: "Արական, հոգնակի" },
  { id: 28, noun: "La falda", baseAdj: "largo", options: ["largo", "larga", "largas"], correct: "larga", translation: "Երկար կիսաշրջազգեստ", reason: "Իգական, եզակի" },
  { id: 29, noun: "La fruta", baseAdj: "fresco", options: ["fresco", "fresca", "frescas"], correct: "fresca", translation: "Թարմ միրգ", reason: "Իգական, եզակի" },
  { id: 30, noun: "Los helados", baseAdj: "frío", options: ["frío", "fría", "fríos"], correct: "fríos", translation: "Սառը պաղպաղակներ", reason: "Արական, հոգնակի" }
];

// --- Utilities ---

const speak = (text: string) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }
};

// --- Components ---

const ProgressBar = ({ current, total, score }: { current: number; total: number; score: number }) => {
  const percentage = (current / total) * 100;
  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Ընթացքը</p>
          <div className="text-2xl font-black italic text-white flex items-center gap-2">
            {current} <span className="text-white/20 text-sm">/ {total}</span>
          </div>
        </div>
        <div className="text-right space-y-1">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Միավորներ</p>
          <div className="text-2xl font-black italic text-yellow-400">
            {score}
          </div>
        </div>
      </div>
      <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden border border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400"
        />
      </div>
    </div>
  );
};

export default function AdjectiveMastery() {
  const [view, setView] = useState<'intro' | 'theory' | 'game' | 'finish'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const currentEx = EXERCISES[currentIdx];

  const handleAnswer = (opt: string) => {
    if (feedback !== 'none') return;
    setSelectedOpt(opt);
    
    if (opt === currentEx.correct) {
      setScore(s => s + 1);
      setFeedback('correct');
      speak(`${currentEx.noun} ${opt}`);
      if (currentIdx === EXERCISES.length - 1) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      }
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (currentIdx < EXERCISES.length - 1) {
        setCurrentIdx(i => i + 1);
        setFeedback('none');
        setSelectedOpt(null);
      } else {
        setView('finish');
      }
    }, 1800);
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setFeedback('none');
    setSelectedOpt(null);
    setView('game');
  };

  return (
    <div className="min-h-screen bg-[#0ea5e9] flex flex-col font-sans selection:bg-yellow-400 selection:text-black">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden origin-center">
        <div className="absolute top-0 left-0 w-[80vw] h-[80vw] bg-blue-600 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 opacity-60" />
        <div className="absolute bottom-0 right-0 w-[60vw] h-[60vw] bg-orange-500 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4 opacity-40" />
        <div className="absolute top-1/2 right-0 w-[40vw] h-[40vw] bg-yellow-400 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 opacity-30" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <AnimatePresence mode="wait">
          
          {view === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl w-full text-center space-y-10"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                   <Star size={16} className="text-yellow-400 fill-yellow-400" />
                   <p className="text-[10px] font-black uppercase tracking-widest text-white">30 վարժություն սկսնակների համար</p>
                </div>
                <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter uppercase leading-[0.8] text-white">
                  ADJETIVOS <br /><span className="text-yellow-400">MAESTRO</span>
                </h1>
                <p className="text-white/70 font-bold text-lg md:text-xl max-w-lg mx-auto">
                   Սովորիր ածականների համաձայնեցումը գոյականների հետ։ Հայերենից իսպաներեն թարգմանություն։
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <button 
                  onClick={() => setView('theory')}
                  className="px-10 py-6 bg-white/10 backdrop-blur-md text-white rounded-[2rem] border border-white/20 font-black uppercase tracking-widest text-xs hover:bg-white/20 transition-all flex items-center justify-center gap-3"
                 >
                   <Info size={18} /> Կանոններ
                 </button>
                 <button 
                  onClick={() => setView('game')}
                  className="px-10 py-6 bg-yellow-400 text-stone-900 rounded-[2rem] shadow-[0_10px_0_#ca8a04] active:shadow-none active:translate-y-2 font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3"
                 >
                   Սկսել <ChevronRight size={18} />
                 </button>
              </div>
            </motion.div>
          )}

          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-3xl w-full space-y-8"
            >
               <div className="bg-white/10 backdrop-blur-2xl p-8 md:p-12 rounded-[3rem] border border-white/20 space-y-8 text-white">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-stone-900">
                        <Info size={24} />
                     </div>
                     <h2 className="text-4xl font-black italic tracking-tighter uppercase">Գրագետ խոսքի կանոնները</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-2">
                        <p className="font-black uppercase tracking-widest text-yellow-400 text-xs">Կանոն 1</p>
                        <h4 className="text-xl font-bold italic">Արական և Իգական</h4>
                        <p className="text-sm text-white/60">Եթե բառը վերջանում է <span className="text-white font-bold">-o</span>-ով, այն սովորաբար արական է: Եթե <span className="text-white font-bold">-a</span>-ով՝ իգական:</p>
                     </div>
                     <div className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-2">
                        <p className="font-black uppercase tracking-widest text-emerald-400 text-xs">Կանոն 2</p>
                        <h4 className="text-xl font-bold italic">Հոգնակի թիվ</h4>
                        <p className="text-sm text-white/60">Ավելացնում ենք <span className="text-white font-bold">-s</span> ձայնավորներից հետո և <span className="text-white font-bold">-es</span> բաղաձայններից հետո:</p>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <p className="text-sm font-bold opacity-80">Օրինակներ՝</p>
                     <div className="flex flex-wrap gap-3">
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-bold border border-white/10">Libro nuev<b>o</b></span>
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-bold border border-white/10">Casa nuev<b>a</b></span>
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-bold border border-white/10">Libros nuev<b>os</b></span>
                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-bold border border-white/10">Casas nuev<b>as</b></span>
                     </div>
                  </div>
               </div>

               <div className="flex justify-center">
                  <button 
                    onClick={() => setView('game')}
                    className="px-12 py-6 bg-yellow-400 text-stone-900 rounded-[2rem] shadow-[0_10px_0_#ca8a04] active:shadow-none active:translate-y-2 font-black uppercase tracking-widest transition-all"
                  >
                    Անցնենք խաղին
                  </button>
               </div>
            </motion.div>
          )}

          {view === 'game' && (
            <motion.div 
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl w-full flex flex-col gap-8 md:gap-12"
            >
               <ProgressBar current={currentIdx + 1} total={EXERCISES.length} score={score} />

               <div className="bg-white/10 backdrop-blur-2xl p-10 md:p-20 rounded-[4rem] border border-white/20 shadow-2xl relative overflow-hidden text-center space-y-12">
                  <div className="space-y-2">
                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40">Ինչպե՞ս կլինի իսպաներեն</p>
                    <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase text-white leading-none">
                      {currentEx.translation}
                    </h2>
                  </div>

                  <div className="bg-stone-900/40 p-6 rounded-2xl border border-white/5 inline-flex items-center gap-6">
                     <p className="text-2xl font-black italic text-white uppercase tracking-tighter">
                        {currentEx.noun} <span className="text-yellow-400 border-b-4 border-yellow-400 px-4">{feedback === 'correct' ? currentEx.correct : feedback === 'wrong' ? '???' : '...'}</span>
                     </p>
                     <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/50 cursor-pointer hover:text-white" onClick={() => speak(`${currentEx.noun} ${currentEx.correct}`)}>
                        <Volume2 size={24} />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                     {currentEx.options.map(opt => (
                       <button
                         key={opt}
                         onClick={() => handleAnswer(opt)}
                         disabled={feedback !== 'none'}
                         className={`px-6 py-8 rounded-[2.5rem] border-4 font-black italic text-2xl uppercase transition-all ${
                           selectedOpt === opt 
                             ? (feedback === 'correct' ? 'bg-emerald-500 border-white text-white shadow-2xl skew-x-[-10deg]' : 'bg-red-600 border-white text-white translate-y-2') 
                             : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white hover:border-white/30'
                         }`}
                       >
                         {opt}
                       </button>
                     ))}
                  </div>

                  <AnimatePresence>
                    {feedback !== 'none' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-3 pt-6"
                      >
                         {feedback === 'correct' ? (
                           <div className="flex items-center gap-2 text-emerald-400 font-black uppercase tracking-widest text-xs">
                             <CheckCircle2 size={18} /> Ճիշտ է։ {currentEx.reason}
                           </div>
                         ) : (
                           <div className="flex items-center gap-2 text-red-400 font-black uppercase tracking-widest text-xs">
                             <XCircle size={18} /> Սխալ է։ Սա {currentEx.reason}
                           </div>
                         )}
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            </motion.div>
          )}

          {view === 'finish' && (
            <motion.div 
              key="finish"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl w-full text-center space-y-12"
            >
               <div className="space-y-6">
                  <div className="w-48 h-48 bg-yellow-400 rounded-[4rem] mx-auto flex items-center justify-center shadow-[0_20px_0_#ca8a04] border-8 border-white/20">
                     <Trophy size={96} className="text-stone-900 animate-bounce" />
                  </div>
                  <h1 className="text-7xl font-black italic uppercase tracking-tighter leading-none text-white">
                    ԲՐԱՎՈ՛<br />
                    <span className="text-emerald-400">ՎԱՐՊԵՏ</span>
                  </h1>
                  <div className="inline-block p-10 bg-white/10 backdrop-blur-xl rounded-[4rem] border border-white/20 shadow-2xl">
                     <p className="text-[10px] font-black uppercase text-white/50 mb-4 tracking-[0.5em]">Վերջնական արդյունք</p>
                     <div className="text-9xl font-black italic tracking-tighter text-yellow-400">
                        {score} <span className="text-white/20 text-4xl">/ {EXERCISES.length}</span>
                     </div>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <button 
                    onClick={restart}
                    className="px-16 py-8 bg-white text-stone-900 font-black uppercase tracking-widest text-sm rounded-[2rem] hover:bg-emerald-400 hover:text-white transition-all flex items-center justify-center gap-4 group"
                  >
                    <RotateCcw size={20} className="group-hover:rotate-[-90deg] transition-transform" /> Կրկնել
                  </button>
                  <button 
                    onClick={() => setView('intro')}
                    className="px-16 py-8 bg-stone-900 text-white border border-white/20 font-black uppercase tracking-widest text-sm rounded-[2rem] hover:bg-stone-800 transition-all"
                  >
                    Գլխավոր
                  </button>
               </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      <footer className="p-12 flex flex-col items-center gap-6 opacity-30 relative z-10">
         <div className="flex items-center gap-6">
            <Zap size={20} className="text-yellow-400" />
            <div className="h-px w-24 bg-white/20" />
            <Star size={20} className="text-emerald-400" />
         </div>
         <p className="text-[10px] font-black uppercase tracking-[1em] text-white">Language Master v2.0</p>
      </footer>
    </div>
  );
}
