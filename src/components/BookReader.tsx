import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  Sun,
  Moon,
  BookOpen,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BookReaderProps {
  bookId: number;
  onBack: () => void;
}

interface PageContent {
  text: string;
  words: Array<{ word: string; definition: string }>;
  audioTimestamp: number;
  imageUrl: string;
}

const bookData: Record<number, { title: string; pages: PageContent[] }> = {
  1: {
    title: "The Acorn's Journey",
    pages: [
      {
        text: "In a quiet grove beneath the ancient oaks, a tiny acorn tumbled from its branch and landed softly on a bed of golden leaves.",
        words: [
          { word: "grove", definition: "A small group of trees growing together" },
          { word: "ancient", definition: "Very old; having existed for a long time" },
          { word: "tumbled", definition: "To fall suddenly, often in a rolling or bouncing way" },
        ],
        audioTimestamp: 0,
        imageUrl: "https://images.unsplash.com/photo-1759779460108-b59c52ef4f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY29ybiUyMG9hayUyMHRyZWUlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY0NjkwODQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        text: "The acorn looked up at the towering trees and wondered if it could ever grow to be so magnificent and tall.",
        words: [
          { word: "towering", definition: "Very tall and impressive" },
          { word: "magnificent", definition: "Extremely beautiful or impressive" },
        ],
        audioTimestamp: 7,
        imageUrl: "https://images.unsplash.com/photo-1759356481998-5132ce10b39a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYWslMjB0cmVlJTIwbmF0dXJlJTIwc29mdCUyMGxpZ2h0fGVufDF8fHx8MTc2NDY5MDU5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        text: "A wise old squirrel paused nearby and said, 'Every mighty oak was once a nut who stood its ground.'",
        words: [
          { word: "wise", definition: "Having knowledge and good judgment" },
          { word: "mighty", definition: "Very strong and powerful" },
        ],
        audioTimestamp: 14,
        imageUrl: "https://images.unsplash.com/photo-1698297147078-55df9cced649?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcXVpcnJlbCUyMGZvcmVzdCUyMGN1dGV8ZW58MXx8fHwxNzY0NjkwODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        text: "With patience and time, the little acorn began to sprout, sending roots deep into the earth and reaching branches toward the sky.",
        words: [
          { word: "patience", definition: "The ability to wait calmly without getting upset" },
          { word: "sprout", definition: "To begin to grow; to produce new growth" },
        ],
        audioTimestamp: 21,
        imageUrl: "https://images.unsplash.com/photo-1759779460108-b59c52ef4f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY29ybiUyMG9hayUyMHRyZWUlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzY0NjkwODQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  2: {
    title: "Whispers in the Woods",
    pages: [
      {
        text: "As twilight painted the forest in shades of amber and gold, the woodland creatures gathered in their secret clearing.",
        words: [
          { word: "twilight", definition: "The time of day just after sunset when it's getting dark" },
          { word: "amber", definition: "A warm yellow-orange color" },
        ],
        audioTimestamp: 0,
        imageUrl: "https://images.unsplash.com/photo-1626577117723-85f9aaf0e580?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBhbmltYWxzJTIwd2F0ZXJjb2xvcnxlbnwxfHx8fDE3NjQ2OTA4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        text: "Tonight was special—the night of storytelling, when elders shared tales passed down through generations.",
        words: [
          { word: "elders", definition: "Older members of a group who are respected" },
          { word: "generations", definition: "Groups of people born around the same time" },
        ],
        audioTimestamp: 7,
        imageUrl: "https://images.unsplash.com/photo-1626577117723-85f9aaf0e580?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBhbmltYWxzJTIwd2F0ZXJjb2xvcnxlbnwxfHx8fDE3NjQ2OTA4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  3: {
    title: "Moonlight & Mushrooms",
    pages: [
      {
        text: "When the moon rose full and bright, Luna the rabbit discovered something magical growing beneath the old oak tree.",
        words: [
          { word: "discovered", definition: "Found something for the first time" },
          { word: "magical", definition: "Having special or mysterious powers" },
        ],
        audioTimestamp: 0,
        imageUrl: "https://images.unsplash.com/photo-1742155794973-c2e3760cc2cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNocm9vbSUyMG1vb25saWdodCUyMG5hdHVyZXxlbnwxfHx8fDE3NjQ2OTA4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  4: {
    title: "The Reading Tree",
    pages: [
      {
        text: "In the heart of the enchanted forest stood a tree unlike any other—its leaves were pages and its branches held stories.",
        words: [
          { word: "enchanted", definition: "Under a magic spell; magical" },
          { word: "unlike", definition: "Different from; not the same as" },
        ],
        audioTimestamp: 0,
        imageUrl: "https://images.unsplash.com/photo-1628559366599-495fe6857729?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmVlJTIwYnJhbmNoZXMlMjByZWFkaW5nfGVufDF8fHx8MTc2NDY5MDg0M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  5: {
    title: "Squirrel's Secret Library",
    pages: [
      {
        text: "Oliver the squirrel had a secret: inside his oak tree home was the most extraordinary collection of tiny books.",
        words: [
          { word: "extraordinary", definition: "Very unusual or remarkable; special" },
          { word: "collection", definition: "A group of similar items gathered together" },
        ],
        audioTimestamp: 0,
        imageUrl: "https://images.unsplash.com/photo-1698297147078-55df9cced649?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcXVpcnJlbCUyMGZvcmVzdCUyMGN1dGV8ZW58MXx8fHwxNzY0NjkwODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  6: {
    title: "Seasons of Wonder",
    pages: [
      {
        text: "Four friends—a fox, an owl, a deer, and a rabbit—celebrated each season with joy and curiosity.",
        words: [
          { word: "celebrated", definition: "Honored or enjoyed something special" },
          { word: "curiosity", definition: "A strong desire to know or learn something" },
        ],
        audioTimestamp: 0,
        imageUrl: "https://images.unsplash.com/photo-1612852098567-67e121dc9316?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3VyJTIwc2Vhc29ucyUyMG5hdHVyZXxlbnwxfHx8fDE3NjQ2OTA4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
};

export function BookReader({ bookId, onBack }: BookReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hoveredWord, setHoveredWord] = useState<{ word: string; definition: string; x: number; y: number } | null>(
    null
  );
  const [audioProgress, setAudioProgress] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [isMobile, setIsMobile] = useState(false);
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Check if we should show single page (when page width would be <= 400px)
  // Page width is 40vw, so 40vw <= 400px means vw <= 1000px
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1000);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const book = bookData[bookId] || bookData[1];
  const totalPages = book.pages.length;

  // Calculate which page pair we're viewing (0-1, 2-3, 4-5, etc.)
  const pagePairIndex = Math.floor(currentPage / 2);
  const leftPageIndex = pagePairIndex * 2;
  const rightPageIndex = Math.min(leftPageIndex + 1, totalPages - 1);
  const leftPageData = book.pages[leftPageIndex];
  const rightPageData = book.pages[rightPageIndex];

  // Split text into words for highlighting (only for the right/active page)
  const activePageData = rightPageData;
  const textWords = activePageData.text.split(/(\s+)/);
  const totalWords = textWords.filter(word => word.trim().length > 0).length;

  // Simulate audio playback with word highlighting
  useEffect(() => {
    if (isPlaying) {
      let progress = 0;
      let wordIndex = 0;
      const totalDuration = 7; // seconds
      const wordDuration = totalDuration / totalWords; // time per word in seconds
      
      audioIntervalRef.current = setInterval(() => {
        progress += 0.1; // Update every 100ms for smoother progress
        setAudioProgress(progress);

        // Calculate which word should be highlighted based on elapsed time
        const newWordIndex = Math.min(
          Math.floor(progress / wordDuration),
          totalWords - 1
        );
        
        if (newWordIndex !== wordIndex) {
          wordIndex = newWordIndex;
          setCurrentWordIndex(wordIndex);
        }

        if (progress >= totalDuration) {
          setIsPlaying(false);
          setAudioProgress(0);
          setCurrentWordIndex(-1);
        }
      }, 100); // Update every 100ms for smoother highlighting
    } else {
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    }

    return () => {
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    };
  }, [isPlaying, activePageData, totalWords]);

  const goToNextPage = () => {
    // Move to next page pair (increment by 2)
    const nextPage = Math.min(currentPage + 2, totalPages - 1);
    if (nextPage !== currentPage) {
      setCurrentPage(nextPage);
      setIsPlaying(false);
      setAudioProgress(0);
      setCurrentWordIndex(-1);
    }
  };

  const goToPrevPage = () => {
    // Move to previous page pair (decrement by 2)
    const prevPage = Math.max(currentPage - 2, 0);
    if (prevPage !== currentPage) {
      setCurrentPage(prevPage);
      setIsPlaying(false);
      setAudioProgress(0);
      setCurrentWordIndex(-1);
    }
  };

  const handleWordClick = (e: React.MouseEvent, wordData: { word: string; definition: string }) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredWord({
      ...wordData,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const renderTextWithDefinitions = (text: string, words: Array<{ word: string; definition: string }>, isActivePage: boolean = false) => {
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let wordCount = 0;

    words.forEach((wordData) => {
      const regex = new RegExp(`\\b${wordData.word}\\b`, "i");
      const match = text.slice(lastIndex).match(regex);

      if (match && match.index !== undefined) {
        const actualIndex = lastIndex + match.index;
        
        // Add text before the word with highlighting
        if (actualIndex > lastIndex) {
          const beforeText = text.slice(lastIndex, actualIndex);
          const beforeWords = beforeText.split(/(\s+)/);
          beforeWords.forEach((word, idx) => {
            if (word.trim().length > 0) {
              const isHighlighted = isActivePage && wordCount === currentWordIndex && isPlaying;
              parts.push(
                <span
                  key={`before-${lastIndex}-${idx}`}
                  className={`transition-all duration-300 ${
                    isHighlighted 
                      ? 'bg-[rgb(var(--color-amber))]/40 text-[rgb(var(--color-forest))] px-1 rounded scale-110 inline-block' 
                      : ''
                  }`}
                >
                  {word}
                </span>
              );
              wordCount++;
            } else {
              parts.push(word);
            }
          });
        }

        // Add the clickable word with highlighting
        const isHighlighted = isActivePage && wordCount === currentWordIndex && isPlaying;
        parts.push(
          <span
            key={actualIndex}
            onClick={(e) => handleWordClick(e, wordData)}
            className={`cursor-pointer font-bold underline decoration-dotted decoration-[rgb(var(--color-amber))] decoration-2 hover:bg-[rgb(var(--color-amber))]/20 transition-all duration-300 rounded px-1 ${
              isHighlighted 
                ? 'bg-[rgb(var(--color-amber))]/40 text-[rgb(var(--color-forest))] scale-110 inline-block' 
                : ''
            }`}
          >
            {match[0]}
          </span>
        );
        wordCount++;

        lastIndex = actualIndex + match[0].length;
      }
    });

    // Add remaining text with highlighting
    if (lastIndex < text.length) {
      const remainingText = text.slice(lastIndex);
      const remainingWords = remainingText.split(/(\s+)/);
      remainingWords.forEach((word, idx) => {
        if (word.trim().length > 0) {
          const isHighlighted = isActivePage && wordCount === currentWordIndex && isPlaying;
          parts.push(
            <span
              key={`remaining-${idx}`}
              className={`transition-all duration-300 ${
                isHighlighted 
                  ? 'bg-[rgb(var(--color-amber))]/40 text-[rgb(var(--color-forest))] px-1 rounded scale-110 inline-block' 
                  : ''
              }`}
            >
              {word}
            </span>
          );
          wordCount++;
        } else {
          parts.push(word);
        }
      });
    }

    return parts;
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDarkMode ? "dark-mode" : "bg-[rgb(var(--color-warm-beige))]"
      }`}
    >
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-lg bg-white/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[rgb(var(--color-forest))] dark:text-[rgb(var(--color-soft-sage))] hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Library</span>
          </button>

          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[rgb(var(--color-oak-green))]" />
            <h4 className="m-0 text-[rgb(var(--color-forest))] dark:text-white">{book.title}</h4>
          </div>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-[rgb(var(--color-forest))]" />
            )}
          </button>
        </div>
      </header>

      {/* Book Pages - Two Pages Side by Side */}
      <main 
        className="flex flex-col items-center justify-center px-4"
        style={{ 
          height: 'calc(100vh - 64px - 100px)', // Full height minus header and audio player
          minHeight: 'calc(100vh - 64px - 100px)'
        }}
      >
        <div className="flex items-center justify-center w-full max-w-full flex-1">
          {/* Previous Page Arrow - Hidden on mobile */}
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 0}
            className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full bg-white dark:bg-gray-700 shadow-lg hover:shadow-xl transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 items-center justify-center"
            style={{ marginRight: '24px' }}
          >
            <ChevronLeft className="w-6 h-6 text-[rgb(var(--color-forest))] dark:text-white" />
          </button>

          {/* Pages Container */}
          <div className="flex gap-4 justify-center w-full" style={{ maxWidth: '100%' }}>
            {/* Left Page - Hidden when page width <= 400px (viewport <= 1000px) */}
            <div 
              className="relative hidden md:block" 
              style={{ 
                width: '40vw', 
                maxWidth: '40vw',
                height: '80%',
                aspectRatio: '1 / 1.414'
              }}
            >
              <div
                className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-12 h-full transition-all duration-300 overflow-hidden ${
                  isDarkMode ? "shadow-gray-900" : "shadow-gray-400/50"
                }`}
              >
                {/* Page Number */}
                <div className="absolute text-sm text-gray-400" style={{ top: '24px', left: '24px' }}>
                  {leftPageIndex + 1} of {totalPages}
                </div>

                {/* Page Content */}
                <div className="space-y-6 h-full flex flex-col">
                  <div className="reading-text text-gray-800 dark:text-gray-100 leading-relaxed flex-1 overflow-y-auto">
                    {renderTextWithDefinitions(leftPageData.text, leftPageData.words, false)}
                  </div>

                  {/* Page Illustration */}
                  <div className="flex-shrink-0 w-full" style={{ maxHeight: '40%' }}>
                    <ImageWithFallback
                      src={leftPageData.imageUrl}
                      alt={`Illustration for page ${leftPageIndex + 1}`}
                      className="w-full h-full object-cover rounded-2xl shadow-lg"
                    />
                  </div>
                </div>

                {/* Decorative corner curls */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[rgb(var(--color-oak-green))]/30 rounded-tr-3xl" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[rgb(var(--color-oak-green))]/30 rounded-bl-3xl" />
              </div>
            </div>

            {/* Right Page - Always visible, full width on mobile */}
            <div 
              className="relative" 
              style={{ 
                width: isMobile ? '100%' : '40vw',
                maxWidth: isMobile ? '100%' : '40vw',
                height: '80%',
                aspectRatio: isMobile ? 'auto' : '1 / 1.414'
              }}
            >
              <div
                className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-12 h-full transition-all duration-300 overflow-hidden ${
                  isDarkMode ? "shadow-gray-900" : "shadow-gray-400/50"
                }`}
              >
                {/* Page Number */}
                <div className="absolute text-sm text-gray-400" style={{ top: '24px', right: '24px' }}>
                  {rightPageIndex + 1} of {totalPages}
                </div>

                {/* Page Content */}
                <div className="space-y-6 h-full flex flex-col">
                  <div className="reading-text text-gray-800 dark:text-gray-100 leading-relaxed flex-1 overflow-y-auto">
                    {renderTextWithDefinitions(rightPageData.text, rightPageData.words, true)}
                  </div>

                  {/* Page Illustration */}
                  <div className="flex-shrink-0 w-full" style={{ maxHeight: '40%' }}>
                    <ImageWithFallback
                      src={rightPageData.imageUrl}
                      alt={`Illustration for page ${rightPageIndex + 1}`}
                      className="w-full h-full object-cover rounded-2xl shadow-lg"
                    />
                  </div>
                </div>

                {/* Decorative corner curls */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[rgb(var(--color-oak-green))]/30 rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[rgb(var(--color-oak-green))]/30 rounded-br-3xl" />
              </div>
            </div>
          </div>

          {/* Next Page Arrow - Hidden on mobile */}
          <button
            onClick={goToNextPage}
            disabled={rightPageIndex >= totalPages - 1}
            className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full bg-white dark:bg-gray-700 shadow-lg hover:shadow-xl transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 items-center justify-center"
            style={{ marginLeft: '24px' }}
          >
            <ChevronRight className="w-6 h-6 text-[rgb(var(--color-forest))] dark:text-white" />
          </button>
        </div>
      </main>

      {/* Audio Player */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 shadow-2xl">
        <div className="max-w-4xl mx-auto px-8 py-6">
          {/* Audio Controls */}
          <div className="flex items-center gap-6">
            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-[rgb(var(--color-oak-green))] to-[rgb(var(--color-forest))] flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white ml-0.5" />
              )}
            </button>

            {/* Progress Bar */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Volume2 className="w-5 h-5 text-[rgb(var(--color-forest))] dark:text-white" />
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[rgb(var(--color-oak-green))] to-[rgb(var(--color-forest))] transition-all duration-300"
                    style={{ width: `${(audioProgress / 7) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{audioProgress}s</span>
                <span>7s</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Word Definition Tooltip */}
      {hoveredWord && (
        <>
          {/* Backdrop to close tooltip */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setHoveredWord(null)}
          />
          
          {/* Tooltip */}
          <div
            className="fixed z-40 animate-in fade-in slide-in-from-top-2 duration-200"
            style={{
              left: `${hoveredWord.x}px`,
              top: `${hoveredWord.y - 10}px`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div className="bg-gradient-to-br from-[rgb(var(--color-amber))] to-[rgb(var(--color-acorn))] text-white px-6 py-4 rounded-2xl shadow-2xl max-w-xs">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                  {hoveredWord.word}
                </span>
              </div>
              <p className="m-0 text-sm">{hoveredWord.definition}</p>
              
              {/* Arrow pointing down */}
              <div
                className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 bg-[rgb(var(--color-acorn))] rotate-45"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
