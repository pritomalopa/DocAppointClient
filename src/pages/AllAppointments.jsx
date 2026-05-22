import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import DoctorCard from '../components/DoctorCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const specialties = [
  'All',
  'Cardiologist',
  'Neurologist',
  'Gynecologist',
  'Orthopedic Surgeon',
  'Dermatologist',
  'Pediatrician',
  'Ophthalmologist',
  'Psychiatrist',
];

const sortOptions = [
  { value: 'rating',     label: 'Top Rated' },
  { value: 'fee-asc',   label: 'Fee: Low to High' },
  { value: 'fee-desc',  label: 'Fee: High to Low' },
  { value: 'experience',label: 'Most Experienced' },
];

const AllAppointments = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [specialty,   setSpecialty]   = useState(searchParams.get('specialty') || 'All');
  const [sort,        setSort]        = useState(searchParams.get('sort') || 'rating');

  const fetchDoctors = useCallback(async (s, sp, so) => {
    setLoading(true);
    try {
      const params = {};
      if (s)                  params.search    = s;
      if (sp && sp !== 'All') params.specialty = sp;
      if (so)                 params.sort      = so;
      const { data } = await axios.get(`${API_URL}/api/doctors`, { params });
      setDoctors(data);
    } catch {
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const s  = searchParams.get('search')    || '';
    const sp = searchParams.get('specialty') || 'All';
    const so = searchParams.get('sort')      || 'rating';
    setSearchInput(s);
    setSpecialty(sp);
    setSort(so);
    fetchDoctors(s, sp, so);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyFilters = (s = searchInput, sp = specialty, so = sort) => {
    const p = {};
    if (s)            p.search    = s;
    if (sp !== 'All') p.specialty = sp;
    if (so)           p.sort      = so;
    setSearchParams(p);
    fetchDoctors(s, sp, so);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    applyFilters();
  };

  const clearFilters = () => {
    setSearchInput('');
    setSpecialty('All');
    setSort('rating');
    setSearchParams({});
    fetchDoctors('', 'All', 'rating');
  };

  const hasFilters = searchInput || specialty !== 'All' || sort !== 'rating';

  return (
    <>
      <Helmet>
        <title>All Appointments – DocAppoint</title>
        <meta
          name="description"
          content="Browse all available doctors and book your appointment online."
        />
      </Helmet>

      {/* Hero bar */}
      <div className="hero-gradient pt-28 pb-16 text-white text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold mb-3">Find Your Doctor</h1>
        <p className="text-white/75 text-lg max-w-lg mx-auto">
          Browse specialist doctors and book your appointment online
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Filters card */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-10 -mt-8 relative z-10">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            {/* Search input */}
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by doctor name, specialty, hospital..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input-field pl-11"
              />
            </div>

            {/* Specialty */}
            <select
              value={specialty}
              onChange={(e) => {
                setSpecialty(e.target.value);
                applyFilters(searchInput, e.target.value, sort);
              }}
              className="input-field md:w-52"
            >
              {specialties.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Specialties' : s}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                applyFilters(searchInput, specialty, e.target.value);
              }}
              className="input-field md:w-48"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="btn-primary whitespace-nowrap flex items-center gap-2"
            >
              <FiFilter size={16} /> Search
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 whitespace-nowrap px-2 transition-colors"
              >
                <FiX size={16} /> Clear
              </button>
            )}
          </form>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-600 font-medium">
            {loading
              ? 'Fetching doctors...'
              : `${doctors.length} doctor${doctors.length !== 1 ? 's' : ''} found`}
          </p>
          {hasFilters && (
            <div className="flex flex-wrap gap-2">
              {searchInput && (
                <span className="badge bg-primary-50 text-primary-600 text-xs">
                  Search: &quot;{searchInput}&quot;
                </span>
              )}
              {specialty !== 'All' && (
                <span className="badge bg-teal-50 text-teal-600 text-xs">{specialty}</span>
              )}
            </div>
          )}
        </div>

        {/* Doctor grid */}
        {loading ? (
          <LoadingSpinner />
        ) : doctors.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-heading text-2xl text-slate-700 mb-2">No doctors found</h3>
            <p className="text-slate-400 mb-6">
              Try different search terms or clear the filters
            </p>
            <button onClick={clearFilters} className="btn-outline">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {doctors.map((doc) => (
              <DoctorCard key={doc._id || doc.id} doctor={doc} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AllAppointments;
