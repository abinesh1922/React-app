import React, { Fragment } from 'react'
import Counter from './Component/Counter'
import Weather from './Component/weather'
import UserLogin from './pages/userLogin'
import User from './pages/User'
import Practice from './pages/practice'
import Jobcard from './Component/Jobcard'
import Calculator from './Component/Calculator'





const App = () => {
  return (
    <Fragment>
      {/* <Jobcard company="Tata" role="Embedded Engineer" type="Internship" />
      <Jobcard company="RollsRoys" role="Automation Engineer" type="Full-Time" /> */}

      <Calculator />
    </Fragment>
  )
}

export default App