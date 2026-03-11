import CountryCard from "./CountryCard"

function CountryList({ countries }) {

  if (countries.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        No countries found.
      </p>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {countries.map((country, index) => (
        <CountryCard key={index} country={country} />
      ))}
    </div>
  )
}

export default CountryList