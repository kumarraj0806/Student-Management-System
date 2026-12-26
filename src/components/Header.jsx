import { GraduationCap } from "lucide-react";

function Header({ title, subtitle }) {
  return (
    <header className="header">
      <div className="header-icon">
        <GraduationCap size={32} />
      </div>

      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}

export default Header;