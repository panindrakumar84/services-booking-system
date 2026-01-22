import { useState } from "react";

const NewBookingModal = ({ customerId, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    serviceType: "cleaning",
    description: "",
    scheduledTime: "",
    address: "",
  });

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId,
          serviceType: form.serviceType,
          description: form.description,
          scheduledTime: form.scheduledTime,
          address: form.address,
        }),
      });

      const result = await res.json();
      onSuccess(result.data); // 👈 push new booking to list
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[400px] space-y-3">
        <h2 className="text-lg font-semibold">New Booking</h2>

        <select
          className="border w-full p-2"
          onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
        >
          <option value="cleaning">Cleaning</option>
          <option value="plumbing">Plumbing</option>
          <option value="civil">Civil</option>
        </select>

        <input
          className="border w-full p-2"
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="datetime-local"
          className="border w-full p-2"
          onChange={(e) => setForm({ ...form, scheduledTime: e.target.value })}
        />

        <input
          className="border w-full p-2"
          placeholder="Address"
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            onClick={handleSubmit}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewBookingModal;
