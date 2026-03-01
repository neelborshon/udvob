
import React, { useState, useEffect } from 'react';
import { Header } from './components/Navigation';
import { SecurePlayer } from './components/SecurePlayer';
import { VideoList } from './components/VideoList';
import { AuthModal } from './components/AuthModal';
import { SettingsModal } from './components/SettingsModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { MOCK_VIDEOS, MOCK_NOTIFICATIONS, MOCK_USER } from './constants';
import { User, AppSettings, Video } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentVideo, setCurrentVideo] = useState<Video>(MOCK_VIDEOS[0]);
  const [settings, setSettings] = useState<AppSettings>({ 
    theme: 'dark', 
    language: 'en', 
    focusMode: false, 
    dataSaver: false, 
    devMode: false 
  });
  
  const [modals, setModals] = useState({ 
    auth: false, 
    settings: false, 
    notifications: false 
  });
  
  // Theme Engine Application
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'light') {
      root.classList.remove('dark');
      root.style.backgroundColor = '#ffffff';
    } else {
      root.classList.add('dark');
      root.style.backgroundColor = settings.theme === 'pitch_black' ? '#000000' : '#09090b';
    }
  }, [settings.theme]);

  const toggleModal = (modalName: keyof typeof modals, value?: boolean) => {
    setModals(prev => ({ ...prev, [modalName]: value !== undefined ? value : !prev[modalName] }));
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    toggleModal('auth', false);
  };

  const handleLogout = () => {
    setUser(null);
    toggleModal('settings', false);
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      settings.theme === 'pitch_black' ? 'bg-black text-white' : 
      settings.theme === 'light' ? 'bg-white text-zinc-900' : 
      'bg-zinc-950 text-white'
    }`}>
      
      {!settings.focusMode && (
        <Header 
          user={user} 
          onOpenAuth={() => toggleModal('auth', true)} 
          onOpenNotifications={() => toggleModal('notifications', true)}
          onOpenSettings={() => toggleModal('settings', true)}
        />
      )}

      <main className={`container mx-auto px-0 md:px-6 py-0 md:py-6 flex flex-col lg:flex-row gap-6 ${
        settings.focusMode ? 'h-screen p-0 max-w-none' : ''
      }`}>
        
        {/* Left Column: Player & Meta */}
        <div className={`flex-1 flex flex-col gap-4 ${settings.focusMode ? 'h-full justify-center' : ''}`}>
          <div className={`${settings.focusMode ? 'h-full w-full rounded-none' : 'aspect-video w-full rounded-xl overflow-hidden shadow-2xl bg-black transition-all'}`}>
             <SecurePlayer 
               video={currentVideo} 
               isDataSaver={settings.dataSaver} 
               isDev={settings.devMode} 
             />
          </div>
          
          {!settings.focusMode && (
             <div className="px-4 md:px-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
               <h1 className="text-xl md:text-2xl font-bold mb-2 leading-tight tracking-tight">
                 {currentVideo.title}
               </h1>
               <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-indigo-400">
                    {currentVideo.author.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{currentVideo.author}</h3>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Channel Partner</p>
                  </div>
               </div>
               <div className="mt-4 p-4 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 rounded-xl text-sm">
                  <div className="flex gap-2 font-bold text-zinc-500 mb-2">
                    <span>{currentVideo.views} views</span>
                    <span>•</span>
                    <span>{currentVideo.uploadDate}</span>
                  </div>
                  <p className="text-zinc-700 dark:text-zinc-400 leading-relaxed">
                    Welcome to this module of <strong>{currentVideo.title}</strong>. 
                    Explore the latest breakthroughs in AI and Quantum physics specifically designed for the next generation of engineers.
                  </p>
               </div>
             </div>
          )}
        </div>

        {/* Right Column: Sidebar */}
        {!settings.focusMode && (
          <aside className="w-full lg:w-[400px] flex-shrink-0 px-4 md:px-0 pb-10 lg:pb-0 space-y-6">
            <VideoList 
              videos={MOCK_VIDEOS} 
              currentVideoId={currentVideo.id} 
              onSelect={setCurrentVideo}
              language={settings.language}
            />
          </aside>
        )}
      </main>

      <AuthModal 
        isOpen={modals.auth} 
        onClose={() => toggleModal('auth', false)} 
        onLogin={handleLogin} 
      />
      
      <SettingsModal 
        isOpen={modals.settings} 
        onClose={() => toggleModal('settings', false)} 
        user={user || MOCK_USER} 
        settings={settings}
        onUpdateSettings={updateSettings}
        onLogout={handleLogout}
      />
      
      <NotificationDrawer 
        isOpen={modals.notifications} 
        onClose={() => toggleModal('notifications', false)} 
        notifications={MOCK_NOTIFICATIONS} 
      />

    </div>
  );
};

export default App;
