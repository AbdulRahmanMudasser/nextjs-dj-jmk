import React from 'react';
import AccomodationHero from '../components/accomodations/AccomodationHero';
import MessHall from '../components/accomodations/MessHall';
import LivingQuarters from '../components/accomodations/LivingQuaters';
import RecreationalFacilities from '../components/accomodations/ecreationalFacilities';
import StudentTestimonials from '../components/accomodations/StudentTestimonials';
import SupportingAmenities from '../components/accomodations/SupportingAmenties';
import CallToAction from '../components/accomodations/CallToActionAccom';
export default function Accomodation() {
  return (
<div className="min-h-screen bg-white">
        <AccomodationHero />
         <MessHall />
         <RecreationalFacilities />
         <LivingQuarters />
         <StudentTestimonials />
         <SupportingAmenities />
         <CallToAction /> 
      
    </div>
  );
}
