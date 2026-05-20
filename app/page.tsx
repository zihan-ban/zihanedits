import Loader from '@/components/Loader';
import Background from '@/components/Background';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Services from '@/components/Services';
import WhyMe from '@/components/WhyMe';
import About from '@/components/About';
import Proof from '@/components/Proof';
import Process from '@/components/Process';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';

export default function Page() {
  return (
    <>
      <a href="#top" className="skip-link">Skip to content</a>
      <Loader />
      <Background />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <WhyMe />
        <About />
        <Proof />
        <Process />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
