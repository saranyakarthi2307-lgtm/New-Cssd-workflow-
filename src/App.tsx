import React, { useState } from 'react';
import { User } from './types';
import { MedicalBackground } from './components/Background/MedicalBackground';
import { LoginForm } from './components/Auth/LoginForm';
import { ForgotPasswordModal } from './components/Auth/ForgotPasswordModal';
import { AppHeader } from './components/Shell/AppHeader';
import { MainShell } from './components/Shell/MainShell';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative flex flex-col justify-between">
      {/* Subtle Healthcare/CSSD Background */}
      <MedicalBackground />

      {/* Main Application Flow */}
      {currentUser ? (
        <div className="flex-1 flex flex-col">
          <AppHeader 
            user={currentUser} 
            onLogout={handleLogout}
            onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)} 
          />
          <main className="flex-1">
            <MainShell 
              user={currentUser} 
              onLogout={handleLogout} 
              isMobileNavOpen={isMobileNavOpen}
              onCloseMobileNav={() => setIsMobileNavOpen(false)}
            />
          </main>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center items-center py-8">
          <LoginForm 
            onLoginSuccess={handleLoginSuccess}
            onOpenForgotPassword={() => setIsForgotPasswordOpen(true)}
          />
        </div>
      )}

      {/* Forgot Password Dialog */}
      <ForgotPasswordModal 
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
        defaultEmployeeId={currentUser?.employeeId || ''}
      />
    </div>
  );
}
