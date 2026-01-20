import React, { Fragment } from 'react'
import Counter from './Component/Counter'
import Weather from './Component/weather'
import UserLogin from './pages/userLogin'
import User from './pages/User'

const App = () => {
  return (
    <Fragment>
      {/* <Counter />
      <UserLogin /> */}
      <Weather />
      {/* <User /> */}
    </Fragment>
  )
}

export default App