import { Search, Bell, Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <button className="mobile-menu" aria-label="Open menu">
        <Menu />
      </button>

      <div>
        <h3>Dashboard Overview</h3>
        <p>Welcome back! Here's your business summary.</p>
      </div>

      <div className="nav-actions">
        <button aria-label="Search">
          <Search />
        </button>

        <button aria-label="Notifications">
          <Bell />
        </button>

        <div className="profile">
          <div className="avatar">RS</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;