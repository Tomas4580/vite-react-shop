import "./SuggestionsSearch.css"

export function SuggestionsSearch({ results, onSelect }) {
  if (results.length === 0) return null

  return (
    <ul className="suggestions">
      {results.map(product => (
        <li
          key={product.id}
          onMouseDown={() => onSelect(product.title)}
        >
          {product.title}
        </li>
      ))}
    </ul>
  )
}
