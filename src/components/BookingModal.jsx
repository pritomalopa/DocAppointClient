import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import useAxiosSecure from '../hooks/useAxiosSecure';
import toast from 'react-hot-toast';
import { FiX, FiCalendar, FiUser, FiPhone, FiClock } from 'react-icons/fi';

const BookingModal = ({ doctor, onClose, onSuccess }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [loading, setLoading] = useState(false);

  const doctorId = doctor._id || doctor.id;

  const [form, setForm] = useState({
    patientName:     user?.displayName || '',
    gender:          '',
    phone:           '',
    appointmentDate: '',
    appointmentTime: doctor.availability?.[0] || '',
    notes:           '',
  });

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.gender || !form.phone || !form.appointmentDate || !form.appointmentTime) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      await axiosSecure.post('/api/appointments', {
        userEmail:       user.email,
        doctorId,
        doctorName:      doctor.name,
        specialty:       doctor.specialty,
        hospital:        doctor.hospital,
        fee:             doctor.fee,
        patientName:     form.patientName,
        gender:          form.gender,
        phone:           form.phone,
        appointmentDate: form.appointmentDate,
        appointmentTime: form.appointmentTime,
        notes:           form.notes,
        status:          'pending',
      });
      toast.success('Appointment booked successfully! 🎉');
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Prevent background scroll
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 modal-backdrop animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-3xl flex items-center justify-between p-6 border-b border-slate-100 z-10">
          <div>
            <h2 className="font-heading text-xl font-bold text-primary-700">Book Appointment</h2>
            <p className="text-sm text-slate-500">{doctor.name} · {doctor.specialty}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-500 flex items-center justify-center transition-colors">
            <FiX size={18} />
          </button>
        </div>

        {/* Doctor summary */}
        <div className="mx-6 mt-4 mb-2 flex items-center gap-3 bg-primary-50 rounded-xl p-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-12 h-12 rounded-xl object-cover ring-2 ring-primary-200"
            onError={e => e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=0B6E8F&color=fff`}
          />
          <div className="flex-1">
            <p className="font-semibold text-slate-800 text-sm">{doctor.name}</p>
            <p className="text-xs text-slate-500">{doctor.hospital}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Fee</p>
            <p className="font-bold text-primary-600">৳{doctor.fee}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Read-only fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Your Email</label>
              <input value={user?.email || ''} readOnly
                className="input-field text-sm bg-slate-50 cursor-not-allowed text-slate-400" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Doctor</label>
              <input value={doctor.name} readOnly
                className="input-field text-sm bg-slate-50 cursor-not-allowed text-slate-400" />
            </div>
          </div>

          {/* Patient Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              <FiUser className="inline mr-1" />Patient Name <span className="text-red-400">*</span>
            </label>
            <input name="patientName" value={form.patientName} onChange={handleChange}
              required placeholder="Full name"
              className="input-field text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Gender */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Gender <span className="text-red-400">*</span>
              </label>
              <select name="gender" value={form.gender} onChange={handleChange} required className="input-field text-sm">
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                <FiPhone className="inline mr-1" />Phone <span className="text-red-400">*</span>
              </label>
              <input name="phone" value={form.phone} onChange={handleChange}
                required placeholder="01XXXXXXXXX" type="tel"
                className="input-field text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Date */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                <FiCalendar className="inline mr-1" />Date <span className="text-red-400">*</span>
              </label>
              <input name="appointmentDate" value={form.appointmentDate} onChange={handleChange}
                required type="date" min={new Date().toISOString().split('T')[0]}
                className="input-field text-sm" />
            </div>

            {/* Time slot */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                <FiClock className="inline mr-1" />Time Slot <span className="text-red-400">*</span>
              </label>
              <select name="appointmentTime" value={form.appointmentTime} onChange={handleChange} required className="input-field text-sm">
                <option value="">Select time</option>
                {doctor.availability?.map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Notes (optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange}
              rows={3} placeholder="Any symptoms or special requirements..."
              className="input-field text-sm resize-none" />
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading}
            className="w-full btn-primary py-3.5 text-sm font-semibold mt-2 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Booking...
              </span>
            ) : 'Confirm Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
