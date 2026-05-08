import './Dashboard.scss';

function Dashboard(props: any) {
  const data: any = props.data;
  const loading: any = props.loading;
  const error: any = props.error;
  const onRetry: any = props.onRetry;

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-state">Loading dashboard metrics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error-state">
          <div className="error-title">Failed to load metrics</div>
          <p>{error}</p>
          {onRetry && (
            <button className="retry-button" onClick={onRetry}>
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!data || !data.metrics || data.metrics.length === 0) {
    return (
      <div className="dashboard">
        <div className="empty-state">No metrics data available yet.</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">{data.title || 'Dashboard'}</h2>
      <div className="metrics-grid">
        {data.metrics.map((metric: any, index: any) => (
          <div key={index} className={`metric-card accent-${(index % 3) + 1}`}>
            <div className="metric-icon-wrap">
              <div className="metric-icon">{metric.icon}</div>
            </div>
            <div className="metric-value">{metric.value}</div>
            <div className="metric-label">{metric.label}</div>
            {metric.change !== undefined && (
              <div
                className={`metric-change ${metric.change >= 0 ? 'positive' : 'negative'}`}
              >
                {metric.change >= 0 ? '↑' : '↓'} {Math.abs(metric.change)}%
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
