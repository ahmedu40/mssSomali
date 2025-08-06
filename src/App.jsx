import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Header from './Components/header/Header'
import Timer from './Components/timer/Timers'
import Timers from './Components/timer/Timers'
import Competittors from './Components/competitors/Competittors'
import Votemodel from './Components/modal/Votemodel'


function App() {
  

  return (
    <>
    
<Header />
<Timers />
<Competittors />
<Votemodel />
   </>
  )
}

export default App
