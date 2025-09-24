import React, { useContext } from 'react'
import Login from './components/Login'
import { MyStore } from './context/MyContext'

const App = () => {

let contextData = useContext(MyStore)
console.log("i m in app->",contextData)


  return (
    <div>
      App
      <Login />
    </div>
  )
}

export default App