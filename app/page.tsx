import Loader from '@/components/Loader';
import Background from '@/components/Background';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import LongForm from '@/components/LongForm';
import DesignWork from '@/components/DesignWork';
import Services from '@/components/Services';
import About from '@/components/About';
import Proof from '@/components/Proof';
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
        <LongForm />
        <DesignWork />
        <Services />
        <About />
        <Proof />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
