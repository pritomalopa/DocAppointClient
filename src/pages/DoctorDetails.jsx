import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { useAuth } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';
import ReviewSection from '../components/ReviewSection';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  FiMapPin,
  FiClock,
  FiStar,
  FiUsers,
  FiCalendar,
  FiArrowLeft,
  FiCheckCircle,
} from 'react-icons/fi';
import { FaHospital, FaLanguage, FaGraduationCap } from 'react-icons/fa';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const DoctorDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [doctor,    setDoctor]    = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/doctors/${id}`)
      .then(({ data }) => setDoctor(data))
      .catch(() => {
        toast.error('Doctor not found');
        navigate('/appointments');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <LoadingSpinner fullPage />;
  if (!doctor)  return null;

  const handleBook = () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/doctor/${id}` } } });
      return;
    }
    setShowModal(true);
  };

  const doctorId = doctor._id || doctor.id;

  return (
    <>
      <Helmet>
        <title>{doctor.name} – DocAppoint</title>
        <meta
          name="description"
          content={`Book an appointment with ${doctor.name}, ${doctor.specialty} at ${doctor.hospital}.`}
        />
      </Helmet>

      {/* Hero */}
      <div className="hero-gradient pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors"
          >
            <FiArrowLeft /> Back to Doctors
          </button>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover ring-4 ring-white/30 flex-shrink-0"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  doctor.name
                )}&background=fff&color=0B6E8F&size=200`;
              }}
            />
            <div className="flex-1 text-white">
              <span className="badge bg-teal-500/30 border border-teal-400/30 text-teal-200 text-xs mb-3 inline-flex">
                {doctor.specialty}
              </span>
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-1">{doctor.name}</h1>
              <p className="text-white/70 mb-3">{doctor.education}</p>
              <div className="flex flex-wrap gap-4 text-sm text-white/70">
                <span className="flex items-center gap-1">
                  <FiStar className="text-yellow-400" /> {doctor.rating} Rating
                </span>
                <span className="flex items-center gap-1">
                  <FiUsers /> {doctor.patients?.toLocaleString()}+ patients
                </span>
                <span className="flex items-center gap-1">
                  <FiClock /> {doctor.experience}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-3 flex-shrink-0">
              <div className="bg-white rounded-2xl px-6 py-4 text-center">
                <p className="text-xs text-slate-400">Consultation Fee</p>
                <p className="font-heading text-3xl font-bold text-primary-600">৳{doctor.fee}</p>
              </div>
              <button
                onClick={handleBook}
                className="btn-accent flex items-center gap-2 w-full justify-center"
              >
                <FiCalendar /> Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-slate-800 mb-3">About</h2>
              <p className="text-slate-600 leading-relaxed">{doctor.description}</p>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <FaHospital className="text-primary-500" />,        label: 'Hospital',       value: doctor.hospital },
                { icon: <FiMapPin className="text-primary-500" />,          label: 'Location',       value: doctor.location },
                { icon: <FaGraduationCap className="text-primary-500" />,   label: 'Education',      value: doctor.education },
                { icon: <FiClock className="text-primary-500" />,           label: 'Experience',     value: doctor.experience },
                { icon: <FaLanguage className="text-primary-500" />,        label: 'Languages',      value: doctor.languages?.join(', ') },
                { icon: <FiUsers className="text-primary-500" />,           label: 'Total Patients', value: `${doctor.patients?.toLocaleString()}+` },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-xl p-4 shadow-sm flex items-start gap-3"
                >
                  <div className="mt-0.5 flex-shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                    <p className="text-sm text-slate-700 font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Reviews */}
            <ReviewSection doctorId={doctorId} doctorName={doctor.name} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Availability */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FiClock className="text-primary-500" /> Available Hours
              </h3>
              <div className="space-y-2">
                {doctor.availability?.map((slot) => (
                  <div
                    key={slot}
                    className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3"
                  >
                    <FiCheckCircle className="text-green-500 flex-shrink-0" size={15} />
                    <span className="text-sm font-medium text-green-800">{slot}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Book CTA */}
            <div className="bg-gradient-to-br from-primary-600 to-teal-600 rounded-2xl p-6 text-white text-center">
              <FiCalendar size={32} className="mx-auto mb-3 opacity-80" />
              <h3 className="font-heading text-lg font-bold mb-2">Ready to Book?</h3>
              <p className="text-white/70 text-sm mb-4">
                Book your appointment with {doctor.name.split(' ').slice(0, 2).join(' ')} today.
              </p>
              <button
                onClick={handleBook}
                className="w-full bg-white text-primary-700 font-bold py-3 rounded-xl hover:bg-primary-50 transition-colors"
              >
                Book Now – ৳{doctor.fee}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <BookingModal doctor={doctor} onClose={() => setShowModal(false)} />
      )}
    </>
  );
};

export default DoctorDetails;
