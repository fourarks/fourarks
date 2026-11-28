import React, { Component, ErrorInfo, ReactNode } from 'react';
import { isChunkLoadError, reloadOnce } from '../lib/chunkReload';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  reloading: boolean;
}

/**
 * Last-resort error screen. If the error is a page chunk that no longer exists
 * (the site was updated while this tab was open), reload once instead of
 * showing an error — the reload brings in the new version of the page.
 */
class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, reloading: false };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, reloading: isChunkLoadError(error) };
  }

  public componentDidCatch(error: Error, _errorInfo: ErrorInfo) {
    if (isChunkLoadError(error) && !reloadOnce()) {
      this.setState({ reloading: false });
    }
  }

  public render() {
    if (!this.state.hasError) return this.props.children;

    if (this.state.reloading) {
      return (
        <div className="min-h-screen bg-bg flex items-center justify-center px-6 text-center">
          <p className="text-[15px] text-dark/60">Loading the latest version of the site…</p>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-5">
        <div className="fa-card max-w-[520px] w-full p-8 md:p-10 text-center">
          <span className="fa-pill">Something went wrong</span>
          <h1 className="fa-h2 text-dark mt-5 !text-[clamp(30px,5vw,44px)]">This page didn’t load</h1>
          <p className="mt-4 text-[15px] text-dark/60">Please reload the page. If it keeps happening, go back to the home page.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={() => window.location.reload()} className="fa-btn fa-btn-dark cursor-pointer">Reload page</button>
            <a href="/" className="fa-btn fa-btn-light">Home page</a>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
