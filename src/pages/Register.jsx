import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiUser, FiImage, FiEye, FiEyeOff, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaStethoscope } from 'react-icons/fa';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const passRules = [
  { id: 'upper',  label: 'At least 1 uppercase letter', test: v => /[A-Z]/.test(v) },
  { id: 'lower',  label: 'At least 1 lowercase letter', test: v => /[a-z]/.test(v) },
  { id: 'length', label: 'Minimum 6 characters',        test: v => v.length >= 6 },
];

const Register = () => {
  const { registerWithEmail, googleSignIn } = useAuth();
  const navigate = useNavigate();

  const [form,     setForm]     = useState({ name: '', email: '', photoURL: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())   errs.name  = 'Name is required';
    if (!form.email.trim())  errs.email = 'Email is required';
    const failedRules = passRules.filter(r => !r.test(form.password));
    if (failedRules.length)  errs.password = failedRules.map(r => r.label).join(', ');
    return errs;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await registerWithEmail(form.email, form.password, form.name, form.photoURL);
      toast.success('Account created successfully! Please log in.');
      navigate('/login');
    } catch (err) {
      const msg = err.code === 'auth/email-already-in-use'
        ? 'This email is already registered'
        : 'Registration failed. Please try again.';
      toast.error(msg);
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      const result = await googleSignIn();
      await axios.post(`${API_URL}/api/users`, {
        name:     result.user.displayName,
        email:    result.user.email,
        photoURL: result.user.photoURL,
      });
      const { data } = await axios.post(`${API_URL}/api/jwt`, { email: result.user.email });
      localStorage.setItem('docappoint_token', data.token);
      toast.success(`Welcome, ${result.user.displayName}! 🎉`);
      navigate('/');
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') toast.error('Google sign-up failed');
    } finally { setLoading(false); }
  };

  return (
    <>
      <Helmet>
        <title>Register – DocAppoint</title>
        <meta name="description" content="Create your DocAppoint account to start booking doctor appointments." />
      </Helmet>

      <div className="min-h-screen hero-gradient flex items-center justify-center px-4 py-20">
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 -left-20 w-80 h-80 bg-primary-300/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-md animate-slide-up">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-teal-600 px-8 pt-8 pb-10 text-center text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <FaStethoscope size={28} className="text-white" />
              </div>
              <h1 className="font-heading text-2xl font-bold">Register</h1>
              <p className="text-white/70 text-sm mt-1">Create your DocAppoint account</p>
            </div>

            <div className="px-8 pb-8 -mt-4">
              <button onClick={handleGoogle} disabled={loading}
                className="w-full flex items-center justify-center gap-3 border-2 border-slate-200 hover:border-primary-300 hover:bg-primary-50 rounded-xl py-3 text-sm font-medium text-slate-700 transition-all mb-5 disabled:opacity-50 bg-white shadow-sm">
                <FcGoogle size={20}/> Continue with Google
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs text-slate-400 font-medium">or register with email</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                    <input name="name" value={form.name} onChange={handleChange}
                      placeholder="Your full name"
                      className={`input-field pl-11 text-sm ${errors.name ? 'border-red-400 focus:ring-red-300' : ''}`}/>
                  </div>
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      placeholder="your@email.com"
                      className={`input-field pl-11 text-sm ${errors.email ? 'border-red-400 focus:ring-red-300' : ''}`}/>
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Photo URL */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Photo URL (optional)</label>
                  <div className="relative">
                    <FiImage className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                    <input name="photoURL" value={form.photoURL} onChange={handleChange}
                      placeholder="https://example.com/photo.jpg"
                      className="input-field pl-11 text-sm"/>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                    <input name="password" type={showPass ? 'text' : 'password'}
                      value={form.password} onChange={handleChange}
                      placeholder="••••••••"
                      className={`input-field pl-11 pr-11 text-sm ${errors.password ? 'border-red-400 focus:ring-red-300' : ''}`}/>
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showPass ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                    </button>
                  </div>
                  {/* Password rules */}
                  {form.password && (
                    <div className="mt-2 space-y-1">
                      {passRules.map(rule => {
                        const ok = rule.test(form.password);
                        return (
                          <div key={rule.id} className={`flex items-center gap-1.5 text-xs ${ok ? 'text-green-600' : 'text-red-500'}`}>
                            {ok ? <FiCheckCircle size={12}/> : <FiXCircle size={12}/>}
                            {rule.label}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {errors.password && !form.password && (
                    <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                  )}
                </div>

                <button type="submit" disabled={loading}
                  className="w-full btn-primary py-3.5 text-sm font-semibold disabled:opacity-50">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                      Creating account...
                    </span>
                  ) : 'Create Account'}
                </button>
              </form>

              <p className="text-center text-sm text-slate-500 mt-5">
                Already have an account?{' '}
                <Link to="/login" className="text-primary-600 font-semibold hover:underline">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
