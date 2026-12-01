import { useState } from 'react';
import { BlogPage } from './components/BlogPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { SimulationsPage } from './components/SimulationsPage';
import { PageRoute } from './types/chemistry';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');

  const handleJoinNetwork = () => {
    setCurrentPage('home');
    setTimeout(() => {
      const el = document.getElementById('ag-katilim');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col cosmos-backdrop text-star-primary font-body">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onJoinNetwork={handleJoinNetwork}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'simulations' && <SimulationsPage onNavigate={setCurrentPage} />}
        {currentPage === 'blog' && <BlogPage onNavigate={setCurrentPage} />}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
