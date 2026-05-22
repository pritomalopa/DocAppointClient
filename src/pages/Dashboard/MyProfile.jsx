import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../context/AuthContext';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiImage, FiEdit2, FiX, FiCheck } from 'react-icons/fi';
import { FaShieldAlt } from 'react-icons/fa';

// ── Update Profile Modal ──────────────────────────────────────────────────────
const UpdateProfileModal = ({ user, onClose, onUpdated }) => {
  const { updateUserProfile } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [form,    setForm]    = useState({ name: user.displayName || '', photoURL: user.photoURL || '' });
  const [saving,  setSaving]  = useState(false);
  const [preview, setPreview] = useState(user.photoURL || '');

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    if (e.target.name === 'photoURL') setPreview(e.target.value);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Name cannot be empty'); return; }
    setSaving(true);
    try {
      // Update Firebase profile
      await updateUserProfile(form.name, form.photoURL);
      // Update MongoDB
      await axiosSecure.put(`/api/users/${user.email}`, { name: form.name, photoURL: form.photoURL });
      toast.success('Profile updated successfully! ✨');
      onUpdated(form);
      onClose();
    } catch { toast.error('Profile update failed. Please try again.'); }
    finally   { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 modal-backdrop animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="font-heading text-xl font-bold text-primary-700">Update Profile</h2>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-colors">
            <FiX size={18}/>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Preview */}
          <div className="flex justify-center">
            <div className="relative">
              <img
                src={preview || `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name||'U')}&background=0B6E8F&color=fff&size=100`}
                alt="Preview"
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-primary-100"
                onError={e => e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name||'U')}&background=0B6E8F&color=fff&size=100`}
              />
              <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-teal-500 rounded-lg flex items-center justify-center">
                <FiEdit2 size={13} className="text-white"/>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5"><FiUser className="inline mr-1"/>Name</label>
            <input name="name" value={form.name} onChange={handleChange} required
              placeholder="Your full name"
              className="input-field text-sm"/>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5"><FiMail className="inline mr-1"/>Email (read-only)</label>
            <input value={user.email} readOnly className="input-field text-sm bg-slate-50 text-slate-400 cursor-not-allowed"/>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5"><FiImage className="inline mr-1"/>Photo URL</label>
            <input name="photoURL" value={form.photoURL} onChange={handleChange}
              placeholder="https://example.com/photo.jpg"
              className="input-field text-sm"/>
            <p className="text-xs text-slate-400 mt-1">Paste a direct image URL to update your avatar</p>
          </div>

          <button type="submit" disabled={saving}
            className="w-full btn-primary py-3.5 text-sm font-semibold disabled:opacity-50">
            {saving ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                Saving...
              </span>
            ) : <span className="flex items-center justify-center gap-2"><FiCheck/>Save Changes</span>}
          </button>
        </form>
      </div>
    </div>
  );
};

// ── Main Page ─────────────────────────────────────────────────────────────────
const MyProfile = () => {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [localName,  setLocalName]  = useState('');
  const [localPhoto, setLocalPhoto] = useState('');

  const displayName  = localName  || user?.displayName || 'User';
  const displayPhoto = localPhoto || user?.photoURL   || '';

  const handleUpdated = ({ name, photoURL }) => {
    setLocalName(name);
    setLocalPhoto(photoURL);
  };

  return (
    <>
      <Helmet>
        <title>My Profile – DocAppoint</title>
        <meta name="description" content="Manage your DocAppoint profile." />
      </Helmet>

      <div className="max-w-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-2xl font-bold text-slate-800">My Profile</h1>
            <p className="text-slate-500 text-sm mt-1">Manage your personal information</p>
          </div>
          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
            <FiUser size={20}/>
          </div>
        </div>

        {/* Profile card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {/* Cover */}
          <div className="h-28 bg-gradient-to-r from-primary-600 to-teal-600"/>

          {/* Avatar & info */}
          <div className="px-6 pb-6 -mt-14">
            <div className="flex items-end gap-4 mb-5">
              <img
                src={displayPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=0B6E8F&color=fff&size=200`}
                alt={displayName}
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-lg"
                onError={e => e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=0B6E8F&color=fff&size=200`}
              />
              <div className="pb-1">
                <h2 className="font-heading text-xl font-bold text-slate-800">{displayName}</h2>
                <p className="text-sm text-slate-500">{user?.email}</p>
              </div>
            </div>

            {/* Info items */}
            <div className="space-y-3">
              {[
                { icon: <FiUser className="text-primary-500"/>,   label: 'Full Name',    value: displayName },
                { icon: <FiMail className="text-primary-500"/>,   label: 'Email Address', value: user?.email },
                { icon: <FaShieldAlt className="text-primary-500" size={14}/>, label: 'Account Status', value: 'Verified ✓' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 bg-slate-50 rounded-xl px-4 py-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-700">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="w-full btn-primary mt-5 flex items-center justify-center gap-2 py-3">
              <FiEdit2 size={15}/> Update Profile
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <UpdateProfileModal
          user={{ ...user, displayName }}
          onClose={() => setShowModal(false)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
};

export default MyProfile;
