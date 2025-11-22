import Title from '../components/Title'
import Count from '../components/Count'
import { Navigate } from 'react-router-dom'

import useCountdown from '../hooks/useCountdown'
import { useContext } from 'react'
import { CountdownContext } from '../context/CountdownContext'

const Countdown = () => {
  const {event} = useContext(CountdownContext);

  if (!event) return <Navigate to="/" />

  const eventTitle = event.title;

  const eventColor = event.color;

  const [day, hour, minute, second] = useCountdown(event.date);

  return (
    <>
      <Title title={eventTitle} eventColor={eventColor} />
      <div className="countdown-container">
        <Count title="Dias" number={day} eventColor={eventColor} />
        <Count title="Horas" number={hour} eventColor={eventColor} />
        <Count title="Minutos" number={minute} eventColor={eventColor} />
        <Count title="Segundos" number={second} eventColor={eventColor} />
      </div>
    </>
  )
}

export default Countdown