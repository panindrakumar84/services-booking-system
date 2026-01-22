import AdminBookingCard from "@/components/AdminBookingCard";
import BookingEventsModal from "@/components/BookingEventsModal";
import UpdateBookingModal from "@/components/UpdateBookingModa";
import { getAllBookings } from "@/lib/api";
import React, { useEffect, useState } from "react";

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showEventsModal, setShowEventsModal] = useState(false);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const result = await getAllBookings();
        setBookings(result.data);
        console.log(result.data);
      } catch (error) {
        console.error(error.message);
      }
    };
    loadBookings();
  }, []);

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      {/* admin header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h2 className="text-lg font-medium ">Customer Bookings</h2>
      </div>

      {/* bookings cards */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <AdminBookingCard
              key={booking.id}
              booking={booking}
              onUpdateClick={(b) => {
                setSelectedBooking(b);
                setShowUpdateModal(true);
              }}
              onViewEvents={(id) => {
                setSelectedBooking({ id });
                setShowEventsModal(true);
              }}
            />
          ))}
        </div>
      </div>

      {showUpdateModal && selectedBooking && (
        <UpdateBookingModal
          booking={selectedBooking}
          onClose={() => setShowUpdateModal(false)}
          onSuccess={(updated) =>
            setBookings((prev) =>
              prev.map((b) => (b.id === updated.id ? updated : b)),
            )
          }
        />
      )}

      {showEventsModal && selectedBooking && (
        <BookingEventsModal
          bookingId={selectedBooking.id}
          events={events}
          setEvents={setEvents}
          onClose={() => setShowEventsModal(false)}
        />
      )}
    </div>
  );
};

export default Admin;
