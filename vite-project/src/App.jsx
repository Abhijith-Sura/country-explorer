import { useEffect, useState } from "react"
import SearchBar from "./components/SearchBar"
import CountryList from "./components/CountryList"

function App() {

  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState("")

  // Fetch all countries
  useEffect(() => {
    fetchCountries()
  }, [])

  // Fetch function
  const fetchCountries = async (searchQuery = "") => {
    try {
      setLoading(true)
      setError(null)

      const url = searchQuery
        ? `https://restcountries.com/v3.1/name/${searchQuery}`
        : `https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags`

      const res = await fetch(url)

      if (!res.ok) {
        throw new Error("Failed to fetch countries")
      }

      const data = await res.json()
      setCountries(data)

    } catch (err) {
      setError(err.message)
      setCountries([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value) => {
    setQuery(value)
    fetchCountries(value)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center mb-6">
         Country Explorer
      </h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="text-center mt-4">Loading...</p>}

      {error && (
        <p className="text-center text-red-500 mt-4">
          {error}
        </p>
      )}

      {!loading && !error && (
        <CountryList countries={countries} />
      )}

    </div>
  )
}

export default App