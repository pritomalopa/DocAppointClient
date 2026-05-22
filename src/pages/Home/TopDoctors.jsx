import { useEffect, useState } from 'react';
import axios from 'axios';
import DoctorCard from '../../components/DoctorCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const TopDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/doctors/top-rated`)
      .then(({ data }) => setDoctors(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-20 bg-[#F0F9FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-teal-600 bg-teal-50 border border-teal-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ⭐ Top Rated
          </span>
          <h2 className="section-title">Our Best Doctors</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Meet our highest-rated specialists — trusted by thousands of patients across Bangladesh.
          </p>
        </div>

        {/* Cards */}
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {doctors.map((doc) => (
              <DoctorCard key={doc._id || doc.id} doctor={doc} />
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-10">
          <Link to="/appointments" className="btn-primary inline-flex items-center gap-2">
            View All Doctors <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopDoctors;
