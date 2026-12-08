
import { Search, Bell, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="header">

      <div className="header-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="header-profile">
        <Bell size={21} />

        <div className="profile-info">
          <UserCircle size={35} />
          <div>
            <h4>Administrator</h4>
            <span>Admin</span>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Header;

