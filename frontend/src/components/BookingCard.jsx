import { cancelCustomerBooking } from "@/lib/api";
import React from "react";

const BookingCard = ({ booking, onCancel }) => {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm space-y-3">
      {/* Service + Status */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold capitalize">
          {booking.service_type} service
        </h3>

        <span
          className={`text-sm px-2 py-1 rounded-full ${
            booking.status === "canceled"
              ? "bg-red-100 text-red-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {booking.status}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600">{booking.description}</p>

      {/* Address */}
      <p className="text-sm text-gray-500">📍 {booking.address}</p>

      {/* Meta info */}
      <div className="grid grid-cols-2 justify-between text-sm text-gray-500 gap-y-1">
        <div>
          <span className="font-medium">Scheduled:</span>{" "}
          {new Date(booking.scheduled_time).toLocaleString()}
        </div>
        {!["canceled", "completed", "in_progress"].includes(booking.status) && (
          <button
            disabled={booking.status === "completed"}
            className="text-sm text-white px-2 py-2 rounded-full bg-red-500 w-fit"
            onClick={() => onCancel(booking.id)}
          >
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
