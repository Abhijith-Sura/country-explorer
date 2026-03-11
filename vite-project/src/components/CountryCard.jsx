function CountryCard({ country }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col h-full group">
      <div className="overflow-hidden h-40 bg-gray-100">
        <img
          src={country.flags?.png}
          alt={country.name?.common}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-1 truncate">{country.name?.common}</h2>
          <span className="inline-block bg-indigo-500 text-white text-xs font-medium rounded px-3 py-1 mb-2">{country.region}</span>
          <p className="text-sm text-gray-600 mb-1">Capital: <span className="font-medium text-gray-800">{country.capital?.[0] || "N/A"}</span></p>
          <p className="text-sm text-gray-600 mb-1">Population: <span className="font-medium text-gray-800">{country.population?.toLocaleString()}</span></p>
        </div>
      </div>
    </div>
  )
}

export default CountryCard