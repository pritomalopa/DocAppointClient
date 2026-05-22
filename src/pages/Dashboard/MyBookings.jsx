import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../../context/AuthContext';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/LoadingSpinner';
import { FiCalendar, FiEdit2, FiTrash2, FiX, FiClock, FiPhone, FiUser, FiCheckCircle } from 'react-icons/fi';

const statusColors = {
  pending:   'bg-yellow-50 text-yellow-700 border-yellow-200',
  confirmed: 'bg-green-50  text-green-700  border-green-200',
  cancelled: 'bg-red-50    text-red-700    border-red-200',
};

// ── Update Modal ─────────────────────────────────────────────────────────────
const UpdateModal = ({ booking, onClose, onUpdated }) => {
  const axiosSecure = useAxiosSecure();
  const [form, setForm] = useState({
    patientName:     booking.patientName,
    gender:          booking.gender,
    phone:           booking.phone,
    appointmentDate: booking.appointmentDate,
    appointmentTime: booking.appointmentTime,
    notes:           booking.notes || '',
    status:          booking.status || 'pending',
  });
  const [saving, setSaving] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      await axiosSecure.put(`/api/appointments/${booking._id}`, form);
      toast.success('Appointment updated successfully!');
      onUpdated({ ...booking, ...form });
      onClose();
    } catch { toast.error('Update failed. Please try again.'); }
    finally   { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 modal-backdrop animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="sticky top-0 bg-white rounded-t-3xl flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="font-heading text-xl font-bold text-primary-700">Update Appointment</h2>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-colors">
            <FiX size={18}/>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Read-only */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email (read-only)</label>
              <input value={booking.userEmail} readOnly className="input-field text-sm bg-slate-50 cursor-not-allowed text-slate-400"/>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Doctor (read-only)</label>
              <input value={booking.doctorName} readOnly className="input-field text-sm bg-slate-50 cursor-not-allowed text-slate-400"/>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5"><FiUser className="inline mr-1"/>Patient Name</label>
            <input name="patientName" value={form.patientName} onChange={handleChange} required className="input-field text-sm"/>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} required className="input-field text-sm">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5"><FiPhone className="inline mr-1"/>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} required type="tel" className="input-field text-sm"/>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5"><FiCalendar className="inline mr-1"/>Date</label>
              <input name="appointmentDate" value={form.appointmentDate} onChange={handleChange}
                required type="date" min={new Date().toISOString().split('T')[0]}
                className="input-field text-sm"/>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5"><FiClock className="inline mr-1"/>Time Slot</label>
              <input name="appointmentTime" value={form.appointmentTime} onChange={handleChange} required className="input-field text-sm"/>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="input-field text-sm">
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
              className="input-field text-sm resize-none"/>
          </div>

          <button type="submit" disabled={saving}
            className="w-full btn-primary py-3.5 text-sm font-semibold disabled:opacity-50">
            {saving ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Saving...
              </span>
            ) : <span className="flex items-center justify-center gap-2"><FiCheckCircle/>Save Changes</span>}
          </button>
        </form>
      </div>
    </div>
  );
};

// ── Main Page ─────────────────────────────────────────────────────────────────
const MyBookings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [bookings,  setBookings]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [editing,   setEditing]   = useState(null);
  const [deletingId,setDeletingId]= useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await axiosSecure.get(`/api/appointments/user/${user.email}`);
      setBookings(data);
    } catch { toast.error('Could not load your bookings'); }
    finally   { setLoading(false); }
  };

  useEffect(() => { if (user?.email) fetchBookings(); }, [user]);

  const handleDelete = async id => {
    setDeletingId(id);
    try {
      await axiosSecure.delete(`/api/appointments/${id}`);
      setBookings(p => p.filter(b => b._id !== id));
      toast.success('Appointment deleted successfully!');
    } catch { toast.error('Delete failed. Please try again.'); }
    finally   { setDeletingId(null); }
  };

  const handleUpdated = updated => {
    setBookings(p => p.map(b => b._id === updated._id ? updated : b));
  };

  return (
    <>
      <Helmet>
        <title>My Bookings – DocAppoint</title>
        <meta name="description" content="Manage your doctor appointments on DocAppoint." />
      </Helmet>

      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-2xl font-bold text-slate-800">My Bookings</h1>
            <p className="text-slate-500 text-sm mt-1">
              {loading ? 'Loading...' : `${bookings.length} appointment${bookings.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
            <FiCalendar size={20}/>
          </div>
        </div>

        {loading ? <LoadingSpinner /> : bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="font-heading text-xl text-slate-700 mb-2">No bookings yet</h3>
            <p className="text-slate-400 text-sm mb-5">Book your first appointment with a top doctor</p>
            <a href="/appointments" className="btn-primary inline-block">Browse Doctors</a>
          </div>
        ) : (
          <div className="grid gap-5">
            {bookings.map(b => (
              <div key={b._id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-heading font-bold text-slate-800">{b.doctorName}</h3>
                      {b.specialty && (
                        <span className="badge bg-teal-50 text-teal-700 text-xs border border-teal-200">
                          {b.specialty}
                        </span>
                      )}
                      <span className={`badge text-xs border ${statusColors[b.status] || statusColors.pending}`}>
                        {b.status || 'pending'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <FiUser size={13} className="text-primary-400"/>
                        <span>{b.patientName}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiCalendar size={13} className="text-primary-400"/>
                        <span>{b.appointmentDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiClock size={13} className="text-primary-400"/>
                        <span>{b.appointmentTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiPhone size={13} className="text-primary-400"/>
                        <span>{b.phone}</span>
                      </div>
                      {b.fee && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-primary-400 font-bold text-xs">৳</span>
                          <span className="font-semibold text-primary-600">Fee: ৳{b.fee}</span>
                        </div>
                      )}
                    </div>

                    {b.notes && (
                      <p className="mt-3 text-xs text-slate-400 italic bg-slate-50 rounded-lg px-3 py-2">
                        Note: {b.notes}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    <button onClick={() => setEditing(b)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-primary-50 text-primary-700 rounded-xl text-sm font-medium hover:bg-primary-100 transition-colors">
                      <FiEdit2 size={14}/> Update
                    </button>
                    <button
                      onClick={() => handleDelete(b._id)}
                      disabled={deletingId === b._id}
                      className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors disabled:opacity-50">
                      {deletingId === b._id
                        ? <span className="w-3.5 h-3.5 border-2 border-red-300 border-t-red-600 rounded-full animate-spin"/>
                        : <FiTrash2 size={14}/>}
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {editing && (
        <UpdateModal
          booking={editing}
          onClose={() => setEditing(null)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
};

export default MyBookings;
