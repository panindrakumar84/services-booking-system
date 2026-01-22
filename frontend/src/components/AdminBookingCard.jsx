const AdminBookingCard = ({ booking, onUpdateClick, onViewEvents }) => {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm space-y-3">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold capitalize">
          {booking.service_type}
        </h3>

        <span className="text-xs px-2 py-1 rounded-full bg-gray-100">
          {booking.status}
        </span>
      </div>

      <p className="text-sm text-gray-600">{booking.description}</p>
      <p className="text-sm text-gray-500">📍 {booking.address}</p>

      <div className="flex justify-between text-sm text-gray-500">
        <span>Customer #{booking.customer_id}</span>
        <span>
          {booking.provider_id
            ? `Provider #${booking.provider_id}`
            : "Unassigned"}
        </span>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2 pt-2">
        <button
          className="border px-3 py-1 rounded text-sm"
          onClick={() => onUpdateClick(booking)}
        >
          Update
        </button>

        <button
          className="border px-3 py-1 rounded text-sm"
          onClick={() => onViewEvents(booking.id)}
        >
          View Events
        </button>
      </div>
    </div>
  );
};

export default AdminBookingCard;
