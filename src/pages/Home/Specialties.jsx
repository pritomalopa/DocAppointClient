import { Link } from 'react-router-dom';
import {
  FaHeartbeat, FaBrain, FaBaby, FaBone, FaEye, FaAllergies,
  FaChild, FaUserMd,
} from 'react-icons/fa';

const specialties = [
  { name: 'Cardiology',   icon: <FaHeartbeat />,  color: 'bg-rose-50 text-rose-600',    border: 'hover:border-rose-300' },
  { name: 'Neurology',    icon: <FaBrain />,       color: 'bg-purple-50 text-purple-600', border: 'hover:border-purple-300' },
  { name: 'Gynecology',   icon: <FaBaby />,        color: 'bg-pink-50 text-pink-600',    border: 'hover:border-pink-300' },
  { name: 'Orthopedics',  icon: <FaBone />,        color: 'bg-amber-50 text-amber-600',  border: 'hover:border-amber-300' },
  { name: 'Ophthalmology',icon: <FaEye />,         color: 'bg-sky-50 text-sky-600',      border: 'hover:border-sky-300' },
  { name: 'Dermatology',  icon: <FaAllergies />,   color: 'bg-orange-50 text-orange-600',border: 'hover:border-orange-300' },
  { name: 'Pediatrics',   icon: <FaChild />,       color: 'bg-green-50 text-green-600',  border: 'hover:border-green-300' },
  { name: 'Psychiatry',   icon: <FaUserMd />,      color: 'bg-indigo-50 text-indigo-600',border: 'hover:border-indigo-300' },
];

const Specialties = () => (
  <section className="py-20 bg-[#F0F9FF]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="inline-block text-teal-600 bg-teal-50 border border-teal-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Browse by Specialty
        </span>
        <h2 className="section-title">Medical Specialties</h2>
        <p className="text-slate-500 mt-3 max-w-xl mx-auto">
          Find the right specialist for your specific health needs — from routine checkups to complex conditions.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {specialties.map((spec) => (
          <Link
            key={spec.name}
            to={`/appointments?specialty=${spec.name}`}
            className={`group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl border-2 border-transparent ${spec.border} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
          >
            <div className={`w-14 h-14 rounded-xl ${spec.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
              {spec.icon}
            </div>
            <span className="text-sm font-semibold text-slate-700 text-center group-hover:text-primary-600 transition-colors">
              {spec.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Stats bar */}
      <div className="mt-16 bg-gradient-to-r from-primary-600 to-teal-600 rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
        {[
          { value: '200+', label: 'Expert Doctors' },
          { value: '10K+', label: 'Happy Patients' },
          { value: '8',    label: 'Specialties' },
          { value: '24/7', label: 'Support Available' },
        ].map((s) => (
          <div key={s.label}>
            <div className="font-heading text-3xl md:text-4xl font-bold mb-1">{s.value}</div>
            <div className="text-white/70 text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Specialties;
