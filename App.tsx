import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import MemberDashboard from './components/MemberDashboard';
import CreateConcurso from './components/CreateConcurso';
import ManageConcurso from './components/ManageConcurso';
import ConcursoDetails from './components/ConcursoDetails';
import Conferencia from './components/Conferencia';
import WelcomeScreen from './components/WelcomeScreen';
import AdminControlPanel from './components/AdminControlPanel';
import StatisticsDashboard from './components/StatisticsDashboard';

type UserRole = 'admin' | 'member' | null;
type View = 
  | 'welcome'
  | 'login'
  | 'admin_dashboard'
  | 'member_dashboard'
  | 'create_concurso'
  | 'manage_concurso'
  | 'concurso_details'
  | 'conferencia'
  | 'admin_control_panel'
  | 'statistics_dashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useLocalStorage<UserRole>('currentUser', null);
  const [view, setView] = useState<View>('welcome');
  const [selectedConcursoId, setSelectedConcursoId] = useState<string | null>(null);

  const [hasSeenWelcome, setHasSeenWelcome] = useLocalStorage('hasSeenWelcome', false);

  useEffect(() => {
    if (!hasSeenWelcome) {
      setView('welcome');
    } else if (!currentUser) {
      setView('login');
    } else {
      setView(currentUser === 'admin' ? 'admin_dashboard' : 'member_dashboard');
    }
  }, [currentUser, hasSeenWelcome]);

  const handleLogin = (user: string, pass: string): boolean => {
    // In a real app, this would be an API call.
    if (user.toLowerCase() === 'admin' && pass === 'admin') {
      setCurrentUser('admin');
      setView('admin_dashboard');
      return true;
    }
    if (user.toLowerCase() === 'user' && pass === 'user') {
      setCurrentUser('member');
      setView('member_dashboard');
      return true;
    }
    return false;
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setView('login');
  };

  const handleBack = () => {
    switch (view) {
        case 'create_concurso':
        case 'manage_concurso':
        case 'admin_control_panel':
            setView('admin_dashboard');
            break;
        case 'statistics_dashboard':
            setView('admin_control_panel');
            break;
        case 'concurso_details':
            setView(currentUser === 'admin' ? 'admin_dashboard' : 'member_dashboard');
            break;
        case 'conferencia':
            setView('concurso_details');
            break;
        default:
            setView(currentUser === 'admin' ? 'admin_dashboard' : 'member_dashboard');
    }
  };
  
  const renderView = () => {
    switch(view) {
        case 'welcome':
          return <WelcomeScreen onProceed={() => { setHasSeenWelcome(true); setView('login'); }} />;
        case 'login':
          return <Login onLogin={handleLogin} />;
        case 'admin_dashboard':
          return <AdminDashboard 
            onSelectConcurso={(id) => { setSelectedConcursoId(id); setView('manage_concurso'); }}
            onCreateConcurso={() => setView('create_concurso')}
            onGoToControlPanel={() => setView('admin_control_panel')}
          />;
        case 'member_dashboard':
          return <MemberDashboard onSelectConcurso={(id) => { setSelectedConcursoId(id); setView('concurso_details'); }} />;
        case 'create_concurso':
          return <CreateConcurso onConcursoCreated={(id) => { setSelectedConcursoId(id); setView('manage_concurso'); }} />;
        case 'manage_concurso':
            return selectedConcursoId ? <ManageConcurso concursoId={selectedConcursoId} /> : <p>Error: No concurso selected</p>;
        case 'concurso_details':
            return selectedConcursoId ? <ConcursoDetails concursoId={selectedConcursoId} onConferir={(id) => { setSelectedConcursoId(id); setView('conferencia'); }} /> : <p>Error: No concurso selected</p>;
        case 'conferencia':
            return selectedConcursoId ? <Conferencia concursoId={selectedConcursoId} /> : <p>Error: No concurso selected</p>;
        case 'admin_control_panel':
            return <AdminControlPanel onGoToStatistics={() => setView('statistics_dashboard')} />;
        case 'statistics_dashboard':
            return <StatisticsDashboard />;
        default:
          return <Login onLogin={handleLogin} />;
    }
  };

  const showHeaderAndFooter = view !== 'login' && view !== 'welcome';
  const showBackButton = view !== 'admin_dashboard' && view !== 'member_dashboard' && showHeaderAndFooter;
  const showLogoutButton = currentUser !== null;

  return (
    <ThemeProvider>
      <DataProvider>
        <div className="bg-dark-primary min-h-screen font-sans">
            {showHeaderAndFooter && (
                <Header 
                    showBackButton={showBackButton} 
                    onBack={handleBack}
                    showLogoutButton={showLogoutButton}
                    onLogout={handleLogout}
                />
            )}
            <main className="pb-20">
                {renderView()}
            </main>
            {showHeaderAndFooter && <Footer />}
        </div>
      </DataProvider>
    </ThemeProvider>
  );
};

export default App;
