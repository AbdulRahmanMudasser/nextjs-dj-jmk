"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import EventsHero from "../components/events/EventsHero";
import EventFilter from "../components/events/EventFilter";
import EventsGrid from "../components/events/EventsGrid";
import FeaturedEvent from "../components/events/FeaturedEvent";
import PastEventsGallery from "../components/events/PastEventsGallery";
import EventDetailsModal from "../components/events/EventDetailsModal";
import {
  getEventsByCategory,
  getFeaturedEvent,
  getUpcomingEvents,
} from "../data/events";

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredEvents = getEventsByCategory(activeCategory);
  const upcomingEvents = getUpcomingEvents();
  const featuredEvent = getFeaturedEvent();

  // Decide which events to show
  const eventsToShow =
    activeCategory === "All"
      ? upcomingEvents
      : filteredEvents.filter((event) =>
          upcomingEvents.some((upcoming) => upcoming.id === event.id)
        );

  // Handle modal open
  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className=" mt-28 min-h-screen bg-gradient-to-b from-[#A55155] via-[#4A0E10] to-[#0F172A] text-white">
      {/* Hero Section */}
      <EventsHero />

      {/* Featured Event */}
      <FeaturedEvent event={featuredEvent} onEventClick={handleEventClick} />

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-[Monterch_Serif]">
              Upcoming <span className="text-[#FFDADA]">Events</span>
            </h2>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto font-[Open_Sans] leading-relaxed">
              Discover and join our upcoming gatherings, competitions, and
              programs designed to inspire and unite our community.
            </p>
          </motion.div>

          {/* Category Filter */}
          <EventFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Events Grid */}
          <EventsGrid events={eventsToShow} onEventClick={handleEventClick} />
        </div>
      </section>

      {/* Past Events */}
      <PastEventsGallery onEventClick={handleEventClick} />

      {/* Call to Action */}
      <section className="py-20 bg-[#88181C]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[Monterch_Serif]">
              Stay <span className="text-[#FFDADA]">Connected</span>
            </h2>
            <p className="text-lg text-gray-100 mb-8 font-[Open_Sans] leading-relaxed">
              Subscribe to our newsletter to receive updates about upcoming
              events, exclusive opportunities, and community news.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-400 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FFDADA]"
              />
              <button className="px-8 py-3 bg-[#FFDADA] text-[#4A0E10] rounded-lg font-semibold hover:bg-[#f8bcbc] transition">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Details Modal */}
      <EventDetailsModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
