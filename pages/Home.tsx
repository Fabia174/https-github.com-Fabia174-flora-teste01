import React from 'react';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center bg-gradient-to-br from-leaf-50 to-lilac-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-natural-800 mb-6">
            Encontre o Equilíbrio com os <span className="text-lilac-600">Florais de Bach</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            O FloralBot é seu assistente virtual inteligente para descobrir as essências florais ideais para o seu momento emocional. Converse, reflita e encontre sua harmonia.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => onNavigate(Page.CHAT)}
              className="px-8 py-4 bg-leaf-600 text-white rounded-full font-semibold shadow-lg hover:bg-leaf-700 hover:shadow-xl transition-all transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-leaf-500"
            >
              Começar Anamnese
            </button>
            <button
              onClick={() => onNavigate(Page.LIBRARY)}
              className="px-8 py-4 bg-white text-leaf-700 border-2 border-leaf-600 rounded-full font-semibold shadow-sm hover:bg-leaf-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-leaf-500"
            >
              Conhecer os Florais
            </button>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center text-natural-800 mb-12">Como Funciona?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-natural-50">
              <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="text-xl font-semibold text-natural-800 mb-2">Converse</h3>
              <p className="text-gray-600">Conte ao FloralBot como você está se sentindo. Ele fará perguntas gentis para entender suas emoções.</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-natural-50">
              <div className="w-12 h-12 bg-lilac-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧠</span>
              </div>
              <h3 className="text-xl font-semibold text-natural-800 mb-2">Análise Inteligente</h3>
              <p className="text-gray-600">Utilizando inteligência artificial avançada (Gemini), analisamos seus sintomas com base no sistema do Dr. Bach.</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-natural-50">
              <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌸</span>
              </div>
              <h3 className="text-xl font-semibold text-natural-800 mb-2">Recomendação</h3>
              <p className="text-gray-600">Receba uma sugestão personalizada de florais para ajudar a restaurar seu equilíbrio emocional.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;