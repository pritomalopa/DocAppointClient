import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiHome, FiArrowLeft } from 'react-icons/fi';

const NotFound = () => (
  <>
    <Helmet>
      <title>404 – Page Not Found | DocAppoint</title>
    </Helmet>
    <div className="min-h-screen hero-gradient flex items-center justify-center px-4">
      <div className="text-center text-white animate-slide-up">
        {/* Animated number */}
        <div className="relative inline-block mb-6">
          <span className="font-heading text-[10rem] md:text-[14rem] font-bold leading-none opacity-10 select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-7xl md:text-8xl animate-pulse-slow">🩺</div>
          </div>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3">Page Not Found</h1>
        <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
          Oops! The page you're looking for seems to have taken a sick day. Let's get you back on track.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-7 py-3.5 rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
            <FiHome /> Go Home
          </Link>
          <button onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 border-2 border-white/30 text-white hover:border-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-xl transition-all">
            <FiArrowLeft /> Go Back
          </button>
        </div>
      </div>
    </div>
  </>
);

export default NotFound;
