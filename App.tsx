import React, { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Library from './pages/Library';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigate={setCurrentPage} />;
      case Page.CHAT:
        return <Chat />;
      case Page.LIBRARY:
        return <Library />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-natural-50 font-sans text-natural-900">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
};

export default App;