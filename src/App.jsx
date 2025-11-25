import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card/card'
import Grid from './components/Grid/Grid'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
   {/* <Card player="X" /> */}
       <Grid numberofCards={9}/>
    </>
  )
}

export default App
