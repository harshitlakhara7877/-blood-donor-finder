import { useState, useEffect } from "react";
import Filter from "./components/Filter";
import DonorList from "./components/DonorList";
import Loader from "./components/Loader";

function App() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("All");
  const [searchCity, setSearchCity] = useState("");
  const [loading, setLoading] = useState(true);
  const [requested, setRequested] = useState({});

  const bloodGroups = ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"];

  // Fetch data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((user) => ({
          id: user.id,
          name: user.name,
          city: user.address.city,
          bloodGroup:
            bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
          available: Math.random() > 0.3,
        }));

        setDonors(mapped);
        setFilteredDonors(mapped);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter logic
  useEffect(() => {
    let updated = donors;

    if (bloodGroup !== "All") {
      updated = updated.filter((d) => d.bloodGroup === bloodGroup);
    }

    if (searchCity.trim() !== "") {
      updated = updated.filter((d) =>
        d.city.toLowerCase().includes(searchCity.toLowerCase())
      );
    }

    updated = [...updated].sort((a, b) => b.available - a.available);

    setFilteredDonors(updated);
  }, [bloodGroup, searchCity, donors]);

  if (loading) return <Loader />;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-6">
         Blood Donor Finder
      </h1>

      <Filter
        bloodGroup={bloodGroup}
        setBloodGroup={setBloodGroup}
        searchCity={searchCity}
        setSearchCity={setSearchCity}
        bloodGroups={bloodGroups}
      />

      <p className="mb-6 text-lg font-medium">
        Total Available Donors:{" "}
        <span className="text-green-600">
          {filteredDonors.filter((d) => d.available).length}
        </span>
      </p>

      <DonorList
        donors={filteredDonors}
        requested={requested}
        setRequested={setRequested}
      />
    </div>
  );
}

export default App;