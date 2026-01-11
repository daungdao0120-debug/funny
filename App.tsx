
import React, { useState, useEffect, useCallback } from 'react';
import { Category, Word } from './types';
import { VOCABULARY } from './data/vocabulary';
import { speakWord, generateIllustration } from './services/geminiService';

const App: React.FC = () => {
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [selectedWordIndex, setSelectedWordIndex] = useState(0);
  const [learnedWords, setLearnedWords] = useState<string[]>([]);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  // Load progress
  useEffect(() => {
    const saved = localStorage.getItem('english_buddy_progress');
    if (saved) setLearnedWords(JSON.parse(saved));
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('english_buddy_progress', JSON.stringify(learnedWords));
  }, [learnedWords]);

  const filteredWords = currentCategory 
    ? VOCABULARY.filter(w => w.category === currentCategory)
    : [];

  const currentWord = filteredWords[selectedWordIndex];

  const handleSpeak = useCallback((word: string) => {
    speakWord(word);
    if (!learnedWords.includes(word)) {
      setLearnedWords(prev => [...prev, word]);
    }
  }, [learnedWords]);

  const handleNext = () => {
    setSelectedWordIndex(prev => (prev + 1) % filteredWords.length);
  };

  const handlePrev = () => {
    setSelectedWordIndex(prev => (prev - 1 + filteredWords.length) % filteredWords.length);
  };

  const handleCategorySelect = (cat: Category) => {
    setCurrentCategory(cat);
    setSelectedWordIndex(0);
  };

  const handleGenerateImage = async () => {
    if (!currentWord) return;
    setIsGeneratingImage(true);
    const newImg = await generateIllustration(currentWord.word);
    if (newImg) {
      setCustomImages(prev => ({ ...prev, [currentWord.id]: newImg }));
    }
    setIsGeneratingImage(false);
  };

  const resetProgress = () => {
    if (confirm('คุณต้องการเริ่มเรียนใหม่ใช่ไหม? (Do you want to reset your progress?)')) {
      setLearnedWords([]);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col items-center p-4">
      {/* Header */}
      <header className="w-full max-w-2xl flex flex-col items-center mb-8 mt-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-sky-600 drop-shadow-sm mb-2">
          English Buddy 🌟
        </h1>
        <p className="text-lg text-sky-800 font-medium">เรียนรู้ภาษาอังกฤษแสนสนุกสำหรับน้องๆ ป.1</p>
        
        <div className="mt-4 bg-white px-6 py-2 rounded-full shadow-md border-2 border-sky-200 flex items-center gap-3">
          <span className="text-2xl">🏆</span>
          <span className="font-semibold text-sky-700">
            เก่งขึ้น {learnedWords.length} / {VOCABULARY.length} คำแล้ว!
          </span>
          {learnedWords.length > 0 && (
            <button 
              onClick={resetProgress}
              className="text-xs text-red-400 hover:text-red-600 underline ml-2"
            >
              เริ่มใหม่
            </button>
          )}
        </div>
      </header>

      <main className="w-full max-w-4xl flex-grow flex flex-col items-center">
        {!currentCategory ? (
          /* Home Screen - Category Selection */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
            {Object.values(Category).map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className="bg-white p-8 rounded-3xl shadow-lg border-b-8 border-sky-100 hover:border-sky-300 transform hover:-translate-y-1 transition-all flex flex-col items-center group"
              >
                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-4xl">
                    {cat === Category.ANIMALS && '🦁'}
                    {cat === Category.COLORS && '🎨'}
                    {cat === Category.FRUITS && '🍎'}
                    {cat === Category.BODY && '🦶'}
                    {cat === Category.SCHOOL && '🏫'}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-1">{cat}</h3>
                <p className="text-sm text-gray-400">
                  {VOCABULARY.filter(v => v.category === cat).length} คำ
                </p>
              </button>
            ))}
          </div>
        ) : (
          /* Learning Screen */
          <div className="w-full flex flex-col items-center">
            {/* Back Button */}
            <button 
              onClick={() => setCurrentCategory(null)}
              className="self-start mb-6 flex items-center gap-2 text-sky-600 font-bold hover:text-sky-800"
            >
              <span>← กลับไปหน้าหลัก</span>
            </button>

            {/* Flashcard Area */}
            <div className="w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col border-b-[12px] border-sky-200 relative">
              
              {/* Image Container */}
              <div className="relative aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
                <img 
                  src={customImages[currentWord.id] || currentWord.imageUrl} 
                  alt={currentWord.word}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${isGeneratingImage ? 'opacity-30' : 'opacity-100'}`}
                />
                
                {isGeneratingImage && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-500 border-t-transparent"></div>
                      <p className="text-sky-600 font-bold animate-pulse">กำลังวาดรูปสวยๆ...</p>
                    </div>
                  </div>
                )}

                <button 
                  onClick={handleGenerateImage}
                  disabled={isGeneratingImage}
                  className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full shadow-md hover:bg-white transition-colors"
                  title="Generate AI Illustration"
                >
                  🎨
                </button>
              </div>

              {/* Text & Interaction */}
              <div className="p-8 flex flex-col items-center text-center">
                <div className="mb-2">
                  <span className="text-sm font-bold uppercase tracking-widest text-sky-400">{currentWord.category}</span>
                </div>
                <h2 className="text-6xl font-bold text-gray-800 mb-2">{currentWord.word}</h2>
                <h3 className="text-3xl text-sky-600 font-medium mb-8">{currentWord.translation}</h3>

                <div className="flex gap-4 w-full">
                  <button 
                    onClick={() => handleSpeak(currentWord.word)}
                    className="flex-1 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white text-2xl py-4 rounded-2xl shadow-lg border-b-4 border-sky-700 transition-all flex items-center justify-center gap-3"
                  >
                    <span>🔊</span> ฟังเสียงอ่าน
                  </button>
                </div>
              </div>

              {/* Word Count Indicator */}
              <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md text-white px-4 py-1 rounded-full text-sm font-bold">
                {selectedWordIndex + 1} / {filteredWords.length}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-8 mt-10 w-full max-w-lg">
              <button 
                onClick={handlePrev}
                className="w-16 h-16 bg-white rounded-full shadow-lg border-2 border-sky-100 flex items-center justify-center text-2xl hover:bg-sky-50 active:scale-90 transition-all"
              >
                ◀
              </button>
              
              <div className="flex-grow flex justify-center gap-2">
                {filteredWords.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === selectedWordIndex ? 'w-8 bg-sky-500' : 'w-2 bg-sky-200'}`}
                  />
                ))}
              </div>

              <button 
                onClick={handleNext}
                className="w-16 h-16 bg-sky-500 text-white rounded-full shadow-lg border-b-4 border-sky-700 flex items-center justify-center text-2xl hover:bg-sky-600 active:scale-90 transition-all"
              >
                ▶
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-12 mb-6 text-gray-400 text-sm">
        <p>© 2024 English Buddy - พื้นที่เรียนรู้แสนสุข</p>
      </footer>
    </div>
  );
};

export default App;
