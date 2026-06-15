import React, { useState } from 'react';

export default function ParentModule() {
  const [selectedPeriod, setSelectedPeriod] = useState('Septiembre 2023');
  const [paymentDone, setPaymentDone] = useState(false);
  const [showDirectChat, setShowDirectChat] = useState(false);

  // Modals status
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingRowId, setEditingRowId] = useState(null);
  const [newDetailText, setNewDetailText] = useState('');
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showAdvisoryModal, setShowAdvisoryModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Table class history data
  const [historyData, setHistoryData] = useState([
    { id: 1, date: '24/03/2021', course: 'Eactelook', badge: 'Guía de Repaso', color: 'bg-blue-500' },
    { id: 2, date: '24/03/2021', course: 'Google', badge: 'Ejercicios de Matemáticas', color: 'bg-green-500' },
    { id: 3, date: '23/03/2021', course: 'History Unit 4', badge: 'Línea de Tiempo', color: 'bg-purple-500' },
    { id: 4, date: '22/03/2021', course: 'Advance Science', badge: 'Proyecto de Química', color: 'bg-orange-500' },
  ]);

  const [chatMessages, setChatMessages] = useState([
    { sender: 'Tutor', text: 'Estimado Roberto, Mateo ha mejorado mucho en ecuaciones de segundo grado.' },
    { sender: 'Padre', text: 'Muchas gracias Prof. María, estamos repasando también en casa.' }
  ]);

  const [newChatText, setNewChatText] = useState('');

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!newChatText.trim()) return;
    setChatMessages([...chatMessages, { sender: 'Padre', text: newChatText }]);
    setNewChatText('');
  };

  const handleEditClick = (row) => {
    setEditingRowId(row.id);
    setNewDetailText(row.badge);
    setShowEditModal(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!newDetailText.trim()) return;
    setHistoryData(historyData.map(item => item.id === editingRowId ? { ...item, badge: newDetailText } : item));
    setShowEditModal(false);
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-gutter">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 py-6">
        <div>
          <h1 className="text-display-lg font-bold text-on-background">Módulo del Padre</h1>
          <p className="text-body-md text-on-surface-variant">Supervisión académica y financiera de su estudiante.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">Filtro de Periodo:</span>
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="bg-surface-container border border-outline-variant rounded-lg text-label-md px-3 py-1.5 focus:ring-primary focus:outline-none transition-all text-on-surface"
          >
            <option>Septiembre 2023</option>
            <option>Agosto 2023</option>
            <option>Julio 2023</option>
          </select>
        </div>
      </div>

      {/* Dashboard Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Financial Banner Card (Bento Style) */}
        <div className="md:col-span-4 flex flex-col gap-gutter">
          <div className="bg-surface border border-outline-variant rounded-xl p-container-padding shadow-sm overflow-hidden relative group transition-all hover:shadow-md h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 text-error mb-4">
                  <span className="material-symbols-outlined">account_balance_wallet</span>
                  <span className="text-label-md uppercase tracking-widest font-semibold">Resumen Financiero</span>
                </div>
                <h2 className="text-headline-sm text-on-surface-variant font-bold">Deuda Pendiente</h2>
                <p className="text-4xl font-black text-primary mt-2">
                  {paymentDone ? 'S/ 0' : 'S/ 750'}
                </p>
              </div>
              <div className="mt-8">
                <button 
                  onClick={() => setPaymentDone(!paymentDone)}
                  className={`w-full text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    paymentDone ? 'bg-green-600' : 'bg-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">payments</span>
                  {paymentDone ? 'Revertir Pago' : 'Pagar Ahora'}
                </button>
                <p className="text-center text-label-sm text-on-surface-variant mt-4">Vencimiento: 30 de Septiembre</p>
              </div>
            </div>
          </div>
          {/* Quick Stats */}
          <div className="bg-primary-container text-on-primary-container rounded-xl p-gutter flex items-center justify-between shadow-xs">
            <div>
              <p className="text-label-sm opacity-90 font-medium">Asistencia Promedio</p>
              <p className="text-headline-sm font-black">94%</p>
            </div>
            <span className="material-symbols-outlined text-4xl opacity-40">trending_up</span>
          </div>
        </div>

        {/* Classes History Table Card */}
        <div className="md:col-span-8 bg-surface border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-gutter py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-lowest">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">history</span>
              <h3 className="text-headline-sm font-bold text-on-surface">Historial de Clases</h3>
            </div>
            <button 
              onClick={() => setShowDownloadModal(true)}
              className="text-primary font-bold text-label-md flex items-center gap-1 hover:underline cursor-pointer bg-transparent border-none"
            >
              Ver reporte completo <span className="material-symbols-outlined text-base">chevron_right</span>
            </button>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Fecha</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Curso</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Detalle Clase</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {historyData.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="px-gutter py-4 text-body-md whitespace-nowrap text-on-surface font-medium">{row.date}</td>
                    <td className="px-gutter py-4 text-body-md text-on-surface">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${row.color}`}></span>
                        {row.course}
                      </div>
                    </td>
                    <td className="px-gutter py-4">
                      <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-label-sm font-semibold">
                        {row.badge}
                      </span>
                    </td>
                    <td className="px-gutter py-4 text-right">
                      <button 
                        onClick={() => handleEditClick(row)}
                        className="bg-white border border-outline text-on-surface-variant p-2 rounded-lg hover:border-primary hover:text-primary transition-all cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student Progress Visualization */}
        <div className="md:col-span-12 lg:col-span-8 bg-surface border border-outline-variant rounded-xl p-container-padding flex flex-col md:flex-row gap-gutter shadow-sm">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">analytics</span>
              <h3 className="text-headline-sm font-bold text-on-surface">Progreso Académico</h3>
            </div>
            {/* Mockup Bar Chart layout */}
            <div className="h-48 w-full bg-surface-container-lowest rounded-lg border border-outline-variant/30 flex items-end justify-between px-8 py-4">
              <div className="w-8 bg-primary rounded-t-sm h-[75%] transition-all hover:brightness-110" title="Matemáticas"></div>
              <div className="w-8 bg-primary rounded-t-sm h-[50%] transition-all hover:brightness-110" title="Ciencias"></div>
              <div className="w-8 bg-primary rounded-t-sm h-[95%] transition-all hover:brightness-110" title="Historia"></div>
              <div className="w-8 bg-primary rounded-t-sm h-[65%] transition-all hover:brightness-110" title="Inglés"></div>
              <div className="w-8 bg-primary rounded-t-sm h-[85%] transition-all hover:brightness-110" title="Arte"></div>
              <div className="w-8 bg-primary/20 rounded-t-sm h-[25%] transition-all" title="Promedio General"></div>
            </div>
          </div>
          <div className="md:w-64 flex flex-col justify-center gap-4 border-l border-outline-variant/30 pl-gutter">
            <div className="p-3 bg-surface-container rounded-lg">
              <p className="text-label-sm text-on-surface-variant uppercase font-bold">Próximo Examen</p>
              <p className="text-label-md font-bold text-on-surface">Matemáticas Avanzadas</p>
              <p className="text-primary font-bold">28 Sept</p>
            </div>
            <div className="p-3 bg-surface-container rounded-lg">
              <p className="text-label-sm text-on-surface-variant uppercase font-bold">Tareas Pendientes</p>
              <p className="text-label-md font-bold text-on-surface">04 Actividades</p>
            </div>
          </div>
        </div>

        {/* Tutor Profile Preview */}
        <div className="md:col-span-12 lg:col-span-4 bg-surface border border-outline-variant rounded-xl p-gutter shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <img 
              className="w-16 h-16 rounded-full object-cover border-2 border-primary-fixed" 
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=300"
              alt="Prof. María García" 
            />
            <div>
              <p className="text-headline-sm font-bold text-on-surface">Prof. María García</p>
              <p className="text-label-md font-bold text-primary">Tutor Principal</p>
            </div>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => setShowAdvisoryModal(true)}
              className="w-full text-left px-4 py-3 bg-surface-container-high rounded-lg font-bold text-label-md flex items-center justify-between hover:bg-surface-container-highest transition-all cursor-pointer text-on-surface"
            >
              <span>Ver horario de asesorías</span>
              <span className="material-symbols-outlined text-base">calendar_today</span>
            </button>
            <button 
              onClick={() => setShowDirectChat(!showDirectChat)}
              className="w-full text-left px-4 py-3 bg-surface-container-high rounded-lg font-bold text-label-md flex items-center justify-between hover:bg-surface-container-highest transition-all cursor-pointer text-on-surface"
            >
              <span>{showDirectChat ? "Ocultar chat" : "Enviar mensaje directo"}</span>
              <span className="material-symbols-outlined text-base">chat_bubble</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inline Messenger Panel toggle for Parent Module */}
      {showDirectChat && (
        <div className="bg-surface border border-outline-variant rounded-xl p-gutter shadow-md mt-6 max-w-lg">
          <h3 className="text-label-md font-bold uppercase tracking-wider text-on-surface-variant mb-3">Mensajería Directa con Tutor</h3>
          <div className="h-48 overflow-y-auto space-y-3 pr-1 custom-scrollbar text-body-md">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`flex flex-col ${msg.sender === 'Padre' ? 'items-end' : 'items-start'}`}>
                <span className="text-[10px] text-on-surface-variant mb-0.5">{msg.sender}</span>
                <div className={`p-2.5 rounded-lg max-w-[85%] leading-relaxed ${
                  msg.sender === 'Padre' ? 'bg-primary text-on-primary rounded-tr-none' : 'bg-surface-container text-on-surface rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendChat} className="mt-3 flex gap-2 border-t border-outline-variant pt-3">
            <input 
              type="text" 
              value={newChatText}
              onChange={(e) => setNewChatText(e.target.value)}
              placeholder="Enviar mensaje..." 
              className="flex-1 px-3 py-1.5 bg-surface-container-low rounded-full border-none text-body-md focus:ring-2 focus:ring-primary focus:outline-none text-on-surface"
            />
            <button type="submit" className="p-2 bg-primary text-on-primary rounded-full hover:brightness-110 transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      )}

      {/* Modal - Editar Detalle de Clase */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl">
            <h2 className="text-headline-sm font-bold text-primary mb-4">Editar Detalle de Clase</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Nuevo Detalle / Badge</label>
                <input 
                  type="text"
                  value={newDetailText}
                  onChange={(e) => setNewDetailText(e.target.value)}
                  className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-white"
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg font-bold"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg shadow-sm hover:brightness-110 font-bold"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal - Descarga Completa */}
      {showDownloadModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl space-y-4">
            <h2 className="text-headline-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">download</span>
              Reporte Generado
            </h2>
            <p className="text-body-md text-on-surface">El reporte de rendimiento completo del periodo <strong>{selectedPeriod}</strong> ha sido compilado y descargado exitosamente.</p>
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setShowDownloadModal(false)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Asesoría Tutor */}
      {showAdvisoryModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl space-y-4">
            <h2 className="text-headline-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">calendar_today</span>
              Horarios de Asesorías
            </h2>
            <div className="space-y-2 text-body-md text-on-surface">
              <p><strong>Tutor:</strong> Prof. María García</p>
              <p><strong>Horas de Atención:</strong> Lunes a Viernes de 3:00 PM a 5:00 PM</p>
              <p><strong>Ubicación:</strong> Sala de Videoconferencias Aula B-10 o Aula Presencial A2</p>
            </div>
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setShowAdvisoryModal(false)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Ayuda FAB */}
      {showHelpModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-gutter shadow-2xl space-y-4">
            <h2 className="text-headline-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined">support_agent</span>
              Soporte al Cliente
            </h2>
            <p className="text-body-md text-on-surface">Asistencia técnica y académica: Soporte FriendTeacher se encuentra en línea de Lunes a Sábado (08:00 AM - 08:00 PM).</p>
            <p className="text-body-md text-on-surface">Puede contactarnos directamente al correo: <strong className="text-primary">soporte@friendteacher.com</strong></p>
            <div className="flex justify-end pt-2">
              <button 
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Cerrar Asistencia
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating help interactive FAB */}
      <div className="fixed bottom-20 md:bottom-8 right-8 z-40">
        <button 
          onClick={() => setShowHelpModal(true)}
          className="w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer border-none"
        >
          <span className="material-symbols-outlined text-3xl">help</span>
        </button>
      </div>
    </div>
  );
}
