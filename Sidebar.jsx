
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span>🛡️</span>
        PrivacyDoc
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-nav">
        <NavLink to="/" end>
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/scan">
          <span>⌕</span> Scan Document
        </NavLink>

        <NavLink to="/results">
          <span>▤</span> Results
        </NavLink>

        <NavLink to="/settings">
          <span>⚙</span> Settings
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <span>🔒</span>
        <div>
          <strong>Privacy First</strong>
          <p>Browser-based processing</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
