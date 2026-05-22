import { FiSearch, FiCalendar, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const steps = [
  {
    icon: <FiSearch size={28} />,
    num: '01',
    title: 'Find Your Doctor',
    desc: 'Search by specialty, name, or location. Browse verified profiles with ratings and reviews from real patients.',
    color: 'from-primary-500 to-primary-600',
    shadow: 'shadow-primary-200',
  },
  {
    icon: <FiCalendar size={28} />,
    num: '02',
    title: 'Book an Appointment',
    desc: 'Select your preferred date and time slot. Fill in your details — the whole process takes less than 2 minutes.',
    color: 'from-teal-500 to-teal-600',
    shadow: 'shadow-teal-200',
  },
  {
    icon: <FiCheckCircle size={28} />,
    num: '03',
    title: 'Get Confirmed Care',
    desc: 'Receive instant confirmation. Manage your appointments from your dashboard anytime, anywhere.',
    color: 'from-emerald-500 to-emerald-600',
    shadow: 'shadow-emerald-200',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-primary-600 bg-primary-50 border border-primary-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Simple Process
          </span>
          <h2 className="section-title">How DocAppoint Works</h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Getting the right care has never been simpler. Three easy steps to your next appointment.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-20 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-primary-200 via-teal-200 to-emerald-200" />

          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center text-center group">
              {/* Icon circle */}
              <div
                className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-6 shadow-xl ${step.shadow} group-hover:scale-110 transition-transform duration-300`}
              >
                {step.icon}
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-white border-2 border-current rounded-full flex items-center justify-center text-xs font-bold text-slate-700">
                  {i + 1}
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{step.desc}</p>

              {/* Arrow (mobile) */}
              {i < steps.length - 1 && (
                <div className="md:hidden mt-6 text-slate-300">
                  <FiArrowRight size={24} className="rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
