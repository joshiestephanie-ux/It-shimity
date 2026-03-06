
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let errorMessage = "An unexpected system error has occurred.";
      let isFirestoreError = false;

      try {
        if (this.state.error?.message) {
          const parsed = JSON.parse(this.state.error.message);
          if (parsed.error && parsed.operationType) {
            errorMessage = `Security Protocol Violation: ${parsed.error}`;
            isFirestoreError = true;
          }
        }
      } catch (e) {
        // Not a JSON error message, use default
      }

      return (
        <div className="min-h-screen bg-base flex flex-col items-center justify-center p-8 text-center">
          <div className="max-w-md space-y-8 glass-panel p-12 border border-danger/30 rounded-xl scanline">
            <div className="w-20 h-20 rounded-full bg-danger/10 border border-danger flex items-center justify-center mx-auto">
              <AlertTriangle className="text-danger w-10 h-10" />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight">
                SYSTEM <span className="text-danger">EXCEPTION</span>
              </h2>
              <p className="text-muted text-sm font-bold uppercase tracking-widest leading-relaxed">
                {errorMessage}
              </p>
              {isFirestoreError && (
                <p className="text-[10px] text-danger font-black uppercase tracking-[0.2em] mt-4">
                  Access restricted by IronClad security mandate.
                </p>
              )}
            </div>

            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-white text-black py-4 font-display font-black uppercase tracking-widest text-sm shadow-glow hover:bg-iron transition-all rounded-button flex items-center justify-center gap-3"
            >
              <RefreshCcw size={16} /> REBOOT SYSTEM
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
