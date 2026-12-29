import React from 'react'
import { Login_page } from './src/singUpPage_src.jsx'
import { SideCard } from './src/sidecard.src.jsx'
const App = () => {
  return (
    <div>
      <div className=''>
        <div className='flex w-full min-h-screen justify-center items-center '>
          <Login_page/>
          <SideCard/>
        </div>
      </div>
      
      
    </div>
  )
}

export default App
