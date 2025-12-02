import { BookOpen, Leaf, Sparkles, User } from "lucide-react";

interface Book {
  id: number;
  title: string;
  coverColor: string;
  description: string;
}

interface LandingPageProps {
  onBookClick: (bookId: number) => void;
}

export function LandingPage({ onBookClick }: LandingPageProps) {
  const books: Book[] = [
    {
      id: 1,
      title: "The Acorn's Journey",
      coverColor: "from-emerald-400 to-teal-600",
      description: "A tiny acorn dreams of becoming a mighty oak",
    },
    {
      id: 2,
      title: "Whispers in the Woods",
      coverColor: "from-amber-400 to-orange-600",
      description: "Animals gather to share ancient forest tales",
    },
    {
      id: 3,
      title: "Moonlight & Mushrooms",
      coverColor: "from-purple-400 to-indigo-600",
      description: "A magical night adventure beneath the stars",
    },
    {
      id: 4,
      title: "The Reading Tree",
      coverColor: "from-rose-400 to-pink-600",
      description: "Where stories grow on branches like leaves",
    },
    {
      id: 5,
      title: "Squirrel's Secret Library",
      coverColor: "from-sky-400 to-blue-600",
      description: "Hidden treasures in a hollowed oak trunk",
    },
    {
      id: 6,
      title: "Seasons of Wonder",
      coverColor: "from-yellow-400 to-amber-600",
      description: "Four friends celebrate nature's changes",
    },
  ];

  return (
    <div className="min-h-screen oak-pattern">
      {/* Decorative Oak Leaves */}
      <div className="fixed top-8 left-8 opacity-20 pointer-events-none">
        <Leaf className="w-24 h-24 text-[rgb(var(--color-oak-green))] transform -rotate-12" />
      </div>
      <div className="fixed bottom-12 right-12 opacity-20 pointer-events-none">
        <Leaf className="w-32 h-32 text-[rgb(var(--color-soft-sage))] transform rotate-45" />
      </div>

      {/* Header */}
      <header className="relative z-10 py-6 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[rgb(var(--color-oak-green))] to-[rgb(var(--color-forest))] flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-[rgb(var(--color-forest))] m-0">Learning Oaks</h4>
              <p className="text-sm text-gray-600 m-0">Library</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12 bg-white/60 backdrop-blur-sm rounded-[2rem] p-12 shadow-xl border border-white/50">
          {/* Portrait */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[rgb(var(--color-oak-green))]/30 to-[rgb(var(--color-amber))]/30 rounded-full blur-2xl" />
              <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-[rgb(var(--color-oak-green))] to-[rgb(var(--color-forest))] border-8 border-white shadow-2xl flex items-center justify-center">
                <User className="w-32 h-32 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-[rgb(var(--color-amber))] to-[rgb(var(--color-acorn))] rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[rgb(var(--color-oak-green))]/10 px-4 py-2 rounded-full mb-4">
              <Leaf className="w-4 h-4 text-[rgb(var(--color-forest))]" />
              <span className="text-sm text-[rgb(var(--color-forest))]">Children's Author & Storyteller</span>
            </div>
            <h1 className="text-[rgb(var(--color-forest))] mb-6 mt-0">Jamie Oaks</h1>
            <p className="text-gray-700 mb-4">
              Welcome to Learning Oaks Library, where stories grow like mighty trees and imagination takes root. 
              I'm Jamie Oaks, and for over fifteen years, I've been crafting tales that help young readers discover 
              the magic in nature, friendship, and learning.
            </p>
            <p className="text-gray-700 mb-8">
              Each story in my collection is designed to spark curiosity, encourage empathy, and nurture a lifelong 
              love of reading. Come explore the forest of stories with me!
            </p>
            <button
              onClick={() => {
                document.getElementById('books-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative px-8 py-4 bg-gradient-to-r from-[rgb(var(--color-oak-green))] to-[rgb(var(--color-forest))] text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Explore Books
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[rgb(var(--color-forest))] to-[rgb(var(--color-oak-green))] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Books Grid Section */}
      <section id="books-section" className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-[rgb(var(--color-forest))] mb-4">Our Story Collection</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Step into each book for an immersive reading experience with audio narration, 
            interactive word definitions, and beautiful illustrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book, index) => (
            <button
              key={book.id}
              onClick={() => onBookClick(book.id)}
              className="group text-left"
            >
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Book Cover */}
                <div className={`relative h-80 rounded-2xl bg-gradient-to-br ${book.coverColor} mb-6 overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/5" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                      <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-80" />
                      <h3 className="text-white m-0 drop-shadow-lg">{book.title}</h3>
                    </div>
                  </div>
                  {/* Decorative corner */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-white/40 rounded-tr-xl" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-white/40 rounded-bl-xl" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                    <span className="text-white px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/40">
                      Start Reading →
                    </span>
                  </div>
                </div>

                {/* Book Info */}
                <div>
                  <h4 className="text-[rgb(var(--color-forest))] mb-2 group-hover:text-[rgb(var(--color-oak-green))] transition-colors">
                    {book.title}
                  </h4>
                  <p className="text-gray-600 text-sm m-0">{book.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-8 py-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Leaf className="w-5 h-5 text-[rgb(var(--color-oak-green))]" />
          <p className="text-gray-600 m-0">© 2025 Learning Oaks Library. Growing stories, nurturing minds.</p>
          <Leaf className="w-5 h-5 text-[rgb(var(--color-oak-green))] transform scale-x-[-1]" />
        </div>
      </footer>
    </div>
  );
}
