import { Filters } from "./Filters.jsx"
import { SearchBar } from "./SearchBar.jsx"
import "./Header.css"

export function Header () {
  return (
    <nav className="navbar">
      <h1 className="logo">Siempre Limpio</h1>
      <ul className="navbar-center">
        <li>
          <SearchBar />
        </li>
        <li>
          <Filters />
        </li>
      </ul>
    </nav>
  )
}