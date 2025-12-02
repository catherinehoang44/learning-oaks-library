import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { BookReader } from "./components/BookReader";

export default function App() {
  const [currentView, setCurrentView] = useState<"landing" | "reader">("landing");
  const [selectedBookId, setSelectedBookId] = useState<number>(1);

  const handleBookClick = (bookId: number) => {
    setSelectedBookId(bookId);
    setCurrentView("reader");
  };

  const handleBackToLibrary = () => {
    setCurrentView("landing");
  };

  return (
    <>
      {currentView === "landing" ? (
        <LandingPage onBookClick={handleBookClick} />
      ) : (
        <BookReader bookId={selectedBookId} onBack={handleBackToLibrary} />
      )}
    </>
  );
}
