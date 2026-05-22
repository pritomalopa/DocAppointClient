import { useState, useEffect } from 'react';
import axios from 'axios';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiStar, FiSend } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const StarInput = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1,2,3,4,5].map(i => (
      <button key={i} type="button" onClick={() => onChange(i)}
        className={`text-2xl transition-colors ${i <= value ? 'text-yellow-400' : 'text-slate-300 hover:text-yellow-300'}`}>
        ★
      </button>
    ))}
  </div>
);

const ReviewSection = ({ doctorId, doctorName }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ rating: 5, comment: '' });

  const fetchReviews = () => {
    axios.get(`${API_URL}/api/reviews/${doctorId}`)
      .then(({ data }) => setReviews(data))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchReviews(); }, [doctorId]);

  const avgRating = reviews.length
    ? (reviews.reduce((a,r) => a + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.comment.trim()) { toast.error('Please write a review'); return; }
    setSubmitting(true);
    try {
      await axiosSecure.post('/api/reviews', {
        doctorId,
        doctorName,
        rating:      form.rating,
        comment:     form.comment,
        userName:    user.displayName || 'Anonymous',
        userEmail:   user.email,
        userPhoto:   user.photoURL || '',
      });
      toast.success('Review added successfully!');
      setForm({ rating: 5, comment: '' });
      fetchReviews();
    } catch { toast.error('Could not add review'); }
    finally   { setSubmitting(false); }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-bold text-slate-800">Patient Reviews</h2>
        {avgRating && (
          <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-1.5">
            <span className="text-yellow-500 text-lg">★</span>
            <span className="font-bold text-slate-800">{avgRating}</span>
            <span className="text-xs text-slate-400">({reviews.length})</span>
          </div>
        )}
      </div>

      {/* Add review form */}
      {user ? (
        <form onSubmit={handleSubmit} className="bg-primary-50 rounded-2xl p-5 mb-6">
          <h3 className="font-semibold text-slate-700 mb-3 text-sm">Leave a Review</h3>
          <StarInput value={form.rating} onChange={v => setForm(p => ({ ...p, rating: v }))} />
          <textarea
            value={form.comment}
            onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
            rows={3}
            placeholder="Share your experience with this doctor..."
            className="input-field text-sm resize-none mt-3"
          />
          <button type="submit" disabled={submitting}
            className="btn-primary text-sm py-2.5 mt-3 flex items-center gap-2 disabled:opacity-50">
            {submitting
              ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
              : <FiSend size={14} />}
            Submit Review
          </button>
        </form>
      ) : (
        <div className="bg-slate-50 rounded-2xl p-5 mb-6 text-center">
          <p className="text-slate-500 text-sm">
            <a href="/login" className="text-primary-600 font-semibold hover:underline">Login</a> to leave a review
          </p>
        </div>
      )}

      {/* Reviews list */}
      {loading ? (
        <p className="text-center text-slate-400 py-4 text-sm">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="text-center text-slate-400 py-8 text-sm">No reviews yet. Be the first!</p>
      ) : (
        <div className="space-y-4">
          {reviews.map(r => (
            <div key={r._id} className="border border-slate-100 rounded-xl p-4">
              <FaQuoteLeft className="text-primary-100 text-xl mb-2" />
              <p className="text-slate-600 text-sm leading-relaxed mb-3">"{r.comment}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={r.userPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(r.userName)}&background=0B6E8F&color=fff`}
                    alt=""
                    className="w-8 h-8 rounded-full ring-1 ring-primary-100"
                    onError={e => e.target.src=`https://ui-avatars.com/api/?name=${encodeURIComponent(r.userName)}&background=0B6E8F&color=fff`}
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{r.userName}</p>
                    <p className="text-xs text-slate-400">{new Date(r.createdAt).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className={`text-sm ${i <= r.rating ? 'text-yellow-400' : 'text-slate-200'}`}>★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
