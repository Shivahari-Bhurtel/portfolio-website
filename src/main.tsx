import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';

class AppErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render failed:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', gap: 12, padding: 24, color: '#171813', fontFamily: 'system-ui, sans-serif' }}>
        <h1 style={{ margin: 0 }}>The portfolio could not load.</h1>
        <p style={{ margin: 0 }}>Refresh the page. If this continues, share this error:</p>
        <pre style={{ maxWidth: 720, overflow: 'auto', whiteSpace: 'pre-wrap' }}>{this.state.error.message}</pre>
      </main>;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary><BrowserRouter><App /></BrowserRouter></AppErrorBoundary>
  </StrictMode>,
);
