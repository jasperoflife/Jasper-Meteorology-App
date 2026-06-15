import { useState } from "react"
import { useQuery } from "@tanstack/react-query"

import DailyForecast from "./components/cards/DailyForecast"
import HourlyForecast from "./components/cards/HourlyForecast"
import CurrentWeather from "./components/cards/CurrentWeather"
import AdditionalInfo from "./components/cards/AdditionalInfo"
import Map from "./components/Map"
import LocationDropdown from "./components/dropdowns/LocationDropdown"
import MapTypeDropdown from "./components/dropdowns/MapTypeDropdown"

import { getGeocode } from "./api"
import type { coords } from "./types"

function App() {
  const [coordinates, setCoords] = useState<coords>({
    lat: 40,
    lon: 55,
  })

  const [location, setLocation] = useState<string>("Lagos")
  const [mapType, setMapType] = useState<string>("temperature")

  const { data: geocodeData } = useQuery({
    queryKey: ["geocode", location],
    queryFn: () => getGeocode(location),
  })

  const onMapClick = (lat: number, lon: number) => {
    setCoords({ lat, lon })
    setLocation("custom")
  }

  const currentCoords: coords =
    location === "custom"
      ? coordinates
      : {
        lat: geocodeData?.[0]?.lat ?? 0,
        lon: geocodeData?.[0]?.lon ?? 0,
      }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-8">
        <div className="flex gap-4">
          <h1 className="text-2xl font-bold"> Location: </h1>
          <LocationDropdown
            location={location}
            setLocation={setLocation}
          />
        </div>

        <div className="flex gap-4">
          <h1 className="text-2xl font-bold"> Map Type: </h1>
          <MapTypeDropdown mapType={mapType} setMapType={setMapType} />
        </div>
      </div>

      <Map coords={currentCoords} onMapClick={onMapClick} mapType={mapType} />

      <CurrentWeather coords={currentCoords} />
      <HourlyForecast coords={currentCoords} />
      <DailyForecast coords={currentCoords} />
      <AdditionalInfo coords={currentCoords} />
    </div>
  )
}

export default App