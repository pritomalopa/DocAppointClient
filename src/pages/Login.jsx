import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaStethoscope } from 'react-icons/fa';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Login = () => {
  const { loginWithEmail, googleSignIn, syncUserWithBackend } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form,     setForm]     = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const cred = await loginWithEmail(form.email, form.password);
      await syncUserWithBackend(cred.user);
      toast.success(`Welcome back, ${cred.user.displayName || 'User'}! 👋`);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.code === 'auth/invalid-credential'
        ? 'Invalid email or password'
        : err.code === 'auth/too-many-requests'
        ? 'Too many attempts. Please try later.'
        : 'Login failed. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const result = await googleSignIn();
      // save to backend
      await axios.post(`${API_URL}/api/users`, {
        name:     result.user.displayName,
        email:    result.user.email,
        photoURL: result.user.photoURL,
      });
      const { data } = await axios.post(`${API_URL}/api/jwt`, { email: result.user.email });
      localStorage.setItem('docappoint_token', data.token);
      toast.success(`Welcome, ${result.user.displayName}! 🎉`);
      navigate(from, { replace: true });
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        toast.error('Google sign-in failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login – DocAppoint</title>
        <meta name="description" content="Login to DocAppoint to book and manage your doctor appointments." />
      </Helmet>

      <div className="min-h-screen hero-gradient flex items-center justify-center px-4 py-20">
        {/* Decorative bg */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-primary-300/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-md animate-slide-up">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Top accent */}
            <div className="bg-gradient-to-r from-primary-600 to-teal-600 px-8 pt-8 pb-10 text-center text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <FaStethoscope size={28} className="text-white" />
              </div>
              <h1 className="font-heading text-2xl font-bold">Login</h1>
              <p className="text-white/70 text-sm mt-1">Welcome back to DocAppoint</p>
            </div>

            <div className="px-8 pb-8 -mt-4">
              {/* Google button */}
              <button onClick={handleGoogle} disabled={loading}
                className="w-full flex items-center justify-center gap-3 border-2 border-slate-200 hover:border-primary-300 hover:bg-primary-50 rounded-xl py-3 text-sm font-medium text-slate-700 transition-all mb-5 disabled:opacity-50 bg-white shadow-sm">
                <FcGoogle size={20} /> Continue with Google
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs text-slate-400 font-medium">or login with email</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      required placeholder="your@email.com"
                      className="input-field pl-11 text-sm" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-600">Password</label>
                    <Link to="#" className="text-xs text-primary-600 hover:underline">Forgot password?</Link>
                  </div>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input name="password" type={showPass ? 'text' : 'password'}
                      value={form.password} onChange={handleChange}
                      required placeholder="••••••••"
                      className="input-field pl-11 pr-11 text-sm" />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showPass ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full btn-primary py-3.5 text-sm font-semibold disabled:opacity-50">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                      Logging in...
                    </span>
                  ) : 'Login'}
                </button>
              </form>

              <p className="text-center text-sm text-slate-500 mt-5">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary-600 font-semibold hover:underline">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
