import { useEffect, useRef } from "react"

function SearchBar({ onSearch }) {

  const inputRef = useRef(null)
  const debounceRef = useRef(null)

  // Auto focus
  useEffect(() => {
    inputRef.current.focus()
  }, [])

  const handleChange = (e) => {
    const value = e.target.value

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      onSearch(value)
    }, 500)
  }

  return (
    <div className="max-w-md mx-auto mb-6 px-4">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search country..."
        onChange={handleChange}
        className="w-full border p-2 rounded shadow-sm"
      />
    </div>
  )
}

export default SearchBar