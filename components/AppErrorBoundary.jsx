import { Component } from 'react';

export default class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-950">
        <section className="max-w-xl rounded-lg border border-red-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-red-600">Frontend error</p>
          <h1 className="mt-3 text-2xl font-bold">CareerAI Hub could not load</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            The app hit a browser-side error while starting. Restart the frontend after reinstalling dependencies, then refresh this page.
          </p>
          <pre className="mt-4 max-h-48 overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-white">
            {this.state.error.message}
          </pre>
        </section>
      </main>
    );
  }
}
