
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Home, 
  Search, 
  Sparkles, 
  ChevronLeft, 
  Star, 
  Play, 
  X, 
  Send, 
  Loader2, 
  Languages,
  Copy,
  Info,
  ExternalLink,
  RefreshCw,
  Clock,
  ShieldCheck,
  Server,
  Cloud,
  Database,
  Cpu,
  Code,
  Smartphone,
  Zap,
  CheckCircle2,
  Lock,
  History,
  Palette,
  Download,
  Share2,
  BookOpen,
  Layout,
  Type as FontIcon,
  Flame,
  Layers,
  Sword,
  Ghost,
  Skull,
  Eye,
  AlertTriangle,
  Sun,
  Moon,
  Scale,
  ShieldAlert,
  UserCheck,
  FileText
} from 'lucide-react';
import { Manga, Chapter, ViewState, MangaUpdate, SyncLog, MangaStory, MangaStyle } from './types';
import { MOCK_MANGAS } from './constants';
import { translateJpToLatam, syncCatalogUpdates, generateMangaStoryContent } from './services/geminiService';

const LogoAnime = () => (
  <div className="relative flex items-center justify-center w-10 h-10 bg-red-600 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.4)] overflow-hidden">
    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
    <span className="text-white font-bold text-xl relative z-10" style={{ fontFamily: 'serif' }}>語</span>
  </div>
);

export default function App() {
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedManga, setSelectedManga] = useState<Manga | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Stories States
  const [stories, setStories] = useState<MangaStory[]>([]);
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<MangaStyle>('aventura');

  // Firestore Sync States
  const [firestoreUpdates, setFirestoreUpdates] = useState<MangaUpdate[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // AI & Translation States
  const [jpInput, setJpInput] = useState('');
  const [latamOutput, setLatamOutput] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const fetchFirestoreData = useCallback(async () => {
    setIsSyncing(true);
    const updates = await syncCatalogUpdates();
    setFirestoreUpdates(updates);
    setIsSyncing(false);
    setTimeout(() => setIsAppLoading(false), 1200);
  }, []);

  useEffect(() => {
    fetchFirestoreData();
  }, [fetchFirestoreData]);

  const handleGenerateStory = async () => {
    setIsGeneratingStory(true);
    const newStory = await generateMangaStoryContent(selectedStyle);
    if (newStory) {
      setStories(prev => [newStory, ...prev]);
    }
    setIsGeneratingStory(false);
  };

  const handleTranslate = async () => {
    if (!jpInput.trim()) return;
    setIsTranslating(true);
    const result = await translateJpToLatam(jpInput);
    setLatamOutput(result || "Error");
    setIsTranslating(false);
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  if (isAppLoading) {
    return (
      <div className={`flex flex-col items-center justify-center h-screen transition-colors duration-500 ${isDarkMode ? 'bg-[#0a0a0c] text-white' : 'bg-zinc-50 text-zinc-900'} p-10 text-center`}>
        <LogoAnime />
        <Loader2 className="animate-spin text-red-600 mt-6 mb-4" size={32} />
        <p className={`text-[10px] font-black uppercase tracking-[0.3em] ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>MangaWord Engine</p>
      </div>
    );
  }

  const themeClasses = isDarkMode 
    ? "bg-[#0a0a0c] text-zinc-100 border-zinc-800/50" 
    : "bg-white text-zinc-900 border-zinc-200";

  return (
    <div className={`flex flex-col h-screen max-w-4xl mx-auto transition-colors duration-500 ${themeClasses} relative overflow-hidden md:shadow-2xl md:border-x`}>
      {/* Header */}
      {currentView !== 'reader' && (
        <header className={`px-5 py-4 flex items-center justify-between sticky top-0 ${isDarkMode ? 'bg-[#0a0a0c]/90' : 'bg-white/90'} backdrop-blur-xl z-40 border-b ${isDarkMode ? 'border-zinc-800/50' : 'border-zinc-200/50'}`}>
          <div className="flex items-center gap-3">
            <LogoAnime />
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none">MangaWord</h1>
              <span className={`text-[8px] font-black uppercase tracking-widest ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Manga Reader App</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className={`p-2 rounded-xl transition-all ${isDarkMode ? 'hover:bg-zinc-800 text-yellow-500' : 'hover:bg-zinc-100 text-zinc-400'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setCurrentView('search')} className={`p-2 rounded-xl transition-all ${isDarkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-100 text-zinc-500'}`}>
              <Search size={20} />
            </button>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto hide-scrollbar">
        {currentView === 'home' && (
          <div className="p-5 space-y-8 pb-24 animate-in fade-in duration-500 max-w-2xl mx-auto">
             <section>
              <h2 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2 ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                <span className="w-1.5 h-3 bg-red-600 rounded-full"></span>
                Novedades
              </h2>
              <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                {firestoreUpdates.map((update, idx) => (
                  <div key={idx} className="min-w-[150px] space-y-2 active:scale-95 transition-transform cursor-pointer">
                    <div className={`aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border ${isDarkMode ? 'border-zinc-800/50' : 'border-zinc-200'} relative`}>
                      <img src={update.portada_url} className="w-full h-full object-cover" alt="M" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <h3 className="text-[11px] font-black truncate leading-tight px-1">{update.titulo}</h3>
                  </div>
                ))}
              </div>
            </section>
            
            <section className="pb-4">
              <h2 className="text-xl font-black mb-6 tracking-tighter">Biblioteca Digital</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {MOCK_MANGAS.map(manga => (
                  <div key={manga.id} className="space-y-3 group cursor-pointer" onClick={() => {setSelectedManga(manga); setCurrentView('details');}}>
                    <div className={`aspect-[2/3] rounded-2xl overflow-hidden shadow-lg border transition-all group-active:scale-95 group-hover:shadow-red-900/10 ${isDarkMode ? 'border-zinc-800/50' : 'border-zinc-200'}`}>
                      <img src={manga.cover} className="w-full h-full object-cover" alt="C" />
                    </div>
                    <div className="px-1">
                      <h3 className="text-sm font-black truncate leading-none mb-1">{manga.title}</h3>
                      <p className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>{manga.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {currentView === 'stories' && (
          <div className="flex flex-col h-full animate-in fade-in duration-500 pb-24 max-w-2xl mx-auto">
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-600 rounded-2xl shadow-xl shadow-red-900/20">
                  <Flame size={24} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight">Historias Originales</h2>
                  <p className={`text-[10px] font-bold uppercase tracking-widest mt-0.5 ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Contenido Exclusivo</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <StyleButton 
                  active={selectedStyle === 'aventura'} 
                  onClick={() => setSelectedStyle('aventura')} 
                  icon={<Sword size={18}/>} 
                  label="Aventura"
                  color="bg-blue-600"
                  isDarkMode={isDarkMode}
                />
                <StyleButton 
                  active={selectedStyle === 'oscuro'} 
                  onClick={() => setSelectedStyle('oscuro')} 
                  icon={<Ghost size={18}/>} 
                  label="Oscuro"
                  color="bg-purple-600"
                  isDarkMode={isDarkMode}
                />
                <StyleButton 
                  active={selectedStyle === 'apocaliptico'} 
                  onClick={() => setSelectedStyle('apocaliptico')} 
                  icon={<Skull size={18}/>} 
                  label="Apocalíptico"
                  color="bg-zinc-700"
                  isDarkMode={isDarkMode}
                />
              </div>

              <button 
                onClick={handleGenerateStory}
                disabled={isGeneratingStory}
                className={`w-full py-5 bg-red-600 text-white font-black rounded-2xl shadow-[0_15px_40px_rgba(220,38,38,0.4)] flex items-center justify-center gap-3 uppercase tracking-widest text-[11px] transition-all active:scale-95 disabled:bg-zinc-800 border-b-4 ${isDarkMode ? 'border-red-900' : 'border-red-800'}`}
              >
                {isGeneratingStory ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
                {isGeneratingStory ? "Generando..." : "Crear Nueva Historia"}
              </button>
            </div>

            <div className="space-y-16 px-6 pb-12">
              {stories.length === 0 && !isGeneratingStory && (
                <div className="py-24 text-center opacity-20 flex flex-col items-center gap-4">
                  <div className={`w-20 h-20 rounded-full border-2 border-dashed flex items-center justify-center ${isDarkMode ? 'border-zinc-700' : 'border-zinc-300'}`}>
                    <BookOpen size={32} />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] max-w-[200px]">Explora estilos y crea historias únicas</p>
                </div>
              )}

              {stories.map((story) => (
                <article key={story.id} className="relative space-y-6 animate-in slide-in-from-bottom-8 duration-700">
                  <div className={`relative aspect-[9/16] w-full rounded-[2.5rem] overflow-hidden border-4 shadow-2xl bg-zinc-900 group ${isDarkMode ? 'border-black' : 'border-zinc-200'}`}>
                    <img src={story.imagen_url} className="w-full h-full object-cover grayscale brightness-110 contrast-125" alt="Manga Art" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')] opacity-10 pointer-events-none" />

                    <div className="absolute top-8 left-8 bg-black text-white px-5 py-2 rounded-lg border-2 border-white shadow-2xl flex items-center gap-2 transform -rotate-2">
                      <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{story.estilo}</span>
                    </div>

                    <div className="absolute top-8 right-8 bg-white text-black w-12 h-12 rounded-full border-4 border-black flex items-center justify-center shadow-xl transform rotate-3">
                      <span className="text-[11px] font-black uppercase">{story.clasificacion_edad === 'todo_publico' ? 'ALL' : story.clasificacion_edad}</span>
                    </div>

                    <div className="absolute bottom-12 left-8 right-8">
                      <div className="bg-white border-4 border-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transform -rotate-1 relative">
                        <div className="absolute -top-3 left-4 bg-black text-white px-2 py-0.5 text-[8px] font-black uppercase">NARRACIÓN</div>
                        <p className="text-black font-black uppercase text-sm leading-[1.3] tracking-tighter italic">
                          {story.texto_narrativo}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {currentView === 'ai-assistant' && (
          <div className="p-8 space-y-12 pb-24 animate-in slide-in-from-right-4 duration-500 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-red-600 rounded-3xl shadow-xl shadow-red-900/20">
                <Info size={28} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight">MangaWord</h2>
                <p className={`text-[10px] font-black uppercase tracking-widest mt-0.5 ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>Tu lector de manga definitivo</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className={`p-8 rounded-[2rem] border ${isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-zinc-50 border-zinc-200'} space-y-4`}>
                <h3 className="font-black uppercase text-xs tracking-widest">Características</h3>
                <ul className={`space-y-3 text-sm ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-red-500"/> Lectura inmersiva optimizada</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-red-500"/> Generación de historias por IA</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-red-500"/> Traducción y localización inteligente</li>
                  <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-red-500"/> Catálogo actualizado</li>
                </ul>
              </div>
              <p className={`text-xs px-4 ${isDarkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                MangaWord es una plataforma diseñada para entusiastas del manga, ofreciendo herramientas innovadoras para descubrir y disfrutar del arte secuencial japonés de una manera totalmente nueva.
              </p>
            </div>
          </div>
        )}

        {currentView === 'translator' && (
          <div className="p-6 flex flex-col h-full animate-in slide-in-from-bottom-4 duration-300 pb-24 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-red-600 rounded-2xl shadow-xl shadow-red-900/20">
                <Languages size={24} className="text-white" />
              </div>
              <h2 className="text-xl font-black tracking-tight">Localización Latino</h2>
            </div>
            <div className="space-y-6">
              <textarea 
                className={`w-full border rounded-2xl p-6 text-sm min-h-[180px] outline-none transition-all font-medium ${isDarkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-300 focus:border-red-500' : 'bg-white border-zinc-200 text-zinc-700 focus:border-red-600'}`}
                placeholder="Ingresa texto original para localizar culturalmente..."
                value={jpInput}
                onChange={(e) => setJpInput(e.target.value)}
              />
              <button 
                onClick={handleTranslate} 
                disabled={isTranslating || !jpInput.trim()}
                className="w-full py-4 bg-red-600 text-white font-black rounded-2xl shadow-lg active:scale-[0.98] transition-all disabled:bg-zinc-800 uppercase tracking-widest text-[11px]"
              >
                {isTranslating ? "Procesando..." : "Traducir a Latino Neutro"}
              </button>
              {latamOutput && (
                <div className={`p-6 border rounded-2xl text-xs italic leading-relaxed animate-in zoom-in-95 ${isDarkMode ? 'bg-zinc-900 border-red-900/20 text-zinc-400' : 'bg-zinc-50 border-red-100 text-zinc-600'}`}>
                  "{latamOutput}"
                </div>
              )}
            </div>
          </div>
        )}

        {currentView === 'details' && selectedManga && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-2xl mx-auto">
            <div className="relative h-[450px]">
              <img src={selectedManga.cover} className="w-full h-full object-cover opacity-20 blur-3xl scale-125" alt="B" />
              <div className={`absolute inset-0 bg-gradient-to-t via-transparent ${isDarkMode ? 'from-[#0a0a0c]' : 'from-white'}`} />
              <button onClick={() => setCurrentView('home')} className={`absolute top-8 left-8 p-3 backdrop-blur-xl rounded-full border shadow-2xl active:scale-90 transition-transform z-10 ${isDarkMode ? 'bg-black/60 border-white/10 text-white' : 'bg-white/60 border-zinc-200 text-zinc-900'}`}>
                <ChevronLeft size={24} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center text-center">
                <div className={`w-44 h-64 rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-4 mb-6 transform -rotate-1 ${isDarkMode ? 'border-white/10' : 'border-white'}`}>
                  <img src={selectedManga.cover} className="w-full h-full object-cover" alt="C" />
                </div>
                <h2 className="text-3xl font-black leading-tight tracking-tighter mb-1">{selectedManga.title}</h2>
                <p className="text-red-500 text-xs font-black uppercase tracking-[0.3em]">{selectedManga.author}</p>
              </div>
            </div>
            <div className="p-8 space-y-10 pb-24">
              <section className="space-y-4">
                <h3 className={`text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 ${isDarkMode ? 'text-zinc-600' : 'text-zinc-400'}`}>
                  <Info size={14} /> Resumen de la Obra
                </h3>
                <p className={`leading-relaxed text-[15px] font-medium ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{selectedManga.description}</p>
              </section>
            </div>
          </div>
        )}

        {currentView === 'search' && (
          <div className="p-6 space-y-8 animate-in slide-in-from-top-4 duration-300 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className={`absolute left-5 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-zinc-600' : 'text-zinc-400'}`} size={18} />
                <input 
                  type="text" 
                  placeholder="Buscar títulos en la biblioteca..."
                  className={`w-full border rounded-2xl py-5 pl-14 pr-6 text-sm focus:border-red-500 focus:outline-none transition-all font-medium ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-50 border-zinc-200 text-zinc-900'}`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>
              <button onClick={() => setCurrentView('home')} className={`text-xs font-black uppercase tracking-widest transition-colors ${isDarkMode ? 'text-zinc-500 hover:text-white' : 'text-zinc-400 hover:text-zinc-900'}`}>Cerrar</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {MOCK_MANGAS.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase())).map(m => (
                <div key={m.id} className="space-y-2 cursor-pointer" onClick={() => {setSelectedManga(m); setCurrentView('details');}}>
                  <img src={m.cover} className={`aspect-[2/3] rounded-xl object-cover border shadow-md ${isDarkMode ? 'border-zinc-800' : 'border-zinc-200'}`} />
                  <p className="text-xs font-bold truncate">{m.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Navigation */}
      <nav className={`fixed bottom-0 left-0 right-0 max-w-4xl mx-auto backdrop-blur-2xl border-t px-8 safe-bottom z-50 h-20 flex justify-between items-center shadow-[0_-15px_50px_rgba(0,0,0,0.4)] ${isDarkMode ? 'bg-[#0a0a0c]/95 border-zinc-800/50' : 'bg-white/95 border-zinc-200/50'}`}>
        <NavIcon active={currentView === 'home'} onClick={() => setCurrentView('home')} icon={<Home size={22} />} label="Inicio" isDarkMode={isDarkMode} />
        <NavIcon active={currentView === 'stories'} onClick={() => setCurrentView('stories')} icon={<Layout size={22} />} label="Historias" isDarkMode={isDarkMode} />
        <NavIcon active={currentView === 'ai-assistant'} onClick={() => setCurrentView('ai-assistant')} icon={<Info size={22} />} label="Info" isDarkMode={isDarkMode} />
        <NavIcon active={currentView === 'translator'} onClick={() => setCurrentView('translator')} icon={<Languages size={22} />} label="Trad" isDarkMode={isDarkMode} />
      </nav>
    </div>
  );
}

function StyleButton({ active, onClick, icon, label, color, isDarkMode }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, color: string, isDarkMode: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300 ${active ? `${color} border-white shadow-[0_10px_25px_rgba(0,0,0,0.4)] scale-105` : `${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'} grayscale opacity-60`}`}
    >
      <div className={`p-2.5 rounded-xl ${active ? 'bg-white/20' : (isDarkMode ? 'bg-zinc-800' : 'bg-zinc-100')}`}>
        {icon}
      </div>
      <span className={`text-[9px] font-black uppercase tracking-tighter leading-none ${active ? 'text-white' : (isDarkMode ? 'text-zinc-500' : 'text-zinc-400')}`}>{label}</span>
    </button>
  );
}

function NavIcon({ active, onClick, icon, label, isDarkMode }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, isDarkMode: boolean }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${active ? 'text-red-500 -translate-y-1' : (isDarkMode ? 'text-zinc-600 hover:text-zinc-400' : (isDarkMode ? 'text-zinc-400' : 'text-zinc-400 hover:text-zinc-900'))}`}>
      <div className={`${active ? (isDarkMode ? 'bg-red-600/10' : 'bg-red-50') + ' p-2.5 rounded-2xl border border-red-600/20' : 'p-2'}`}>
        {React.cloneElement(icon as React.ReactElement, { strokeWidth: active ? 3 : 2 })}
      </div>
      <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${active ? 'opacity-100' : 'opacity-40'}`}>{label}</span>
    </button>
  );
}
