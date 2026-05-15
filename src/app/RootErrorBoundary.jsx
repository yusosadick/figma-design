import { Component } from "react";

export class RootErrorBoundary extends Component {
  /** Required: React does not default class state; reading `this.state.error` before assignment threw (see debug log H9). */
  state = {};

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
    // #region agent log
    fetch("http://127.0.0.1:7860/ingest/31fed2b9-2db7-4045-b5c9-53346fb741c3", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "ea2dd6" },
      body: JSON.stringify({
        sessionId: "ea2dd6",
        location: "RootErrorBoundary.tsx:componentDidCatch",
        message: "caught render error",
        data: {
          errMsg: error.message,
          errName: error.name,
          stackHead: String(error.stack ?? "").slice(0, 800),
          componentStackHead: String(info.componentStack ?? "").slice(0, 600)
        },
        timestamp: Date.now(),
        hypothesisId: "H1",
        runId: "post-state-fix"
      })
    }).catch(() => {});
    // #endregion
  }

  render() {
    const err = this.state?.error;
    if (err) {
      return (
        <div
          style={{
            padding: 24,
            fontFamily: "system-ui, sans-serif",
            background: "#fff",
            color: "#b00020",
            minHeight: "100vh"
          }}>
          
          <h1 style={{ marginTop: 0 }}>Runtime error</h1>
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {String(err.stack ?? err.message)}
          </pre>
        </div>);

    }
    return this.props.children;
  }
}