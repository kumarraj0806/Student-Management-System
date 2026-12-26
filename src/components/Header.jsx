import { Menu, UserRound } from "lucide-react";

function Header({ title, onToggleSidebar }) {
  return (
    <header className="header">
      <div className="header-left">
        <button
          className="menu-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1>{title}</h1>
          <p>Student Management Portal</p>
        </div>
      </div>

      <div className="header-profile">
        <div className="profile-avatar">
          <UserRound size={21} />
        </div>

        <div className="profile-info">
          <h4>Administrator</h4>
          <span>Management Portal</span>
        </div>
      </div>
    </header>
  );
}

export default Header;