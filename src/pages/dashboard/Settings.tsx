// Settings Page
import './Page.css';

export const Settings = () => {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account settings and preferences</p>
      </div>
      <div className="page-content">
        <div className="settings-section">
          <h2>Account Settings</h2>
          <p>Account settings and preferences will be available here.</p>
        </div>
        <div className="settings-section">
          <h2>Notifications</h2>
          <p>Notification preferences will be available here.</p>
        </div>
        <div className="settings-section">
          <h2>Security</h2>
          <p>Security settings will be available here.</p>
        </div>
      </div>
    </div>
  );
};

