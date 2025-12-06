import { useState, useEffect } from 'react';
import HeaderMenu from './components/layout/HeaderMenu';
import VolumeMenu from './components/layout/VolumeMenu';
import OrbitView from './views/OrbitView';
import CodexView from './views/CodexView';
import MatrixView from './views/MatrixView';
import BlogView from './views/BlogView';
import ReaderView from './views/ReaderView';
import DefinitionModal from './components/features/DefinitionModal';
import GestureDetailView from './components/features/GestureDetailView';
import AIChat from './components/features/AIChat';
import { content } from './data/content';

const App = () => {
  const [view, setView] = useState('orbit');
  const [activeVol, setActiveVol] = useState(0);
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [selectedGesture, setSelectedGesture] = useState(null);
  const [lang, setLang] = useState('fr');
  const [aiContext, setAiContext] = useState("");
  const [aiTitle, setAiTitle] = useState("");

  const toggleLang = () => setLang(prev => prev === 'fr' ? 'en' : 'fr');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
    setAiContext("");
    setAiTitle("");
  }, [view, activeVol]);

  return (
    <div className="flex-1 flex flex-col min-h-screen font-sans bg-paper text-ink selection:bg-accent/20">
      <HeaderMenu activeView={view} setView={setView} lang={lang} toggleLang={toggleLang} />

      {(view === 'reader' || view === 'matrix' || view === 'blog') && (
        <VolumeMenu activeVol={activeVol} setView={setView} setActiveVol={setActiveVol} lang={lang} view={view} />
      )}

      <div className={`flex-1 relative z-0`}>
        {view === 'orbit' && <OrbitView setView={setView} setActiveVol={setActiveVol} lang={lang} />}
        {view === 'codex' && <CodexView lang={lang} />}
        {view === 'matrix' && <MatrixView lang={lang} onSelectGesture={setSelectedGesture} />}
        {view === 'blog' && <BlogView lang={lang} />}
        {view === 'reader' && <ReaderView volId={activeVol} lang={lang} onDefinitionRequest={setSelectedConcept} setAiContext={setAiContext} setAiTitle={setAiTitle} />}
      </div>

      <footer className="fixed bottom-0 w-full px-8 py-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-subtle bg-surface/90 backdrop-blur border-t border-border z-40 pointer-events-none">
        <div className="font-mono flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div><span className="font-bold">{content[lang].status}</span></div>
        <div className="font-mono opacity-80">Φψ V4.1</div>
      </footer>

      {selectedConcept && <DefinitionModal concept={selectedConcept} lang={lang} onClose={() => setSelectedConcept(null)} />}
      {selectedGesture && <GestureDetailView gesture={selectedGesture} lang={lang} onClose={() => setSelectedGesture(null)} />}

      <AIChat lang={lang} context={aiContext} contextTitle={aiTitle} />
    </div>
  );
};

export default App;
