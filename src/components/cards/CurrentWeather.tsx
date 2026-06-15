/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable no-empty-pattern */
import { useSuspenseQuery } from '@tanstack/react-query'
import React from 'react'
import { getWeather } from '../../api'
import Card from './Card'
import WeatherIcon from '../WeatherIcon'
import type { coords } from '../../types'

type Props = {
  coords: coords
}

export default function CurrentWeather({ coords }: Props) {
  const { data } = useSuspenseQuery({
        queryKey: ['weather', coords],
        queryFn: () => getWeather({ lat: coords.lat, lon: coords.lon })
    })
  return (
    <Card title="Current Weather" childrenClassName=" flex flex-col items-center gap-4">
      <div className=' flex flex-col gap-2  items-center'>
        <h2 className='text-6xl font-extrabold text-center'>
          {Math.round(data.current.temp)}*️⃣F
        </h2>
        <WeatherIcon src={data.current.weather[0].icon} className='size-14'/>
        <h3 className='capitalize text-xl'>
          {data.current.weather[0].description}
        </h3>
      </div>
      <div className='flex flex-col gap-2'>
        <p className='text-xl text-center'>Local Time:</p>
        <h3 className='text-4xl font-semibold'>
          {new Intl.DateTimeFormat("en-US",{
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: data.timezone
          }).format(new Date(data.current.dt * 1000))}
        </h3>
      </div>
      <div className='flex justify-between w-full'>
          <div className='flex flex-col items-center gap-2'>
            <p>Feels like</p>
            <p  className='text-gray-500'>{Math.round(data.current.feels_like)}*️⃣F</p>
          </div>
           <div className='flex flex-col items-center gap-2'>
            <p>Humidity</p>
            <p  className='text-gray-500'>{data.current.humidity}%</p>
          </div>
           <div className='flex flex-col items-center gap-2'>
            <p>Wind</p>
            <p  className='text-gray-500'>{data.current.wind_speed}mph</p>
          </div>
      </div>
    </Card>
  )
}