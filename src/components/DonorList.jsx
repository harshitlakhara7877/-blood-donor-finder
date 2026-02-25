import DonorCard from "./DonorCard";

function DonorList({ donors, requested, setRequested }) {
  if (donors.length === 0) {
    return <p className="text-center text-gray-500">No donors found</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {donors.map((donor) => (
        <DonorCard
          key={donor.id}
          donor={donor}
          requested={requested}
          setRequested={setRequested}
        />
      ))}
    </div>
  );
}

export default DonorList;