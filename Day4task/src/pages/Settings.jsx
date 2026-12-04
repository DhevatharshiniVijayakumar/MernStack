function Settings() {
  return (
    <div className="page">
      <h1>Settings</h1>
      <p>Manage your workspace configuration.</p>

      <div className="settings-card">
        <h3>Workspace Settings</h3>

        <label>Workspace Name</label>
        <input
          type="text"
          value="PulseWorks AI"
          readOnly
        />

        <label>API Domain</label>
        <input
          type="text"
          value="jsonplaceholder.typicode.com"
          readOnly
        />

        <label>API Status</label>
        <p className="completed">Configured</p>
      </div>
    </div>
  );
}

export default Settings;