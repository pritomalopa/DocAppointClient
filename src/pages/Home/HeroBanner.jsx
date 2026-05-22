import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import { FaShieldAlt, FaAward, FaHospitalAlt } from 'react-icons/fa';

const slides = [
  {
    id: 1,
    badge: 'Trusted by 10,000+ Patients',
    title: 'Your Health,',
    highlight: 'Our Priority',
    subtitle:
      "Connect with Bangladesh's top-rated doctors. Book appointments online in seconds — no waiting, no hassle.",
    bg: 'from-[#042638] via-[#085070] to-[#0B6E8F]',
    cta1: { label: 'Book Appointment', to: '/appointments' },
    cta2: { label: 'Learn More', to: '#how-it-works' },
  },
  {
    id: 2,
    badge: '200+ Specialist Doctors',
    title: 'Expert Doctors,',
    highlight: 'Trusted Care',
    subtitle:
      'Browse specialists across cardiology, neurology, dermatology and more. Find the right doctor for every need.',
    bg: 'from-[#063a54] via-[#0B6E8F] to-[#0d9488]',
    cta1: { label: 'View All Doctors', to: '/appointments' },
    cta2: { label: 'Register Now', to: '/register' },
  },
  {
    id: 3,
    badge: 'Secure & Private',
    title: 'Book Smarter,',
    highlight: 'Heal Faster',
    subtitle:
      'Manage your appointments, view your history, and update your profile — all in one secure dashboard.',
    bg: 'from-[#042638] via-[#0d9488] to-[#0B6E8F]',
    cta1: { label: 'Get Started', to: '/register' },
    cta2: { label: 'Login', to: '/login' },
  },
];

const quickStats = [
  { icon: <FaHospitalAlt />, value: '50+', label: 'Hospitals' },
  { icon: <FaAward />, value: '200+', label: 'Specialists' },
  { icon: <FaShieldAlt />, value: '10K+', label: 'Happy Patients' },
];

const HeroBanner = () => {
  return (
    <section className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`relative min-h-screen bg-gradient-to-br ${slide.bg} flex items-center overflow-hidden`}>
              {/* Decorative circles */}
              <div className="absolute top-1/4 -right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-20 w-80 h-80 bg-sky-300/10 rounded-full blur-3xl" />

              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                  backgroundSize: '50px 50px',
                }}
              />

              {/* Content */}
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-400/30 text-teal-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                    <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                    {slide.badge}
                  </span>

                  <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
                    {slide.title}
                    <br />
                    <span className="text-teal-400">{slide.highlight}</span>
                  </h1>

                  <p className="text-lg text-white/75 mb-8 max-w-xl leading-relaxed">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <Link
                      to={slide.cta1.to}
                      className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg hover:-translate-y-0.5"
                    >
                      <FiCalendar /> {slide.cta1.label} <FiArrowRight />
                    </Link>
                    <Link
                      to={slide.cta2.to}
                      className="inline-flex items-center gap-2 border-2 border-white/30 text-white hover:border-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-xl transition-all"
                    >
                      {slide.cta2.label}
                    </Link>
                  </div>

                  {/* Quick stats */}
                  <div className="mt-14 flex gap-10">
                    {quickStats.map((stat) => (
                      <div key={stat.label} className="text-center">
                        <div className="text-teal-400 text-xl mb-1 flex justify-center">{stat.icon}</div>
                        <div className="font-heading text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-xs text-white/60">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroBanner;
