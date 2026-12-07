
import React, { useState, useEffect } from 'react';
import { getBibleQuiz, getDailyVerse } from '../services/gemini';
import { QuizQuestion, DailyJournal } from '../types';

const BibleTools: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'quiz' | 'journal'>('quiz');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [dailyVerse, setDailyVerse] = useState<{verse: string, reference: string, devotional: string} | null>(null);
  const [loading, setLoading] = useState(false);
  const [verseError, setVerseError] = useState<string | null>(null);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [journal, setJournal] = useState<DailyJournal[]>([]);
  const [newJournal, setNewJournal] = useState({ verse: '', reflection: '' });

  useEffect(() => {
    fetchDailyVerse();
  }, []);

  const fetchDailyVerse = async () => {
    setLoading(true);
    setVerseError(null);
    try {
      const data = await getDailyVerse();
      setDailyVerse(data);
    } catch (err) {
      setVerseError(err instanceof Error ? err.message : 'Gagal memuat renungan harian.');
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = async () => {
    setLoading(true);
    setQuizError(null);
    try {
      const data = await getBibleQuiz();
      if (data && data.length > 0) {
        setQuestions(data);
        setCurrentQuizIndex(0);
        setScore(0);
        setQuizFinished(false);
      }
    } catch (err) {
      setQuizError(err instanceof Error ? err.message : 'Gagal memuat kuis Alkitab.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (index: number) => {
    if (index === questions[currentQuizIndex].answer) {
      setScore(score + 1);
    }
    if (currentQuizIndex + 1 < questions.length) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const addJournal = () => {
    if (!newJournal.reflection) return;
    const entry: DailyJournal = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('id-ID'),
      ...newJournal
    };
    setJournal([entry, ...journal]);
    setNewJournal({ verse: '', reflection: '' });
  };

  return (
    <div className="space-y-8">
      {/* Daily Quote/Devotional Banner */}
      {dailyVerse && (
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden group">
           <div className="relative z-10">
             <p className="text-amber-400 font-black uppercase tracking-widest text-xs mb-4">Renungan Harian Singkat</p>
             <h3 className="text-2xl md:text-3xl bible-verse italic mb-2">"{dailyVerse.verse}"</h3>
             <p className="text-amber-400 font-bold mb-6">— {dailyVerse.reference}</p>
             <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
               <p className="text-slate-300 italic">{dailyVerse.devotional}</p>
             </div>
           </div>
           <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 font-serif">"</div>
        </div>
      )}
      {!dailyVerse && verseError && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm font-medium">{verseError}</p>
          <button
            onClick={fetchDailyVerse}
            className="bg-amber-500 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-amber-600 transition-all self-start sm:self-auto"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Navigation */}
      <div className="flex bg-slate-200 p-1 rounded-2xl w-full max-w-sm mx-auto">
        <button 
          onClick={() => setActiveSubTab('quiz')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeSubTab === 'quiz' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Kuis Alkitab
        </button>
        <button 
          onClick={() => setActiveSubTab('journal')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeSubTab === 'journal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Jurnal Firman
        </button>
      </div>

      {activeSubTab === 'quiz' ? (
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
          {loading ? (
             <div className="animate-pulse py-12">
                <div className="text-4xl mb-4">⚡</div>
                <p className="font-bold text-slate-400">Menyiapkan Pertanyaan...</p>
             </div>
          ) : questions.length === 0 || quizFinished ? (
            <div className="py-12 space-y-6">
              <div className="text-6xl">{quizFinished ? '🎉' : '📖'}</div>
              <div>
                <h3 className="text-2xl font-black text-slate-800">{quizFinished ? `Skor Akhir: ${score}/${questions.length}` : 'Siap Menambah Wawasan?'}</h3>
                <p className="text-slate-500 mt-2">Uji pengetahuan Alkitabmu dengan kuis harian.</p>
              </div>
              {quizError && (
                <p className="max-w-md mx-auto text-sm font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3">
                  {quizError}
                </p>
              )}
              <button 
                onClick={startQuiz}
                className="bg-amber-500 text-white px-8 py-4 rounded-full font-black shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                Mulai Kuis Sekarang
              </button>
            </div>
          ) : (
            <div className="max-w-xl mx-auto text-left space-y-8 animate-fadeIn">
               <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase text-amber-500 tracking-widest">Pertanyaan {currentQuizIndex + 1} dari {questions.length}</span>
                  <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500">Skor: {score}</span>
               </div>
               <h4 className="text-2xl font-bold text-slate-800 leading-tight">{questions[currentQuizIndex].question}</h4>
               <div className="grid gap-3">
                 {questions[currentQuizIndex].options.map((opt, idx) => (
                   <button 
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className="p-4 rounded-2xl border-2 border-slate-100 hover:border-amber-400 hover:bg-amber-50 transition-all text-left font-semibold text-slate-700"
                   >
                     <span className="text-amber-500 mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
                   </button>
                 ))}
               </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8 animate-fadeIn">
           <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-xl font-black text-slate-800">Refleksi Harian</h3>
              <input 
                placeholder="Ayat yang dibaca hari ini..." 
                className="w-full p-4 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-amber-400"
                value={newJournal.verse}
                onChange={e => setNewJournal({...newJournal, verse: e.target.value})}
              />
              <textarea 
                placeholder="Apa pesan Tuhan bagimu hari ini? Tuliskan refleksimu..." 
                className="w-full p-4 rounded-xl border bg-slate-50 outline-none focus:ring-2 focus:ring-amber-400 min-h-[120px]"
                value={newJournal.reflection}
                onChange={e => setNewJournal({...newJournal, reflection: e.target.value})}
              />
              <button 
                onClick={addJournal}
                className="w-full bg-slate-900 text-white p-4 rounded-xl font-bold hover:bg-slate-800 transition-all"
              >
                Simpan ke Jurnal Pribadi
              </button>
           </div>

           <div className="space-y-4">
             {journal.map(entry => (
               <div key={entry.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-4">
                 <div className="flex-none w-16 text-center">
                   <p className="text-xs font-bold text-slate-400 uppercase">{entry.date.split('/')[0]}</p>
                   <p className="text-lg font-black text-amber-500">{entry.date.split('/')[1]}</p>
                 </div>
                 <div className="flex-1">
                   <h4 className="font-bold text-slate-800">{entry.verse || 'Bacaan Harian'}</h4>
                   <p className="text-slate-600 italic mt-1 leading-relaxed">"{entry.reflection}"</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default BibleTools;
