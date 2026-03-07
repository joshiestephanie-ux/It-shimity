import React from 'react';
import { useAuth } from '../src/lib/auth';
import { LogIn, LogOut, User as UserIcon } from 'lucide-react';

const Auth: React.FC = () => {
  const { user, loading, signInWithGoogle, signOut } = useAuth();

  if (loading) {
    return (
      <div className="w-8 h-8 rounded-full border-2 border-iron border-t-transparent animate-spin"></div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted">
          <UserIcon size={12} className="text-iron" />
          <span className="truncate max-w-[120px]">{user.displayName || user.email}</span>
        </div>
        <button 
          onClick={signOut}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white transition-colors"
          title="Sign Out"
        >
          <LogOut size={14} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={signInWithGoogle}
      className="flex items-center gap-2 bg-iron/10 text-iron border border-iron/20 px-4 py-2 rounded-button text-[10px] font-black uppercase tracking-widest hover:bg-iron hover:text-black transition-all"
    >
      <LogIn size={14} />
      <span>Login</span>
    </button>
  );
};

export default Auth;
