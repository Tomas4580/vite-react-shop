import { useFilters } from "../hooks/useFilters.js"
import { IconSearch } from "./Icons.jsx"
import "./SearchBar.css"

export function SearchBar () {
  const { filters, setFilters } = useFilters()
  
  const handleChangeTitle = (event) => {
    setFilters(prev => ({
      ...prev,
      search: event.target.value
    }))
  }
  return (
    <div className="input-wrapper">
      <span className="search-icon"><IconSearch/></span>
      <input
        type="text"
        placeholder="Lavandina, Detergente..."
        value={filters.search}
        onChange={handleChangeTitle}
      />
    </div>
  )
}
