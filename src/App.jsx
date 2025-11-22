
import {Outlet} from 'react-router-dom'

import { useContext } from 'react'

import {CountdownContext} from "./context/CountdownContext"

import Lady from './assets/Lady.jpg'

import './App.css'

function App() {

  const {event} = useContext(CountdownContext);

  let eventImage = null;

  if(event) eventImage = event.image;

  return (
    <>
    <div className='App' 
    style={eventImage
     ? {backgroundImage: `url(${eventImage})`}
     : {backgroundImage: `url(${Lady})`} 
     }
    >
      <div className="container">
        <Outlet />
      </div>
    </div>
    </>
  )
}

export default App
