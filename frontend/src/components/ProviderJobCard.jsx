const ProviderJobCard = ({ job, onAccept, onReject, onComplete }) => {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm space-y-3">
      {/* Service + Status */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold capitalize">{job.service_type}</h3>

        <span
          className={`text-xs px-2 py-1 rounded-full ${
            job.status === "in_progress"
              ? "bg-blue-100 text-blue-700"
              : job.status === "completed"
                ? "bg-green-100 text-green-700"
                : job.status === "rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
          }`}
        >
          {job.status.replace("_", " ")}
        </span>
      </div>

      <p className="text-sm text-gray-600">{job.description}</p>
      <p className="text-sm text-gray-500">📍 {job.address}</p>
      <p className="text-sm text-gray-500">
        🕒 {new Date(job.scheduled_time).toLocaleString()}
      </p>

      {/* ACTIONS */}
      <div className="flex gap-2 pt-2">
        {(job.status === "assigned" || job.status === "pending") && (
          <>
            <button
              className="bg-green-600 text-white px-3 py-1 rounded"
              onClick={() => onAccept(job.id)}
            >
              Accept
            </button>

            <button
              className="bg-red-600 text-white px-3 py-1 rounded"
              onClick={() => onReject(job.id)}
            >
              Reject
            </button>
          </>
        )}

        {job.status === "in_progress" && (
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            onClick={() => onComplete(job.id)}
          >
            Complete Job
          </button>
        )}
      </div>
    </div>
  );
};

export default ProviderJobCard;
