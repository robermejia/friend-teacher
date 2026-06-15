import React, { useState } from 'react';

export default function TutorModule() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  // Modals status
  const [showReportModal, setShowReportModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);

  // Form states
  const [reportText, setReportText] = useState('');
  const [gradeText, setGradeText] = useState('');
  const [courseText, setCourseText] = useState('Matemática III');

  const [students, setStudents] = useState([
    { id: 1, name: 'Mateo Rodríguez', grade: 'Matemática III', performance: 'Excelente', assistance: '98%', parent: 'Roberto Rodríguez' },
    { id: 2, name: 'Sofía Benítez', grade: 'Ciencias Avanzadas', performance: 'Regular', assistance: '90%', parent: 'Elena Benítez' },
    { id: 3, name: 'Lucas Chávez', grade: 'Historia Universal', performance: 'Excelente', assistance: '95%', parent: 'Marcos Chávez' },
    { id: 4, name: 'Valentina Soto', grade: 'Química Orgánica', performance: 'Bajo', assistance: '82%', parent: 'Diana Soto' }
  ]);

  const [messages, setMessages] = useState([
    { sender: 'Tutor', text: 'Estimado Roberto, Mateo ha mejorado mucho en ecuaciones de segundo grado.' },
    { sender: 'Roberto Rodríguez', text: 'Muchas gracias Prof. María, estamos repasando también en casa.' }
  ]);

  const [newMessageText, setNewMessageText] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;
    setMessages([...messages, { sender: 'Tutor', text: newMessageText }]);
    setNewMessageText('');
  };

  const handleAddReportSubmit = (e) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    // Saved status shown inline or completed silently without blocking alerts
    setShowReportModal(false);
    setReportText('');
  };

  const handleRegisterGradeSubmit = (e) => {
    e.preventDefault();
    if (!gradeText.trim()) return;
    
    // Update student grade performance logically
    const updatedStudents = students.map(s => {
      if (s.id === selectedStudent.id) {
        let performanceVal = 'Excelente';
        const numGrade = parseFloat(gradeText);
        if (!isNaN(numGrade)) {
          if (numGrade < 11) performanceVal = 'Bajo';
          else if (numGrade < 16) performanceVal = 'Regular';
        } else {
          // ABC Letter systems
          if (gradeText.toUpperCase() === 'C' || gradeText.toUpperCase() === 'D') performanceVal = 'Bajo';
          else if (gradeText.toUpperCase() === 'B') performanceVal = 'Regular';
        }
        return { ...s, grade: courseText, performance: performanceVal };
      }
      return s;
    });

    setStudents(updatedStudents);
    // Sync current student state
    const current = updatedStudents.find(s => s.id === selectedStudent.id);
    setSelectedStudent(current);

    setShowGradeModal(false);
    setGradeText('');
  };

  return (
    <div className="max-w-[1440px] mx-auto space-y-gutter">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 py-6">
        <div>
          <h1 className="text-display-lg font-bold text-on-background">Módulo del Tutor</h1>
          <p className="text-body-md text-on-surface-variant">Gestión académica de alumnos y comunicación directa.</p>
        </div>
        <div className="flex bg-primary-container text-on-primary-container font-semibold px-4 py-2 rounded-lg items-center gap-2">
          <span className="material-symbols-outlined">school</span>
          <span>Tutor: Prof. María García</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Student list card */}
        <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-gutter py-4 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
            <h3 className="text-headline-sm font-bold text-on-surface">Lista de Alumnos</h3>
            <span className="text-label-sm text-on-surface-variant font-medium">{students.length} Estudiantes Asignados</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Alumno</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Curso</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Rendimiento</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">Asistencia</th>
                  <th className="px-gutter py-4 text-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-right">Detalle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {students.map((student) => (
                  <tr 
                    key={student.id} 
                    onClick={() => setSelectedStudent(student)}
                    className={`hover:bg-surface-container-lowest transition-colors cursor-pointer ${
                      selectedStudent?.id === student.id ? 'bg-primary-fixed/50 font-semibold' : ''
                    }`}
                  >
                    <td className="px-gutter py-4 text-body-md text-on-surface font-medium">{student.name}</td>
                    <td className="px-gutter py-4 text-body-md text-on-surface-variant">{student.grade}</td>
                    <td className="px-gutter py-4 text-body-md">
                      <span className={`px-3 py-1 rounded-full text-label-sm font-bold ${
                        student.performance === 'Excelente' ? 'bg-green-100 text-green-800' :
                        student.performance === 'Regular' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {student.performance}
                      </span>
                    </td>
                    <td className="px-gutter py-4 text-body-md text-on-surface">{student.assistance}</td>
                    <td className="px-gutter py-4 text-right">
                      <button className="bg-surface border border-outline text-on-surface-variant p-2 rounded-lg hover:border-primary hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info panel & direct chat */}
        <div className="lg:col-span-4 flex flex-col gap-gutter">
          {/* Student Detailed Panel */}
          {selectedStudent ? (
            <div className="bg-surface border border-outline-variant rounded-xl p-gutter shadow-sm space-y-4">
              <h3 className="text-headline-sm font-bold text-primary">Información del Alumno</h3>
              <div className="space-y-2 text-body-md text-on-surface">
                <p><strong className="text-on-surface-variant font-semibold">Nombre:</strong> {selectedStudent.name}</p>
                <p><strong className="text-on-surface-variant font-semibold">Clase:</strong> {selectedStudent.grade}</p>
                <p><strong className="text-on-surface-variant font-semibold">Padre/Apoderado:</strong> {selectedStudent.parent}</p>
                <p><strong className="text-on-surface-variant font-semibold">Asistencia:</strong> {selectedStudent.assistance}</p>
              </div>
              <div className="pt-2 border-t border-outline-variant flex gap-2">
                <button 
                  onClick={() => setShowReportModal(true)}
                  className="flex-1 py-2 bg-primary text-on-primary rounded-lg text-label-md font-bold hover:brightness-110 transition-all cursor-pointer border-none"
                >
                  Añadir Reporte
                </button>
                <button 
                  onClick={() => {
                    setCourseText(selectedStudent.grade);
                    setShowGradeModal(true);
                  }}
                  className="flex-1 py-2 bg-surface-container-high text-on-surface rounded-lg text-label-md font-bold hover:bg-surface-container-highest transition-all cursor-pointer border-none"
                >
                  Registrar Nota
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-surface border border-outline-variant rounded-xl p-gutter shadow-sm text-center py-10">
              <span className="material-symbols-outlined text-5xl text-outline mb-2">info</span>
              <p className="text-body-md text-on-surface-variant font-medium">Selecciona un alumno para ver sus detalles académicos.</p>
            </div>
          )}

          {/* Quick Chat Box with parent */}
          <div className="bg-surface border border-outline-variant rounded-xl p-gutter shadow-sm flex flex-col h-72">
            <h3 className="text-label-md font-bold uppercase tracking-wider text-on-surface-variant mb-3">Mensajería Directa</h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar text-body-md">
              {messages.map((msg, index) => (
                <div key={index} className={`flex flex-col ${msg.sender === 'Tutor' ? 'items-end' : 'items-start'}`}>
                  <span className="text-[10px] text-on-surface-variant mb-0.5">{msg.sender}</span>
                  <div className={`p-2.5 rounded-lg max-w-[85%] leading-relaxed ${
                    msg.sender === 'Tutor' ? 'bg-primary text-on-primary rounded-tr-none' : 'bg-surface-container text-on-surface rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendMessage} className="mt-3 flex gap-2 border-t border-outline-variant pt-3">
              <input 
                type="text" 
                value={newMessageText}
                onChange={(e) => setNewMessageText(e.target.value)}
                placeholder="Enviar mensaje..." 
                className="flex-1 px-3 py-1.5 bg-surface-container-low rounded-full border-none text-body-md focus:ring-2 focus:ring-primary focus:outline-none text-on-surface"
              />
              <button type="submit" className="p-2 bg-primary text-on-primary rounded-full hover:brightness-110 transition-all cursor-pointer">
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Modal - Añadir Reporte */}
      {showReportModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-surface rounded-xl max-w-md w-full p-gutter shadow-2xl">
            <h2 className="text-headline-sm font-bold text-primary mb-4">Añadir Reporte de Alumno</h2>
            <p className="text-body-md text-on-surface-variant mb-3">Registrando informe de conducta/avance para: <strong>{selectedStudent?.name}</strong></p>
            <form onSubmit={handleAddReportSubmit} className="space-y-4">
              <div>
                <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Descripción del Reporte</label>
                <textarea 
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-surface-container-lowest h-24"
                  placeholder="Detalles sobre conducta, puntualidad, o rendimiento..."
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg font-bold"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg shadow-sm hover:brightness-110 font-bold"
                >
                  Guardar Reporte
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal - Registrar Nota */}
      {showGradeModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 backdrop-blur-xs">
          <div className="bg-surface rounded-xl max-w-md w-full p-gutter shadow-2xl">
            <h2 className="text-headline-sm font-bold text-primary mb-4">Registrar Nota Calificación</h2>
            <p className="text-body-md text-on-surface-variant mb-3">Registrando nota académica para: <strong>{selectedStudent?.name}</strong></p>
            <form onSubmit={handleRegisterGradeSubmit} className="space-y-4">
              <div>
                <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Asignatura / Curso</label>
                <input 
                  type="text"
                  value={courseText}
                  onChange={(e) => setCourseText(e.target.value)}
                  className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-surface-container-lowest"
                  required
                />
              </div>
              <div>
                <label className="block text-label-sm text-on-surface-variant mb-1 font-semibold">Calificación final (Ej: 18 o A)</label>
                <input 
                  type="text" 
                  value={gradeText}
                  onChange={(e) => setGradeText(e.target.value)}
                  className="w-full p-2 border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-on-surface bg-surface-container-lowest"
                  placeholder="Ej: 19"
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowGradeModal(false)}
                  className="px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg font-bold"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg shadow-sm hover:brightness-110 font-bold"
                >
                  Registrar Nota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
