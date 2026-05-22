import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FiStar } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Rahim Uddin',
    role: 'Software Engineer',
    avatar: 'https://randomuser.me/api/portraits/men/11.jpg',
    rating: 5,
    text: 'DocAppoint made booking my cardiologist appointment incredibly easy. I got a confirmed slot within minutes and the doctor was excellent. Highly recommended!',
    doctor: 'Dr. Ayesha Rahman',
  },
  {
    id: 2,
    name: 'Sadia Islam',
    role: 'Teacher',
    avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
    rating: 5,
    text: 'I was nervous about online booking but the process was so smooth. The dashboard lets me manage everything in one place. Best healthcare platform in Bangladesh.',
    doctor: 'Dr. Fatima Begum',
  },
  {
    id: 3,
    name: 'Kamal Hossain',
    role: 'Business Owner',
    avatar: 'https://randomuser.me/api/portraits/men/13.jpg',
    rating: 5,
    text: 'Found the perfect neurologist and got an appointment the next day. The fee structure is transparent and the doctors are genuinely top-notch.',
    doctor: 'Dr. Karim Hassan',
  },
  {
    id: 4,
    name: 'Nasrin Akter',
    role: 'Homemaker',
    avatar: 'https://randomuser.me/api/portraits/women/14.jpg',
    rating: 5,
    text: 'My whole family uses DocAppoint now. The pediatrician we found through this platform is absolutely wonderful with children. Cannot thank DocAppoint enough.',
    doctor: 'Dr. Rahim Chowdhury',
  },
  {
    id: 5,
    name: 'Ariful Islam',
    role: 'Student',
    avatar: 'https://randomuser.me/api/portraits/men/15.jpg',
    rating: 4,
    text: 'Affordable, fast, and reliable. I booked an appointment with a dermatologist and was seen the same week. The online management system is very intuitive.',
    doctor: 'Dr. Nasrin Sultana',
  },
];

const StarRow = ({ count }) => (
  <div className="flex gap-0.5">
    {[1,2,3,4,5].map(i => (
      <FiStar key={i} size={14} className={i <= count ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'} />
    ))}
  </div>
);

const Testimonials = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="inline-block text-teal-600 bg-teal-50 border border-teal-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          Patient Reviews
        </span>
        <h2 className="section-title">What Our Patients Say</h2>
        <p className="text-slate-500 mt-3 max-w-xl mx-auto">
          Real experiences from patients who found the right care through DocAppoint.
        </p>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        spaceBetween={24}
        breakpoints={{
          640:  { slidesPerView: 1 },
          768:  { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {testimonials.map(t => (
          <SwiperSlide key={t.id}>
            <div className="bg-[#F8FDFF] border border-primary-100 rounded-2xl p-6 h-full flex flex-col hover:shadow-lg transition-shadow">
              <FaQuoteLeft className="text-primary-200 text-3xl mb-4" />
              <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
              <div>
                <StarRow count={t.rating} />
                <p className="text-xs text-teal-600 font-medium mt-1 mb-3">Seen by {t.doctor}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full ring-2 ring-primary-100 object-cover"
                    onError={e => e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0B6E8F&color=fff`}
                  />
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default Testimonials;
