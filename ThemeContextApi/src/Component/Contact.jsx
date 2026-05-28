import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext';

const Contact = () => {
    const{theme}=useContext(ThemeContext);

  return (
    <div className={theme}>
      <h1>This is the Contact Page</h1>
    </div>
  )
}

export default Contact
