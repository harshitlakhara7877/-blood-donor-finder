function Filter({ bloodGroup, setBloodGroup, searchCity, setSearchCity, bloodGroups }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <select
        value={bloodGroup}
        onChange={(e) => setBloodGroup(e.target.value)}
        className="border p-2 rounded w-full md:w-1/3 shadow-sm"
      >
        <option value="All">All Blood Groups</option>
        {bloodGroups.map((bg) => (
          <option key={bg} value={bg}>
            {bg}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Search by city"
        value={searchCity}
        onChange={(e) => setSearchCity(e.target.value)}
        className="border p-2 rounded w-full md:w-1/3 shadow-sm"
      />
    </div>
  );
}

export default Filter;