import React from 'react'

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Registration from './Registration'
import Login from './Login'
import Profile from './Profile'
import ProtectedRoute from './ProtectedRoute'

const App = () => {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path='/'
          element={<Registration />}
        />

        <Route
          path='/login'
          element={<Login />}
        />

        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App