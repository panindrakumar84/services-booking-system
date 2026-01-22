import { getBookingEvents } from "@/lib/api";
import { useEffect } from "react";

const BookingEventsModal = ({ bookingId, events, setEvents, onClose }) => {
  useEffect(() => {
    const loadEvents = async () => {
      const res = await getBookingEvents(bookingId);
      setEvents(res.data);
    };
    loadEvents();
  }, [bookingId]);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[500px] space-y-4">
        <h3 className="text-lg font-medium">Booking Events</h3>

        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {events.length === 0
            ? "No events"
            : events.map((event) => (
                <div key={event.id} className="border p-2 rounded text-sm">
                  <p>
                    <b>{event.old_status}</b> → <b>{event.new_status}</b>
                  </p>
                  <p className="text-gray-500">
                    {event.change_by} — {event.notes}
                  </p>
                </div>
              ))}
        </div>

        <div className="text-right">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default BookingEventsModal;
