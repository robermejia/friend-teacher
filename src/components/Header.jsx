import React, { useState } from 'react';

export default function Header({ toggleMobileMenu, activeModule, onLogout, userRole, onShowAccount, onShowSystemSettings, darkMode, toggleDarkMode }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Mock notifications
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Nueva clase de Matemática III asignada", read: false },
    { id: 2, text: "Falta por pagar la cuota de Septiembre", read: false },
    { id: 3, text: "Mensaje nuevo de la Prof. María García", read: false }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="flex justify-between items-center w-full px-container-padding py-2 bg-primary z-50 fixed top-0 border-b border-outline-variant/30 h-16 shadow-md">
      <div className="flex items-center gap-4">
        {/* Mobile Hamburger Button (Perfectly aligned next to title on mobile) */}
        <button 
          onClick={toggleMobileMenu}
          className="material-symbols-outlined p-2 rounded-full hover:bg-white/10 transition-colors text-white lg:hidden cursor-pointer"
          title="Menú Principal"
        >
          menu
        </button>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-white text-3xl">school</span>
          <span className="text-headline-md font-bold text-white tracking-wide">FriendTeacher</span>
        </div>
      </div>
      <div className="flex items-center gap-gutter">
        <div className="relative hidden md:block">
          <input 
            className="bg-white/10 border-none rounded-full px-4 py-1.5 text-label-md w-64 focus:ring-2 focus:ring-white outline-none text-white placeholder-white/60" 
            placeholder="Buscar en el portal..." 
            type="text" 
          />
          <span className="material-symbols-outlined absolute right-3 top-2.5 text-white/80">search</span>
        </div>
        <div className="flex items-center gap-2 relative">
          
          {/* Theme Switcher Button */}
          <button 
            onClick={toggleDarkMode}
            className="material-symbols-outlined p-2 rounded-full hover:bg-white/10 transition-colors text-white cursor-pointer"
            title={darkMode ? "Activar Modo Claro" : "Activar Modo Oscuro"}
          >
            {darkMode ? "light_mode" : "dark_mode"}
          </button>

          {/* Notifications Button */}
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="material-symbols-outlined p-2 rounded-full hover:bg-white/10 transition-colors text-white relative cursor-pointer"
            title="Notificaciones"
          >
            notifications
            {notifications.some(n => !n.read) && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full animate-pulse"></span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 bg-white border border-outline-variant rounded-xl shadow-xl z-50 p-4 space-y-3">
              <div className="flex justify-between items-center border-b border-outline-variant/60 pb-2">
                <span className="text-label-md font-bold text-on-surface">Notificaciones</span>
                <button onClick={markAllRead} className="text-label-sm text-primary hover:underline font-bold bg-transparent border-none">Marcar leídas</button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar text-body-md">
                {notifications.map(n => (
                  <div key={n.id} className={`p-2 rounded-lg border-l-4 ${n.read ? 'border-outline-variant bg-surface' : 'border-primary bg-primary-fixed/20'}`}>
                    <p className="text-on-surface text-[12px] leading-relaxed">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* User Profile Button */}
          <button 
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="material-symbols-outlined p-2 rounded-full hover:bg-white/10 transition-colors text-white cursor-pointer"
            title="Perfil de Usuario"
          >
            account_circle
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute right-0 top-12 w-64 bg-white border border-outline-variant rounded-xl shadow-xl z-50 p-4 space-y-3">
              <div className="border-b border-outline-variant/60 pb-2">
                <p className="text-label-md font-bold text-on-surface">
                  {userRole === 'tutor' ? 'Prof. María García' : 'Apoderado Familiar'}
                </p>
                <p className="text-label-sm text-on-surface-variant font-medium">
                  {userRole === 'tutor' ? 'tutor@friendteacher.com' : 'padre@friendteacher.com'}
                </p>
              </div>
              <ul className="space-y-2 text-body-md text-on-surface font-semibold">
                <li>
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      onShowAccount();
                    }} 
                    className="w-full text-left py-1 hover:text-primary transition-colors cursor-pointer bg-transparent border-none font-bold"
                  >
                    Mi Cuenta
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      onShowSystemSettings();
                    }} 
                    className="w-full text-left py-1 hover:text-primary transition-colors cursor-pointer bg-transparent border-none font-bold"
                  >
                    Ajustes de Sistema
                  </button>
                </li>
                <li className="pt-2 border-t border-outline-variant/60">
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }} 
                    className="w-full text-left py-1 text-error hover:underline transition-colors font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">logout</span>
                    Cerrar Sesión
                  </button>
                </li>
              </ul>
            </div>
          )}

        </div>
      </div>
    </header>
  );
}
