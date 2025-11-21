import React from 'react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate(Page.HOME)}>
            {/* Simple Flower Icon SVG */}
            <svg className="h-8 w-8 text-lilac-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <span className="font-serif text-xl font-bold text-natural-800">FloralBot</span>
          </div>
          <nav className="flex space-x-4 sm:space-x-8">
            <button
              onClick={() => onNavigate(Page.HOME)}
              className={`text-sm font-medium transition-colors duration-200 ${
                currentPage === Page.HOME ? 'text-lilac-700 border-b-2 border-lilac-500' : 'text-gray-500 hover:text-lilac-600'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => onNavigate(Page.CHAT)}
              className={`text-sm font-medium transition-colors duration-200 ${
                currentPage === Page.CHAT ? 'text-lilac-700 border-b-2 border-lilac-500' : 'text-gray-500 hover:text-lilac-600'
              }`}
            >
              Chatbot
            </button>
            <button
              onClick={() => onNavigate(Page.LIBRARY)}
              className={`text-sm font-medium transition-colors duration-200 ${
                currentPage === Page.LIBRARY ? 'text-lilac-700 border-b-2 border-lilac-500' : 'text-gray-500 hover:text-lilac-600'
              }`}
            >
              Biblioteca
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;