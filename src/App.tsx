import { useState } from 'react';
import type { Vehicle, VehicleCategory } from './data/vehicles';
import { Navbar } from './components/Navbar';
import { Hero, type SearchCriteria } from './components/Hero';
import { FleetSection } from './components/FleetSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OffersSection } from './components/OffersSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [fleetCategory, setFleetCategory] = useState<VehicleCategory | 'All'>('All');
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    pickupLocation: '',
    startDate: '',
    returnDate: '',
    category: 'All',
  });

  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingVehicle, setBookingVehicle] = useState<Vehicle | null>(null);

  const handleSearchFleet = (criteria: SearchCriteria) => {
    setSearchCriteria(criteria);
    setFleetCategory(criteria.category);
    const fleetEl = document.getElementById('fleet');
    if (fleetEl) {
      fleetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openBookingModal = (vehicle?: Vehicle | null) => {
    setBookingVehicle(vehicle ?? null);
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar onOpenBooking={() => openBookingModal(null)} />

      <main>
        <Hero
          onSearchFleet={handleSearchFleet}
          onOpenBooking={() => openBookingModal(null)}
        />
        <FleetSection
          selectedCategory={fleetCategory}
          onCategoryChange={setFleetCategory}
          onViewDetails={(car) => setDetailVehicle(car)}
          onBookVehicle={(car) => openBookingModal(car)}
        />
        <ServicesSection />
        <WhyChooseUsSection />
        <HowItWorksSection />
        <OffersSection />
        <AboutSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection onOpenBooking={() => openBookingModal(null)} />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <VehicleDetailModal
        vehicle={detailVehicle}
        onClose={() => setDetailVehicle(null)}
        onBookNow={(car) => openBookingModal(car)}
      />

      {bookingOpen && (
        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialVehicle={bookingVehicle}
          initialPickupLocation={searchCriteria.pickupLocation}
          initialStartDate={searchCriteria.startDate}
          initialReturnDate={searchCriteria.returnDate}
        />
      )}
    </>
  );
}

export default App;
