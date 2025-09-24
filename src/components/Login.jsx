import React, { useContext } from 'react'
import Extra from './Extra'
import { MyStore } from '../context/MyContext'

const Login = () => {

    let cd = useContext(MyStore)

    console.log(cd)

  return (
    <div>
        <Extra />
    </div>
  )
}

export default Login