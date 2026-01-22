import BookingCard from "@/components/BookingCard";
import NewBookingModal from "@/components/NewBookingModal";
import { useCustomer } from "@/context/CustomerContext";
import { cancelCustomerBooking, getCustomersBookings } from "@/lib/api";
import React, { useEffect, useState } from "react";

const customer = () => {
  const { currentCustomer, customers, setCurrentCustomer } = useCustomer();
  const [customerBookings, setCustomerBookings] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!currentCustomer?.id) return;
    const loadCustomerBookings = async () => {
      try {
        const result = await getCustomersBookings(currentCustomer?.id);
        const bookings = result.data;
        setCustomerBookings(bookings);
        // console.log(bookings);
      } catch (error) {
        console.error(error.message);
      }
    };
    loadCustomerBookings();
  }, [currentCustomer?.id]);

  const handleCancelBooking = async (bookingId) => {
    try {
      await cancelCustomerBooking(bookingId);
      setCustomerBookings((prev) => {
        return prev.map((booking) =>
          booking.id === bookingId
            ? { ...booking, status: "canceled" }
            : booking,
        );
      });
    } catch (error) {
      console.error(error.message);
    }
  };
  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      {/* component header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <h2 className="text-lg font-medium ">Customer Bookings</h2>
        <div className="flex items-center gap-2">
          <span>Current Customer: </span>

          <select
            className="border px-2 py-1 rounded"
            value={currentCustomer?.id}
            onChange={(e) => {
              const selectedCustomer = customers.find(
                (c) => c.id === parseInt(e.target.value),
              );
              setCurrentCustomer(selectedCustomer);
            }}
          >
            {customers.map((customer) => (
              <option value={customer.id} key={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* new booking  */}
      <div className="">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setIsModalOpen(true)}
        >
          New Booking
        </button>

        {isModalOpen && (
          <NewBookingModal
            customerId={currentCustomer.id}
            onClose={() => setIsModalOpen(false)}
            onSuccess={(newBooking) =>
              setCustomerBookings((prev) => [newBooking, ...prev])
            }
          />
        )}
      </div>
      {/* customer bookings */}
      <div className="flex-1 overflow-y-auto pr-2 mt-4">
        {customerBookings?.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            onCancel={handleCancelBooking}
          />
        ))}
      </div>
    </div>
  );
};

export default customer;
