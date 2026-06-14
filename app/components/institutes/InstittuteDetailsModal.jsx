
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, User2, Phone, Mail, MapPin } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function InstituteDetailsModal({ item, onClose }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            className="w-full max-w-4xl rounded-2xl overflow-hidden bg-white"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#4A0E10] via-[#88181C] to-[#A55155] text-white flex items-center justify-between">
              <div>
                <h3 className="font-[Monterch_Serif] text-xl">{item.name}</h3>
                <p className="text-sm font-[Open_Sans] text-white/90">{item.city} • {item.type}</p>
              </div>
              <button onClick={onClose} className="p-2 rounded hover:bg-white/10">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="grid md:grid-cols-2 gap-0">
              {/* Photos */}
              <div className="p-4">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  className="rounded-lg overflow-hidden"
                >
                  {(item.photos?.length ? item.photos : ["/images/inst/placeholder.jpg"]).map((src, i) => (
                    <SwiperSlide key={i}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`${item.name} photo ${i+1}`} className="w-full h-60 object-cover" />
                    </SwiperSlide>
                  ))}
                </Swiper>

                <div className="mt-4 space-y-1 text-sm font-[Open_Sans]">
                  <div className="flex items-center gap-2 text-[#4A0E10]"><User2 className="w-4 h-4" /> Principal: <span className="font-medium">{item.principal}</span></div>
                  <div className="flex items-center gap-2 text-[#4A0E10]"><Phone className="w-4 h-4" /> {item.contact?.phone}</div>
                  <div className="flex items-center gap-2 text-[#A55155]"><Mail className="w-4 h-4" /> {item.contact?.email}</div>
                  {item.website && (
                    <a href={item.website} target="_blank" className="inline-flex items-center gap-2 text-[#88181C] hover:underline">
                      Visit Website <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Map */}
              <div className="p-4 border-t md:border-t-0 md:border-l border-[#88181C]/15">
                <div className="flex items-center gap-2 text-[#4A0E10] mb-2">
                  <MapPin className="w-4 h-4" /> <span className="font-[Rubik]">Location</span>
                </div>
                <div className="rounded-lg overflow-hidden h-64">
                  {/* simple map iframe fallback to keep modal light; can swap for Leaflet if you prefer */}
                  <iframe
                    title="map"
                    src={`https://maps.google.com/maps?q=${item.coords?.lat},${item.coords?.lng}&z=14&output=embed`}
                    className="w-full h-full"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3">
                  <div className="text-xs text-[#4A0E10]/70 font-[Open_Sans]">
                    Coordinates: {item.coords?.lat}, {item.coords?.lng}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 bg-[#4A0E10]/5 flex flex-wrap items-center justify-between">
              <div className="text-xs font-[Open_Sans] text-[#4A0E10]/70">
                Programs: {item.programs?.join(", ")}
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-md font-[Rubik] bg-[#88181C] text-white hover:bg-[#4A0E10]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
