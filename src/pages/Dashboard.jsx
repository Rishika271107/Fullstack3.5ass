import './pages.css';

export default function Dashboard() {
  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <p className="page-subtitle">Welcome back! Here's your creator dashboard.</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>📊 Statistics</h3>
          <div className="stat">
            <p>Total Posts</p>
            <p className="stat-value">0</p>
          </div>
          <div className="stat">
            <p>Total Views</p>
            <p className="stat-value">0</p>
          </div>
          <div className="stat">
            <p>Total Comments</p>
            <p className="stat-value">0</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>✍️ Recent Posts</h3>
          <div className="empty-state">
            <p>No posts yet. Start creating engaging content for your audience!</p>
            <button className="btn btn-primary">Create New Post</button>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>🔔 Notifications</h3>
          <div className="empty-state">
            <p>No new notifications at this time.</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>⚙️ Account Settings</h3>
          <div className="settings-list">
            <a href="#profile">Edit Profile</a>
            <a href="#preferences">Preferences</a>
            <a href="#privacy">Privacy Settings</a>
            <a href="#logout">Logout</a>
          </div>
        </div>
      </div>

      <p className="demo-note">
        📌 Note: Dashboard functionality and user authentication will be implemented during backend integration.
      </p>
    </div>
  );
}
