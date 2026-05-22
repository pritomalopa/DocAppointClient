import { Helmet } from 'react-helmet-async';
import HeroBanner from './HeroBanner';
import TopDoctors from './TopDoctors';
import HowItWorks from './HowItWorks';
import Specialties from './Specialties';
import Testimonials from './Testimonials';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>DocAppoint – Book Doctor Appointments Online in Bangladesh</title>
        <meta
          name="description"
          content="DocAppoint connects you with top-rated doctors in Bangladesh. Book appointments online easily and securely."
        />
      </Helmet>
      <HeroBanner />
      <TopDoctors />
      <HowItWorks />
      <Specialties />
      <Testimonials />
    </>
  );
};

export default Home;
