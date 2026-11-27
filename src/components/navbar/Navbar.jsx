import { useState } from "react";

function NavbarIcon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const navItems = [
  ["Dashboard", "grid"],
  ["Employees", "users"],
  ["Attendance", "calendar"],
  ["Leave Management", "clock"],
  ["Payroll", "card"],
];

const Navbar = ({ activePage, setActivePage }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <header className="topbar">
      <button className="brand" onClick={() => setActivePage("Dashboard")}><span className="brand-mark">E</span><span>EMS</span></button>
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map(([name, icon]) => (
          <button key={name} className={activePage === name ? "nav-item active" : "nav-item"} onClick={() => setActivePage(name)}>
            <NavbarIcon name={icon} size={18}/><span>{name}</span>
          </button>
        ))}
      </nav>
      <div className="topbar-actions">
        <label className="global-search"><NavbarIcon name="search" size={17}/><input aria-label="Search" placeholder="Search" /></label>
        <button className="top-icon" aria-label="Notifications"><NavbarIcon name="bell" size={19}/><span className="notification-dot"/></button>
        <div className="profile-wrap"><button className="profile" onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen}><span className="profile-avatar">AM</span><span className="profile-copy"><strong>Alex Morgan</strong><small>Administrator</small></span><span className="chevron">⌄</span></button>{profileOpen && <div className="profile-menu"><button>Profile settings</button><button>Sign out</button></div>}</div>
      </div>
    </header>
  );
};

export default Navbar;