/* eslint-disable no-empty-pattern */
import type { Dispatch, SetStateAction } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type Props = {
  location: string | null
  setLocation: Dispatch<SetStateAction<string>>
}

export default function LocationDropdown({ location, setLocation}: Props) {
    return (
          <Select value={location} onValueChange={(value) => setLocation(value)} >
            <SelectTrigger className="w-45">
                <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent className="z-index={1001}">
                {location === "custom" && (
                    <SelectItem value="custom">
                        Custom Location
                    </SelectItem>
                )}
                <SelectItem value="custom">
                    Custom Location
                </SelectItem>
                {popularCities.map((city) => (
                    <SelectItem key={city} value={city}>
                        {city}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}

const popularCities = [
    "Lagos", "New York", "London", "Paris", "Tokyo", "Dubai", "Singapore",
    "Hong Kong", "Los Angeles", "Sydney", "Toronto", "Berlin", "Rome",
    "Barcelona", "Amsterdam", "Istanbul", "Bangkok"
];