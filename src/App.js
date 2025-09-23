import { useEffect, useState } from "react";
import "./style.css";

export default function App() {
  const [countryData, setCountryData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch countries");
        }
        return res.json();
      })
      .then((data) => {
        setCountryData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching countries:", error);
        setError("Unable to load countries");
        setLoading(false);
      });
  }, []);

  const filteredCountries = countryData.filter((country) =>
    (country?.common || country?.name?.common || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <h2>Countries Search</h2>
      <input
        type="text"
        placeholder="Search for countries..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="searchBar"
      />

      {loading && <p>Loading countries...</p>}
      {error && <p className="error">{error}</p>}

      <div className="countriesGrid">
        {filteredCountries.map((country, index) => (
          <div key={index} className="countryCard">
            <img
              src={country.png || country.flags?.png}
              alt={country.common || country.name?.common}
            />
            <p>{country.common || country.name?.common}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
