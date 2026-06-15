import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ScheduleManager from './pages/ScheduleManager';
import ParentModule from './pages/ParentModule';
import TutorModule from './pages/TutorModule';
import Login from './pages/Login';

export default function App() {
  const [userRole, setUserRole] = useState(null); // null means not authenticated
  const [activeModule, setActiveModule] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogin = (role) => {
    setUserRole(role);
    setActiveModule('dashboard'); // Redirect to dashboard first
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Run on first load to sync stored settings
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const [showPortalSettings, setShowPortalSettings] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showSystemSettingsModal, setShowSystemSettingsModal] = useState(false);

  const handleSettingsClick = () => {
    setShowPortalSettings(true);
  };

  // Render components based on active path/state & userRole constraints
  const renderContent = () => {
    switch (activeModule) {
      case 'schedule':
        return <ScheduleManager />;
      case 'parent':
        // Restrict module access
        if (userRole !== 'parent') {
          return (
            <div className="p-8 text-center text-error font-bold">
              No tienes permiso para acceder al Módulo del Hijo/Padre.
            </div>
          );
        }
        return <ParentModule />;
      case 'tutor':
        if (userRole !== 'tutor') {
          return (
            <div className="p-8 text-center text-error font-bold">
              No tienes permiso para acceder a la Gestión de Alumnos del Tutor.
            </div>
          );
        }
        return <TutorModule />;
      case 'dashboard':
        if (userRole === 'tutor') {
          return (
            <div className="max-w-[1440px] mx-auto space-y-6">
              <div className="py-6">
                <h1 className="text-display-lg font-bold text-primary">Portal del Tutor</h1>
                <p className="text-body-lg text-on-surface-variant">Administración de clases presenciales y reportes de aprendizaje.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                <div 
                  onClick={() => setActiveModule('tutor')}
                  className="bg-surface border border-outline-variant p-gutter rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3"
                >
                  <div className="w-12 h-12 bg-tertiary-fixed rounded-xl flex items-center justify-center text-tertiary">
                    <span className="material-symbols-outlined text-3xl">person_edit</span>
                  </div>
                  <h3 className="text-headline-sm font-bold text-on-surface">Alumnos y Notas</h3>
                  <p className="text-body-md text-on-surface-variant">Califica y revisa la asistencia de tus alumnos a cargo.</p>
                </div>
                <div 
                  onClick={() => setActiveModule('schedule')}
                  className="bg-surface border border-outline-variant p-gutter rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3"
                >
                  <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-3xl">calendar_month</span>
                  </div>
                  <h3 className="text-headline-sm font-bold text-on-surface">Mi Calendario</h3>
                  <p className="text-body-md text-on-surface-variant">Organiza tu agenda semanal y pacta nuevas clases.</p>
                </div>
                <div 
                  onClick={() => setActiveModule('classes')}
                  className="bg-surface border border-outline-variant p-gutter rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3"
                >
                  <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined text-3xl">school</span>
                  </div>
                  <h3 className="text-headline-sm font-bold text-on-surface">Mis Asignaturas</h3>
                  <p className="text-body-md text-on-surface-variant">Ver el temario, currículum escolar e incidencias del aula.</p>
                </div>
              </div>
            </div>
          );
        } else {
          // Parent Dashboard
          return (
            <div className="max-w-[1440px] mx-auto space-y-6">
              <div className="py-6">
                <h1 className="text-display-lg font-bold text-primary">Portal del Padre</h1>
                <p className="text-body-lg text-on-surface-variant">Supervisión y control escolar de tus hijos.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                <div 
                  onClick={() => setActiveModule('parent')}
                  className="bg-surface border border-outline-variant p-gutter rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3"
                >
                  <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined text-3xl">family_restroom</span>
                  </div>
                  <h3 className="text-headline-sm font-bold text-on-surface">Módulo del Hijo</h3>
                  <p className="text-body-md text-on-surface-variant">Revisa notas, estado financiero, reportes de conducta y asistencia general.</p>
                </div>
                <div 
                  onClick={() => setActiveModule('schedule')}
                  className="bg-surface border border-outline-variant p-gutter rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3"
                >
                  <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-3xl">calendar_month</span>
                  </div>
                  <h3 className="text-headline-sm font-bold text-on-surface">Horarios de Clases</h3>
                  <p className="text-body-md text-on-surface-variant">Mira a qué hora y qué días tiene programado clases tu hijo.</p>
                </div>
              </div>
            </div>
          );
        }
      case 'classes':
        return (
          <div className="max-w-[1440px] mx-auto py-6">
            <h1 className="text-display-lg font-bold text-primary">Mis Asignaturas</h1>
            <p className="text-body-lg text-on-surface-variant mt-2">Módulos de desarrollo de currículum académico.</p>
            <div className="mt-8 p-12 bg-surface rounded-xl border border-outline-variant text-center">
              <span className="material-symbols-outlined text-6xl text-outline mb-4">school</span>
              <p className="text-headline-sm font-bold text-on-surface">Panel en Configuración</p>
              <p className="text-body-md text-on-surface-variant mt-2">Aquí aparecerán los planes de clase de matemáticas, ciencias e historia.</p>
            </div>
          </div>
        );
      default:
        return <ScheduleManager />;
    }
  };

  // If user is not authenticated, show login page
  if (!userRole) {
    return <Login onLogin={handleLogin} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />;
  }

  return (
    <div className="text-on-surface min-h-screen flex flex-col">
      <Header 
        toggleMobileMenu={toggleMobileMenu} 
        activeModule={activeModule} 
        onLogout={handleLogout}
        userRole={userRole}
        onShowAccount={() => setShowAccountModal(true)}
        onShowSystemSettings={() => setShowSystemSettingsModal(true)}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      
      <div className="flex flex-1">
        <Sidebar 
          activeModule={activeModule} 
          setActiveModule={setActiveModule} 
          isOpen={mobileMenuOpen} 
          setIsOpen={setMobileMenuOpen} 
          userRole={userRole}
          onSettingsClick={handleSettingsClick}
        />
        
        <main className="flex-1 lg:ml-64 pt-24 px-container-padding pb-28 lg:pb-gutter transition-all bg-background">
          <div className="max-w-[1440px] mx-auto flex justify-between items-center mb-4 border-b border-outline-variant/60 pb-3">
            <span className="text-label-md bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
              Portal: {userRole === 'tutor' ? 'Tutor' : 'Apoderado / Padre'}
            </span>
            <button 
              onClick={handleLogout}
              className="text-label-md text-error hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">logout</span>
              Cerrar Sesión
            </button>
          </div>
          {renderContent()}
        </main>
      </div>

      {/* Modal - Ajustes del Portal */}
      {showPortalSettings && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl space-y-4">
            <h2 className="text-headline-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">settings</span>
              Ajustes del Portal FriendTeacher
            </h2>
            <div className="space-y-3 text-body-md text-on-surface">
              <div className="flex justify-between border-b border-outline-variant pb-2">
                <span className="font-semibold text-on-surface-variant">Usuario actual:</span>
                <span className="capitalize font-bold">{userRole === 'tutor' ? 'Tutor' : 'Padre'}</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant pb-2">
                <span className="font-semibold text-on-surface-variant">Idioma:</span>
                <span>Español</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant pb-2">
                <span className="font-semibold text-on-surface-variant">Tema:</span>
                <span>Claro (Predeterminado)</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="font-semibold text-on-surface-variant">Versión:</span>
                <span>v1.0.0 (Tailwind v4)</span>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setShowPortalSettings(false)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Mi Cuenta */}
      {showAccountModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl space-y-4">
            <h2 className="text-headline-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">account_circle</span>
              Mi Cuenta
            </h2>
            <div className="flex items-center gap-3 p-3 bg-surface-container rounded-lg">
              <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">person</span>
              </div>
              <div>
                <p className="font-bold text-on-surface text-label-md">
                  {userRole === 'tutor' ? 'Prof. María García' : 'Apoderado Familiar'}
                </p>
                <p className="text-label-sm text-on-surface-variant">
                  {userRole === 'tutor' ? 'tutor@friendteacher.com' : 'padre@friendteacher.com'}
                </p>
              </div>
            </div>
            <div className="space-y-2 text-body-md text-on-surface">
              <p><strong>Rol de acceso:</strong> {userRole === 'tutor' ? 'Docente / Tutor certificado' : 'Padre / Apoderado del estudiante'}</p>
              <p><strong>Estado de cuenta:</strong> Activo / Verificado</p>
              <p><strong>Último acceso:</strong> Hoy, hace unos minutos</p>
            </div>
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setShowAccountModal(false)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Ajustes de Sistema */}
      {showSystemSettingsModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl space-y-4">
            <h2 className="text-headline-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">settings_suggest</span>
              Ajustes de Sistema
            </h2>
            <div className="space-y-3 text-body-md text-on-surface">
              <p><strong>Zona Horaria:</strong> GMT-5 (América/Lima - Perú)</p>
              <p><strong>Servicios en la nube:</strong> Conectado a Firebase Auth y Firestore</p>
              <p><strong>Notificaciones Push:</strong> Habilitadas en el navegador</p>
              <p><strong>Sincronización de Calendario:</strong> Automática (Cada 5 minutos)</p>
            </div>
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setShowSystemSettingsModal(false)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
