import { Link } from 'react-router-dom';
import { FaStethoscope, FaFacebookF, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Top wave */}
      <div className="h-16 bg-[#F0F9FF]" style={{
        clipPath: 'ellipse(55% 100% at 50% 0%)',
        background: 'linear-gradient(135deg, #042638 0%, #0B6E8F 100%)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center">
                <FaStethoscope className="text-white text-lg" />
              </div>
              <span className="font-heading text-xl font-bold text-white">
                Doc<span className="text-teal-400">Appoint</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mb-5">
              Connecting patients with trusted doctors across Bangladesh. Book appointments easily,
              securely, and from the comfort of your home.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: <FaXTwitter />, href: '#', label: 'X (Twitter)' },
                { icon: <FaFacebookF />, href: '#', label: 'Facebook' },
                { icon: <FaLinkedinIn />, href: '#', label: 'LinkedIn' },
                { icon: <FaGithub />, href: '#', label: 'GitHub' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-teal-600 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-white font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/appointments', label: 'All Appointments' },
                { to: '/login', label: 'Login' },
                { to: '/register', label: 'Register' },
                { to: '/dashboard/my-bookings', label: 'My Bookings' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-teal-500">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h4 className="font-heading text-white font-semibold mb-4 text-lg">Specialties</h4>
            <ul className="space-y-2">
              {['Cardiology', 'Neurology', 'Gynecology', 'Orthopedics', 'Dermatology', 'Pediatrics'].map(
                (s) => (
                  <li key={s}>
                    <Link
                      to={`/appointments?specialty=${s}`}
                      className="text-sm text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-teal-500">›</span> {s}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-white font-semibold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <FiMapPin className="text-teal-500 mt-0.5 flex-shrink-0" />
                <span>Dhanmondi, Dhaka 1209, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <FiPhone className="text-teal-500 flex-shrink-0" />
                <a href="tel:+8801700000000" className="hover:text-teal-400 transition-colors">
                  +880 1700 000000
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <FiMail className="text-teal-500 flex-shrink-0" />
                <a href="mailto:support@docappoint.com" className="hover:text-teal-400 transition-colors">
                  support@docappoint.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            © {currentYear}{' '}
            <span className="text-teal-400 font-medium">DocAppoint</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
