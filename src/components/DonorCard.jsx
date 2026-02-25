function DonorCard({ donor, requested, setRequested }) {
  return (
    <div className="border rounded-xl p-5 shadow-md hover:shadow-xl transition transform hover:-translate-y-1 bg-white">
      <h2 className="font-bold text-lg mb-2">{donor.name}</h2>

      <p className="mb-1">
        Blood:{" "}
        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full">
          {donor.bloodGroup}
        </span>
      </p>

      <p className="mb-1">City: {donor.city}</p>

      <p className="mb-3">
        Status:{" "}
        <span
          className={`font-semibold ${
            donor.available ? "text-green-600" : "text-red-500"
          }`}
        >
          {donor.available ? "Available" : "Not Available"}
        </span>
      </p>

      <button
        onClick={() =>
          setRequested((prev) => ({ ...prev, [donor.id]: true }))
        }
        disabled={!donor.available || requested[donor.id]}
        className={`w-full px-3 py-2 rounded text-white font-medium transition ${
          requested[donor.id]
            ? "bg-green-500 cursor-not-allowed"
            : donor.available
            ? "bg-blue-500 hover:bg-blue-600"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        {requested[donor.id] ? "Request Sent ✅" : "Request Help"}
      </button>
    </div>
  );
}

export default DonorCard;