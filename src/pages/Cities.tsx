import { useEffect, useState } from 'react'
import type { City } from '../types/City'
import { getCities } from '../services/cityService'

function Cities() {
  const [cities, setCities] = useState<City[]>([])

  async function loadCities() {
    const data = await getCities()
    setCities(data)
  }

  useEffect(() => {
    loadCities()
  }, [])

  return (
    <div>
      <h1>All Cities</h1>
      {cities.map(city => (
        <div key={city.city_id}>
          {city.city_name}
        </div>
      ))}
    </div>
  )
}

export default Cities