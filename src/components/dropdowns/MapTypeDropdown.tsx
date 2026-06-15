/* eslint-disable no-empty-pattern */
import type { Dispatch, SetStateAction } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type Props = {
  mapType: string
  setMapType: Dispatch<SetStateAction<string>>
}

export default function MapTypeDropdown({mapType, setMapType}: Props) {
    return (
      <div className='overlay'>
          <Select value={mapType} onValueChange={(value) => setMapType(value)} >
            <SelectTrigger className="w-45">
                <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent className='z-index=1001'>
                {weatherMapType.map((city) => (
                    <SelectItem key={city} value={city} className="capitalize">
                        {city.split("_")[0]}

                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
      </div>
    )
}

const weatherMapType = [
     "clouds_new",
     "precipitation_new", 
     "pressure_new", 
     "wind_new",
     "temp_new"
];