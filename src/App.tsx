import React from 'react';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { AppHeader } from './components/layout/AppHeader';
import MapaPage from './pages/MAPA/MapaPage';
import { APP_MAIN_SURFACE_CLASS } from './constants/pageLayout';

function AppContent() {
  return (
    <div className={`flex min-h-screen flex-col ${APP_MAIN_SURFACE_CLASS}`}>
      <AppHeader />
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6">
        <MapaPage />
      </main>
    </div>
  );
}

const App: React.FC = () => (
  <DarkModeProvider>
    <AppContent />
  </DarkModeProvider>
);

export default App;
