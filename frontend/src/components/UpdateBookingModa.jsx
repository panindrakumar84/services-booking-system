import { updateBooking } from "@/lib/api";
import { useState } from "react";

const UpdateBookingModal = ({ booking, onClose, onSuccess }) => {
  const [status, setStatus] = useState(booking.status);
  const [providerId, setProviderId] = useState(booking.provider_id || "");

  const handleUpdate = async () => {
    const res = await updateBooking({
      bookingId: booking.id,
      status,
      provider_id: providerId || null,
    });

    onSuccess(res.data);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[400px] space-y-4">
        <h3 className="text-lg font-medium">Update Booking</h3>

        <select
          className="border w-full p-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="assigned">Assigned</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="rejected">Rejected</option>
          <option value="canceled">Canceled</option>
        </select>

        <input
          className="border w-full p-2"
          placeholder="Provider ID (optional)"
          value={providerId}
          onChange={(e) => setProviderId(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            onClick={handleUpdate}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateBookingModal;
