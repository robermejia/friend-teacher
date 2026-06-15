import React, { useState } from 'react';

export default function ScheduleManager() {
  const [viewMode, setViewMode] = useState('week'); // 'week' | 'month'
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(0); // 0 = current, -1 = past, 1 = future
  
  // Custom checklist state for filter view card
  const [filters, setFilters] = useState({
    assigned: true,
    meetings: true,
    pendingPayment: false,
  });

  const [classes, setClasses] = useState([
    {
      id: 1,
      title: 'CLASE MATE',
      time: '09:00 - 10:30',
      day: 'Lun',
      row: '09:00 AM',
      color: 'bg-primary-fixed-dim border-primary text-primary',
      type: 'assigned',
    },
    {
      id: 2,
      title: 'REUNIÓN PADRES',
      time: '09:00 - 10:00',
      day: 'Mié',
      row: '09:00 AM',
      color: 'bg-secondary-fixed border-secondary text-on-secondary-fixed-variant',
      type: 'meetings',
    },
    {
      id: 3,
      title: 'HISTORIA',
      time: '10:00 - 11:00',
      day: 'Mar',
      row: '10:00 AM',
      color: 'bg-tertiary-fixed border-tertiary text-tertiary',
      type: 'assigned',
    },
    {
      id: 4,
      title: 'CLASE CIENCIAS',
      time: '10:00 - 11:30',
      day: 'Vie',
      row: '10:00 AM',
      color: 'bg-primary-fixed-dim border-primary text-primary',
      type: 'assigned',
    },
    {
      id: 5,
      title: 'URGENTE: TUTORÍA',
      time: '12:00 - 13:00',
      day: 'Mié',
      row: '12:00 PM',
      color: 'bg-error-container border-error text-on-error-container',
      type: 'meetings',
    },
    {
      id: 6,
      title: 'PENDIENTE: PAGO',
      time: '11:00 - 12:00',
      day: 'Jue',
      row: '11:00 AM',
      color: 'bg-yellow-100 border-yellow-500 text-yellow-800',
      type: 'pendingPayment',
    }
  ]);

  const [newClass, setNewClass] = useState({
    title: '',
    time: '09:00 - 10:00',
    day: 'Lun',
    row: '09:00 AM',
    color: 'bg-primary-fixed-dim border-primary text-primary',
    type: 'assigned'
  });

  const timeSlots = [
    '08:00 AM',
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM'
  ];

  const getDays = () => {
    if (currentWeek === 0) {
      return [
        { label: 'Lun 24', id: 'Lun' },
        { label: 'Mar 25', id: 'Mar' },
        { label: 'Mié 26', id: 'Mié' },
        { label: 'Jue 27', id: 'Jue' },
        { label: 'Vie 28', id: 'Vie' }
      ];
    } else if (currentWeek === 1) {
      return [
        { label: 'Lun 31', id: 'Lun' },
        { label: 'Mar 01', id: 'Mar' },
        { label: 'Mié 02', id: 'Mié' },
        { label: 'Jue 03', id: 'Jue' },
        { label: 'Vie 04', id: 'Vie' }
      ];
    } else {
      return [
        { label: 'Lun 17', id: 'Lun' },
        { label: 'Mar 18', id: 'Mar' },
        { label: 'Mié 19', id: 'Mié' },
        { label: 'Jue 20', id: 'Jue' },
        { label: 'Vie 21', id: 'Vie' }
      ];
    }
  };

  const days = getDays();

  // Helper function to render events inside calendar cells with filter constraints
  const getEvent = (day, row) => {
    return classes.find(c => {
      if (c.day !== day || c.row !== row) return false;
      // Filter validation
      if (c.type === 'assigned' && !filters.assigned) return false;
      if (c.type === 'meetings' && !filters.meetings) return false;
      if (c.type === 'pendingPayment' && !filters.pendingPayment) return false;
      return true;
    });
  };

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!newClass.title) return;
    setClasses([...classes, { ...newClass, id: Date.now() }]);
    setShowAddModal(false);
    setNewClass({
      title: '',
      time: '09:00 - 10:00',
      day: 'Lun',
      row: '09:00 AM',
      color: 'bg-primary-fixed-dim border-primary text-primary',
      type: 'assigned'
    });
  };

  const handleRemoveEvent = (id) => {
    if (window.confirm("¿Deseas desasignar esta clase del horario?")) {
      setClasses(classes.filter(c => c.id !== id));
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto">
      {/* Header Section */}
      <div className="mb-section-margin flex flex-col md:flex-row md:items-end justify-between gap-gutter">
        <div>
          <h1 className="font-headline-md text-display-lg text-primary mb-1">Gestión de Horarios</h1>
          <p className="text-body-lg text-on-surface-variant">Planifica y organiza las sesiones académicas de la semana.</p>
        </div>
        <div className="flex items-center gap-gutter">
          <div className="flex bg-surface-container rounded-lg p-1">
            <button 
              onClick={() => setViewMode('week')}
              className={`px-4 py-1.5 rounded-md text-label-md transition-all cursor-pointer ${
                viewMode === 'week' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Semana
            </button>
            <button 
              onClick={() => setViewMode('month')}
              className={`px-4 py-1.5 rounded-md text-label-md transition-all cursor-pointer ${
                viewMode === 'month' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              Mes
            </button>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-on-primary font-bold px-gutter py-2 rounded-lg flex items-center gap-2 shadow-md hover:brightness-110 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Asignar Clase
          </button>
        </div>
      </div>

      {/* Main Content Dashboard Bento Grid */}
      <div className="grid grid-cols-12 gap-gutter">
        {/* Main Calendar Card */}
        <div className="col-span-12 xl:col-span-9 bg-surface border border-outline-variant rounded-xl shadow-sm overflow-hidden">
          <div className="p-gutter border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentWeek(currentWeek - 1)}
                className="material-symbols-outlined p-1 rounded-full hover:bg-surface-container cursor-pointer text-on-surface"
              >
                chevron_left
              </button>
              <span className="text-headline-sm font-bold text-on-surface">
                {currentWeek === 0 ? '24 - 28 de Marzo, 2024' : currentWeek === 1 ? '31 Mar - 04 de Abril, 2024' : '17 - 21 de Marzo, 2024'}
              </span>
              <button 
                onClick={() => setCurrentWeek(currentWeek + 1)}
                className="material-symbols-outlined p-1 rounded-full hover:bg-surface-container cursor-pointer text-on-surface"
              >
                chevron_right
              </button>
            </div>
            <div>
              <span className="text-label-sm text-on-surface-variant font-medium">Huso horario: GMT-5</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="calendar-grid min-w-[640px]">
              {/* Header Corner */}
              <div className="calendar-header border-r border-outline-variant text-on-surface">Hora</div>
              {/* Day Headers */}
              {days.map((day) => (
                <div key={day.id} className="calendar-header text-on-surface">{day.label}</div>
              ))}

              {/* Time Slots rows */}
              {timeSlots.map((slot) => (
                <React.Fragment key={slot}>
                  <div className="calendar-cell time-label border-r border-outline-variant font-medium">{slot}</div>
                  {days.map((day) => {
                    const event = getEvent(day.id, slot);
                    return (
                      <div key={day.id} className="calendar-cell min-h-[90px] relative">
                        {event && (
                          <div 
                            onClick={() => handleRemoveEvent(event.id)}
                            className={`event-card ${event.color} p-2 rounded-md h-full flex flex-col justify-between cursor-pointer group/card`}
                          >
                            <div className="flex justify-between items-start">
                              <p className="text-[10px] font-extrabold tracking-wide uppercase leading-tight">{event.title}</p>
                              <span className="material-symbols-outlined text-[10px] text-error opacity-0 group-hover/card:opacity-100 transition-opacity">delete</span>
                            </div>
                            <p className="text-[9px] font-semibold opacity-90">{event.time}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Information Panels */}
        <div className="col-span-12 xl:col-span-3 flex flex-col gap-gutter">
          {/* Stats Card */}
          <div className="bg-surface border border-outline-variant rounded-xl p-gutter shadow-sm">
            <h3 className="text-headline-sm font-bold mb-gutter text-primary">Resumen Semanal</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-primary-fixed rounded-lg">
                <div className="flex flex-col">
                  <span className="text-label-sm text-on-primary-fixed-variant font-semibold">Horas Totales</span>
                  <span className="text-headline-sm font-bold text-primary">
                    {classes.filter(c => {
                      if (c.type === 'assigned' && !filters.assigned) return false;
                      if (c.type === 'meetings' && !filters.meetings) return false;
                      if (c.type === 'pendingPayment' && !filters.pendingPayment) return false;
                      return true;
                    }).length * 1.5} Hrs
                  </span>
                </div>
                <span className="material-symbols-outlined text-primary text-[32px]">schedule</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-fixed rounded-lg">
                <div className="flex flex-col">
                  <span className="text-label-sm text-on-secondary-fixed-variant font-semibold">Monto Estimado</span>
                  <span className="text-headline-sm font-bold text-on-secondary-fixed">
                    S/ {classes.filter(c => {
                      if (c.type === 'assigned' && !filters.assigned) return false;
                      if (c.type === 'meetings' && !filters.meetings) return false;
                      if (c.type === 'pendingPayment' && !filters.pendingPayment) return false;
                      return true;
                    }).length * 90}
                  </span>
                </div>
                <span className="material-symbols-outlined text-on-secondary-container text-[32px]">payments</span>
              </div>
            </div>
          </div>

          {/* Filter / Quick Action Card */}
          <div className="bg-surface border border-outline-variant rounded-xl p-gutter shadow-sm">
            <h3 className="text-label-md font-bold uppercase tracking-wider text-on-surface-variant mb-gutter">Filtros de Vista</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={filters.assigned} 
                  onChange={(e) => setFilters({...filters, assigned: e.target.checked})}
                  className="rounded text-primary focus:ring-primary h-4 w-4" 
                />
                <span className="text-body-md text-on-surface font-medium">Clases Asignadas</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={filters.meetings} 
                  onChange={(e) => setFilters({...filters, meetings: e.target.checked})}
                  className="rounded text-secondary focus:ring-secondary h-4 w-4" 
                />
                <span className="text-body-md text-on-surface font-medium">Reuniones</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={filters.pendingPayment} 
                  onChange={(e) => setFilters({...filters, pendingPayment: e.target.checked})}
                  className="rounded text-tertiary focus:ring-tertiary h-4 w-4" 
                />
                <span className="text-body-md text-on-surface font-medium">Pendientes de Pago</span>
              </label>
            </div>
            <hr className="my-gutter border-outline-variant" />
            <div className="space-y-2">
              <p className="text-label-sm font-bold text-on-surface-variant uppercase">PRÓXIMA CLASE</p>
              <div className="p-3 bg-surface-container rounded-lg border-l-4 border-primary">
                <p className="text-label-md font-semibold text-on-surface">Matemática III</p>
                <p className="text-label-sm text-on-surface-variant font-medium">Mañana, 09:00 AM</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      <button 
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-20 right-gutter w-14 h-14 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center lg:hidden z-50 cursor-pointer"
      >
        <span className="material-symbols-outlined">add</span>
      </button>

      {/* Modal - Agregar Clase */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-surface rounded-xl max-w-md w-full p-gutter shadow-2xl">
            <h2 className="text-headline-sm font-bold text-primary mb-4">Asignar Nueva Clase</h2>
            <form onSubmit={handleAddClass} className="space-y-4">
              <div>
                <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Título de la Clase / Reunión</label>
                <input 
                  type="text" 
                  value={newClass.title}
                  onChange={(e) => setNewClass({...newClass, title: e.target.value})}
                  className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-white"
                  placeholder="Ej: Matemática Avanzada, Tutoría..."
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Día</label>
                  <select 
                    value={newClass.day}
                    onChange={(e) => setNewClass({...newClass, day: e.target.value})}
                    className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-white"
                  >
                    <option value="Lun">Lunes</option>
                    <option value="Mar">Martes</option>
                    <option value="Mié">Miércoles</option>
                    <option value="Jue">Jueves</option>
                    <option value="Vie">Viernes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Hora de Inicio</label>
                  <select 
                    value={newClass.row}
                    onChange={(e) => setNewClass({...newClass, row: e.target.value, time: `${e.target.value.split(' ')[0]} - 10:30`})}
                    className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-white"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Categoría / Color</label>
                <select 
                  value={newClass.color}
                  onChange={(e) => {
                    const colorVal = e.target.value;
                    let typeVal = 'assigned';
                    if (colorVal.includes('yellow')) typeVal = 'pendingPayment';
                    else if (colorVal.includes('secondary') || colorVal.includes('error')) typeVal = 'meetings';
                    
                    setNewClass({...newClass, color: colorVal, type: typeVal});
                  }}
                  className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-white"
                >
                  <option value="bg-primary-fixed-dim border-primary text-primary">Clase Académica (Azul)</option>
                  <option value="bg-secondary-fixed border-secondary text-on-secondary-fixed-variant">Reunión (Gris)</option>
                  <option value="bg-tertiary-fixed border-tertiary text-tertiary">Historia / Humanidades (Marrón)</option>
                  <option value="bg-error-container border-error text-on-error-container">Urgente (Rojo)</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg font-bold"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg shadow-sm hover:brightness-110 font-bold"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
