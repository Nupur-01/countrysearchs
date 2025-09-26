import { useEffect, useState } from "react";
import "./style.css";

const ENDPOINT =
  "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";

export default function App() {
  const [countryData, setCountryData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("[App] fetching countries from:", ENDPOINT);

    fetch(ENDPOINT, { method: "GET", mode: "cors", cache: "no-store" })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch countries: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        const normalized = (data || []).map((c, i) => {
          // Support different shapes returned by various APIs
          const common =
            (c && (c?.name?.common || c?.common || c?.commonName)) || `Country ${i}`;
          const png = (c && (c?.flags?.png || c?.png || c?.flag)) || "";
          return { original: c, common, png };
        });

        console.log(`[App] fetched countries count: ${normalized.length}`);
        setCountryData(normalized);
        setLoading(false);
      })
      .catch((err) => {
        console.error("[App] Error fetching countries:", err);
        setError("Unable to load countries");
        setLoading(false);
      });
  }, []);

  const filteredCountries = countryData.filter((country) =>
    (country.common || "").toLowerCase().includes(searchTerm.toLowerCase())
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
          <div
            key={`${country.common}-${index}`}
            className="countryCard"
            data-cy="country-card"
          >
            {country.png ? (
              <img
                src={country.png}
                alt={country.common || "country flag"}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : null}
            <h2>{country.common || "Unknown"}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
// import { useEffect, useState } from "react";
// import "./style.css";

// export default function App() {
//   const [countryData, setCountryData] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch(
//       "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
//     )
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Failed to fetch countries");
//         }
//         return res.json();
//       })
//       .then((data) => {
//         setCountryData(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.error("Error fetching countries:", error);
//         setError("Unable to load countries");
//         setLoading(false);
//       });
//   }, []);

//   const filteredCountries = countryData.filter((country) =>
//     (country?.common || country?.name?.common || "")
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="app">
//       <h2>Countries Search</h2>
//       <input
//         type="text"
//         placeholder="Search for countries..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         className="searchBar"
//       />

//       {loading && <p>Loading countries...</p>}
//       {error && <p className="error">{error}</p>}

//       <div className="countriesGrid">
//         {filteredCountries.map((country, index) => (
//           <div key={index} className="countryCard">
//             <img
//               src={country.png || country.flags?.png}
//               alt={country.common || country.name?.common}
//             />
//             <p>{country.common || country.name?.common}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
