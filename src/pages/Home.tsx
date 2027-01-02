import Hero from '../components/Hero';
import Services from '../components/Services';
import Experience from '../components/Experience';
import Testimonials from '../components/Testimonials';
import BlogSection from '../components/BlogSection';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Experience />
      <Testimonials />
      <BlogSection />
      <Certifications />
      <Contact />
    </>
  );
}
