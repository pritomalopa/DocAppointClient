import { NavLink, Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../context/AuthContext';
import { FiCalendar, FiUser, FiGrid } from 'react-icons/fi';
import { FaStethoscope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const sideLinks = [
  { to: '/dashboard/my-bookings', icon: <FiCalendar />, label: 'My Bookings' },
  { to: '/dashboard/my-profile',  icon: <FiUser />,     label: 'My Profile' },
];

const DashboardLayout = () => {
  const { user } = useAuth();

  return (
    <>
      <Helmet>
        <title>Dashboard – DocAppoint</title>
      </Helmet>
      <div className="min-h-screen bg-[#F0F9FF] flex">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 shadow-sm min-h-screen pt-20 fixed top-0 left-0">
          {/* User mini card */}
          <div className="px-5 py-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <img
                src={user?.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || 'User')}&background=0B6E8F&color=fff`}
                alt={user?.displayName}
                className="w-11 h-11 rounded-xl object-cover ring-2 ring-primary-100"
                onError={e => e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName||'User')}&background=0B6E8F&color=fff`}
              />
              <div className="overflow-hidden">
                <p className="font-semibold text-slate-800 text-sm truncate">{user?.displayName || 'User'}</p>
                <p className="text-xs text-slate-400 truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-5 space-y-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-3">Menu</p>
            {sideLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-primary-600'
                  }`
                }
              >
                <span className="text-base">{link.icon}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Bottom link */}
          <div className="px-5 pb-6">
            <Link to="/" className="flex items-center gap-2 text-xs text-slate-400 hover:text-primary-600 transition-colors">
              <FaStethoscope size={12}/> Back to DocAppoint
            </Link>
          </div>
        </aside>

        {/* Mobile nav */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 flex">
          {sideLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                  isActive ? 'text-primary-600' : 'text-slate-400'
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Main content */}
        <main className="flex-1 md:ml-64 pt-20 pb-20 md:pb-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto py-8">
            {/* Breadcrumb header */}
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
              <FiGrid size={14}/>
              <span>Dashboard</span>
            </div>
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default DashboardLayout;
