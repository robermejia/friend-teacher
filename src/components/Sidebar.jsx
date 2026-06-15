import React from 'react';

export default function Sidebar({ activeModule, setActiveModule, isOpen, setIsOpen, userRole, onSettingsClick }) {
  // Define menu items based on the user's role
  const getMenuItems = () => {
    if (userRole === 'tutor') {
      return [
        { id: 'dashboard', label: 'Dashboard Tutor', icon: 'dashboard' },
        { id: 'tutor', label: 'Gestión de Alumnos', icon: 'person_edit' },
        { id: 'schedule', label: 'Mis Horarios', icon: 'calendar_month' },
        { id: 'classes', label: 'Clases Asignadas', icon: 'school' },
      ];
    } else {
      // Default: Parent menu items
      return [
        { id: 'dashboard', label: 'Panel Principal', icon: 'dashboard' },
        { id: 'parent', label: 'Módulo del Hijo', icon: 'family_restroom' },
        { id: 'schedule', label: 'Horarios del Hijo', icon: 'calendar_month' },
      ];
    }
  };

  const menuItems = getMenuItems();

  const handleSelect = (id) => {
    setActiveModule(id);
    if (setIsOpen) setIsOpen(false); // Close mobile sidebar
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col h-screen fixed left-0 top-0 p-gutter gap-component-gap bg-surface-container-low dark:bg-surface-container w-64 border-r border-outline-variant dark:border-outline z-40 pt-20">
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined">
              {userRole === 'tutor' ? 'shield_person' : 'supervised_user_circle'}
            </span>
          </div>
          <div>
            <p className="font-bold text-label-md text-on-surface">
              {userRole === 'tutor' ? 'Prof. María García' : 'Apoderado Admin'}
            </p>
            <p className="text-label-sm text-on-surface-variant font-medium">
              {userRole === 'tutor' ? 'Tutor Principal' : 'Familia FriendTeacher'}
            </p>
          </div>
        </div>
        <nav className="flex-grow flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left ${
                  isActive
                    ? 'text-primary dark:text-primary-fixed font-bold bg-primary-fixed dark:bg-primary-container translate-x-1 duration-200 shadow-sm'
                    : 'text-on-surface-variant dark:text-on-secondary-container hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-label-md">{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="mt-auto border-t border-outline-variant pt-4 flex flex-col gap-1">
          <button 
            onClick={onSettingsClick}
            className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg text-left cursor-pointer"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="text-label-md">Ajustes</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <aside className={`fixed top-0 bottom-0 left-0 w-64 bg-surface-container-lowest border-r border-outline-variant z-50 pt-20 p-gutter flex flex-col gap-component-gap transition-transform duration-300 lg:hidden ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined">person</span>
          </div>
          <div>
            <p className="font-bold text-label-md text-on-surface">
              {userRole === 'tutor' ? 'Prof. María' : 'Padre Admin'}
            </p>
          </div>
        </div>
        <nav className="flex-grow flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left ${
                  isActive
                    ? 'text-primary font-bold bg-primary-fixed shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-label-md">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Bar navigation (dynamically configured by role) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-outline-variant flex justify-around py-3 z-50">
        <button 
          onClick={() => handleSelect('dashboard')}
          className={`flex flex-col items-center ${activeModule === 'dashboard' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px]">Inicio</span>
        </button>
        {userRole === 'tutor' ? (
          <button 
            onClick={() => handleSelect('tutor')}
            className={`flex flex-col items-center ${activeModule === 'tutor' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined">person_edit</span>
            <span className="text-[10px]">Alumnos</span>
          </button>
        ) : (
          <button 
            onClick={() => handleSelect('parent')}
            className={`flex flex-col items-center ${activeModule === 'parent' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined">family_restroom</span>
            <span className="text-[10px]">Hijo</span>
          </button>
        )}
        <button 
          onClick={() => handleSelect('schedule')}
          className={`flex flex-col items-center ${activeModule === 'schedule' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="text-[10px]">Horarios</span>
        </button>
      </nav>
    </>
  );
}
