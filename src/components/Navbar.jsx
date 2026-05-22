import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';
import {
  FiMenu, FiX, FiLogOut, FiUser, FiCalendar, FiHome,
  FiChevronDown, FiSun, FiMoon,
} from 'react-icons/fi';
import { FaStethoscope } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch {
      toast.error('Logout failed');
    }
    setDropOpen(false);
    setMenuOpen(false);
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: <FiHome /> },
    { to: '/appointments', label: 'All Appointments', icon: <FiCalendar /> },
    ...(user ? [{ to: '/dashboard', label: 'Dashboard', icon: <FiUser /> }] : []),
  ];

  const navbarBg = scrolled
    ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
    : 'bg-transparent py-4';

  const linkClass = (isActive) => {
    if (isActive) return 'text-primary-600 bg-primary-50';
    return scrolled
      ? 'text-slate-600 hover:text-primary-600 hover:bg-primary-50'
      : 'text-white hover:text-white/80';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMenuOpen(false)}>
          <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center group-hover:bg-primary-600 transition-colors">
            <FaStethoscope className="text-white text-lg" />
          </div>
          <span className="font-heading text-xl font-bold text-primary-600">
            Doc<span className="text-teal-500">Appoint</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${linkClass(isActive)}`
              }
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              scrolled
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            aria-label="Toggle theme"
          >
            {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>

          {user ? (
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="flex items-center gap-2 bg-white border border-slate-200 rounded-full pl-2 pr-3 py-1.5 shadow-sm hover:shadow-md transition-all"
              >
                <img
                  src={
                    user.photoURL ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      user.displayName || 'User'
                    )}&background=0B6E8F&color=fff`
                  }
                  alt={user.displayName}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-200"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      user.displayName || 'User'
                    )}&background=0B6E8F&color=fff`;
                  }}
                />
                <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">
                  {user.displayName || 'User'}
                </span>
                <FiChevronDown
                  className={`text-slate-400 transition-transform ${dropOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {dropOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 animate-fade-in">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs text-slate-400">Signed in as</p>
                    <p className="text-sm font-medium text-slate-700 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/dashboard/my-profile"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    onClick={() => setDropOpen(false)}
                  >
                    <FiUser size={15} /> My Profile
                  </Link>
                  <Link
                    to="/dashboard/my-bookings"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    onClick={() => setDropOpen(false)}
                  >
                    <FiCalendar size={15} /> My Bookings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <FiLogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={`text-sm font-semibold px-5 py-2 rounded-xl transition-all border-2 ${
                  scrolled
                    ? 'border-primary-500 text-primary-600 hover:bg-primary-500 hover:text-white'
                    : 'border-white text-white hover:bg-white hover:text-primary-600'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold px-5 py-2 rounded-xl bg-teal-500 text-white hover:bg-teal-600 transition-all shadow-md"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              scrolled ? 'text-slate-600' : 'text-white'
            }`}
          >
            {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`p-2 rounded-lg transition-colors ${
              scrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-primary-50 hover:text-primary-600'
                  }`
                }
              >
                {link.icon} {link.label}
              </NavLink>
            ))}

            <div className="pt-3 border-t border-slate-100 space-y-2">
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-2">
                    <img
                      src={
                        user.photoURL ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user.displayName || 'User'
                        )}&background=0B6E8F&color=fff`
                      }
                      alt=""
                      className="w-10 h-10 rounded-full ring-2 ring-primary-200"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user.displayName || 'User'
                        )}&background=0B6E8F&color=fff`;
                      }}
                    />
                    <div>
                      <p className="font-semibold text-slate-700 text-sm">{user.displayName}</p>
                      <p className="text-xs text-slate-400 truncate">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-500 rounded-xl text-sm font-medium"
                  >
                    <FiLogOut /> Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="text-center text-sm font-semibold px-4 py-3 rounded-xl border-2 border-primary-500 text-primary-600"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="text-center text-sm font-semibold px-4 py-3 rounded-xl bg-teal-500 text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
