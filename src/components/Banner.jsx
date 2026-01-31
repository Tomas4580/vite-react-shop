import { useEffect, useState } from 'react'
import banners from "../mocks/banners.json"
import './Banner.css'

export function Banner () {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % banners.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="banner">
      <div
        className="banner-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {banners.map(banner => (
          <img
            key={banner.id}
            src={banner.image}
            alt={banner.alt}
            className="banner-image"
          />
        ))}
      </div>
    </section>
  )
}
