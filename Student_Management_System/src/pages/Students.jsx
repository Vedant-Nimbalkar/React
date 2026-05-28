import React from 'react'
import StudentList from '../components/StudentList'

const Students = () => {
  return (
    <div className='container mt-5'>
      
      <div className='text-center mb-5'>
        <h1 className='fw-bold text-dark display-5'>
          Student List
        </h1>

        <p className='text-secondary fs-5'>
          Manage all student records easily
        </p>
      </div>

      <div className='row justify-content-center'>
        <div className='col-lg-10'>
          <div className='card shadow-lg border-0 rounded-4 p-4'>
            <StudentList />
          </div>
        </div>
      </div>

    </div>
  )
}

export default Students