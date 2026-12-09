export default function ApiStateBanner({ loading, error, loadingText = "Loading data...", onRetry }) {
  if (loading) {
    return (
      <div className="loading-banner loading-banner--animated" role="status" aria-live="polite">
        <span className="spinner-dot" aria-hidden="true" />
        <span>{loadingText}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-banner" role="alert">
        <div>
          <strong>Unable to load content:</strong> {error}
        </div>
        {onRetry && (
          <button className="btn btn-outline-dark" type="button" onClick={onRetry} style={{ padding: "8px 16px" }}>
            Retry
          </button>
        )}
      </div>
    );
  }

  return null;
}
