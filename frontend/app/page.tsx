import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import HowItWorks from "@/components/HowItWorks";
import Destinations from "@/components/Destinations";
import WhyUs from "@/components/WhyUs";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollObserver from "@/components/ScrollObserver";
import TelegramButton from "@/components/TelegramButton";

export default function Home() {
  return (
    <>
      <ScrollObserver />
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <Fleet />
        <HowItWorks />
        <Destinations />
        <WhyUs />
        <BookingForm />
        <Contact />
      </main>
      <Footer />
      <TelegramButton />
    </>
  );
}
