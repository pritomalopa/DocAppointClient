import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMapPin, FiClock, FiStar, FiUsers } from 'react-icons/fi';
import { FaHospital } from 'react-icons/fa';

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? 'star-filled' : 'star-empty'}>★</span>
      ))}
      <span className="ml-1 text-sm font-semibold text-slate-700">{rating.toFixed(1)}</span>
    </div>
  );
};

const DoctorCard = ({ doctor }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const id = doctor._id || doctor.id;

  const handleViewDetails = () => {
    if (user) {
      navigate(`/doctor/${id}`);
    } else {
      navigate('/login', { state: { from: { pathname: `/doctor/${id}` } } });
    }
  };

  return (
    <div className="card hover-lift flex flex-col h-full group">
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=0B6E8F&color=fff&size=300`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {/* Specialty badge */}
        <span className="absolute top-3 left-3 badge bg-teal-500/90 text-white text-xs">
          {doctor.specialty}
        </span>
        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
          <FiStar className="text-yellow-500 fill-yellow-500" size={13} />
          <span className="text-xs font-bold text-slate-800">{doctor.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-bold text-slate-800 group-hover:text-primary-600 transition-colors">
          {doctor.name}
        </h3>
        <p className="text-sm text-slate-500 mb-3">{doctor.education}</p>

        <div className="space-y-2 mb-4 flex-1">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FaHospital className="text-primary-400 flex-shrink-0" size={13} />
            <span className="truncate">{doctor.hospital}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiMapPin className="text-primary-400 flex-shrink-0" size={13} />
            <span>{doctor.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiClock className="text-primary-400 flex-shrink-0" size={13} />
            <span>{doctor.experience} experience</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiUsers className="text-primary-400 flex-shrink-0" size={13} />
            <span>{doctor.patients?.toLocaleString()}+ patients</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <span className="text-xs text-slate-400">Consultation Fee</span>
            <p className="font-bold text-primary-600 text-lg">৳{doctor.fee}</p>
          </div>
          <button
            onClick={handleViewDetails}
            className="btn-primary text-sm py-2.5 px-5"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
