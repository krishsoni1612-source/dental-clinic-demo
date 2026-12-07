import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { Services } from "@/components/Services";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";
import { AboutDoctor } from "@/components/AboutDoctor";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AppointmentForm } from "@/components/AppointmentForm";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Services />
        <BeforeAfterGallery />
        <AboutDoctor />
        <WhyChooseUs />
        <Testimonials />
        <FaqAccordion />
        <AppointmentForm />
        <LocationSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
