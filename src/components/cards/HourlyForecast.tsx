/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable no-empty-pattern */
import { useSuspenseQuery } from '@tanstack/react-query'
import { getWeather } from '../../api'
import Card from './Card'
import WeatherIcon from '../WeatherIcon'
import type { coords } from '../../types'

type Props = {
    coords: coords
}

export default function HourlyForecast({ coords }: Props) {
     const { data } = useSuspenseQuery({
           queryKey: ['weather', coords],
           queryFn: () => getWeather({ lat: coords.lat, lon: coords.lon })
       })
    return (
        <Card title="Hourly Forecast (48hrs)" childrenClassName='flex gap-8 overflow-x-scroll'>
            {data.hourly.map((hour) => (
                <div key={hour.dt} className='flex flex-col gap-2 items-center p-2 '>
                    <p className='whitespace-nowrap'>
                        {new Date(hour.dt * 1000).toLocaleTimeString(undefined, {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true
                        })}
                    </p>
                    <WeatherIcon src={hour.weather[0].icon} />
                    <p>{Math.round(hour.temp)}*️⃣F</p>
                </div>
            ))}
        </Card>
    )
}