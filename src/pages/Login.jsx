import React, { useState } from 'react';
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider, microsoftProvider, LOCKED_CREDENTIALS } from "../firebase";

export default function Login({ onLogin, darkMode, toggleDarkMode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('parent'); // Default selected role for manual inputs
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Helper to check if credentials are the locked ones
  const authenticateLocal = (inputEmail, inputPassword) => {
    const parentCreds = LOCKED_CREDENTIALS.parent;
    const tutorCreds = LOCKED_CREDENTIALS.tutor;

    if (inputEmail === parentCreds.email && inputPassword === parentCreds.password) {
      return 'parent';
    } else if (inputEmail === tutorCreds.email && inputPassword === tutorCreds.password) {
      return 'tutor';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Por favor completa todos los campos.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    // 1. Check against read-only/locked credentials first
    const resolvedRole = authenticateLocal(email, password);
    if (resolvedRole) {
      setLoading(false);
      onLogin(resolvedRole);
      return;
    }

    // 2. Fallback to Firebase Email/Password Authentication
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // For general users from Firebase, map default role based on email or switch selection
      onLogin(role);
    } catch (err) {
      console.error(err);
      setErrorMsg('Credenciales inválidas o error de red.');
    } finally {
      setLoading(false);
    }
  };

  // Login via Google Provider
  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Logged in with Google:", result.user);
      onLogin(role);
    } catch (err) {
      console.error(err);
      setErrorMsg('Error al iniciar sesión con Google.');
    } finally {
      setLoading(false);
    }
  };

  // Login via Microsoft Provider
  const handleMicrosoftLogin = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const result = await signInWithPopup(auth, microsoftProvider);
      console.log("Logged in with Microsoft:", result.user);
      onLogin(role);
    } catch (err) {
      console.error(err);
      setErrorMsg('Error al iniciar sesión con Microsoft.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center px-4 transition-colors duration-200 relative">
      {/* Absolute theme toggle button */}
      <button 
        onClick={toggleDarkMode}
        className="absolute top-6 right-6 material-symbols-outlined p-3 rounded-full bg-surface border border-outline-variant hover:bg-surface-container transition-all text-on-surface cursor-pointer shadow-sm z-50"
        title={darkMode ? "Activar Modo Claro" : "Activar Modo Oscuro"}
      >
        {darkMode ? "light_mode" : "dark_mode"}
      </button>

      <div className="bg-surface border border-outline-variant rounded-2xl p-8 shadow-xl max-w-md w-full space-y-6">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-2 bg-primary/10 px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-primary text-3xl">school</span>
            <span className="text-headline-md font-bold text-primary tracking-wide">FriendTeacher</span>
          </div>
          <p className="text-body-md text-on-surface-variant font-medium">
            Accede al portal académico unificado
          </p>
        </div>

        {/* Role Switcher Tabs */}
        <div className="flex bg-surface-container rounded-xl p-1.5">
          <button
            type="button"
            onClick={() => setRole('parent')}
            className={`flex-1 py-2 rounded-lg text-label-md font-bold transition-all cursor-pointer ${
              role === 'parent' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Módulo Padre
          </button>
          <button
            type="button"
            onClick={() => setRole('tutor')}
            className={`flex-1 py-2 rounded-lg text-label-md font-bold transition-all cursor-pointer ${
              role === 'tutor' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Módulo Tutor
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-error-container text-on-error-container border border-error/20 rounded-lg text-body-md text-center font-medium">
            {errorMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-label-sm text-on-surface-variant mb-1 font-bold">Correo Electrónico</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@friendteacher.com"
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-label-sm text-on-surface-variant mb-1 font-bold">Contraseña</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold shadow-md hover:brightness-110 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}</span>
            <span className="material-symbols-outlined text-base">login</span>
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-outline-variant/60"></div>
          <span className="flex-shrink mx-4 text-on-surface-variant text-[11px] uppercase tracking-wider font-bold">o continuar con</span>
          <div className="flex-grow border-t border-outline-variant/60"></div>
        </div>

        {/* SSO Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={handleGoogleLogin}
            disabled={loading}
            className="flex items-center justify-center gap-2 border border-outline-variant py-2.5 rounded-xl text-body-md font-bold hover:bg-surface-container-low transition-all cursor-pointer disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            Google
          </button>
          <button 
            onClick={handleMicrosoftLogin}
            disabled={loading}
            className="flex items-center justify-center gap-2 border border-outline-variant py-2.5 rounded-xl text-body-md font-bold hover:bg-surface-container-low transition-all cursor-pointer disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 23 23" width="23" height="23" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0h11v11H0z" fill="#F25022"/>
              <path d="M12 0h11v11H12z" fill="#7FBA00"/>
              <path d="M0 12h11v11H0z" fill="#00A4EF"/>
              <path d="M12 12h11v11H12z" fill="#FFB900"/>
            </svg>
            Microsoft
          </button>
        </div>

      </div>
    </div>
  );
}
