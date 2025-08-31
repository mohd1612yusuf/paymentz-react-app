import Bill from "./components/Bill";
import Business from "./components/Business";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PaymentMethod from "./components/PaymentMethod";
import ScrollTop from "./components/ScrollTop";
import ServiceCard from "./components/ServiceCard";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import ScrollAnimations from "./components/ScrollAnimations";

const App = () => {
  return (
    <div className="app">
      <ScrollAnimations />
      <Navbar />
      <ScrollTop />
      <div className="container">
        <Hero />
        <div className="stats-container">
          <Stats number="3800" title="ACTIVE USER" />
          <Stats number="230" title="TRUSTED BY COMPANY" />
          <Stats number="$230M" title="TRANSACTION" />
        </div>
        <Business />
        <Bill />
        <PaymentMethod />
        <Testimonials />
        <ServiceCard />
        <Footer />
      </div>
    </div>
  );
};

export default App;
