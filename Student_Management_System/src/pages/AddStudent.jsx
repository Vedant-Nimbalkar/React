import React from 'react'
import StudentForm from '../components/StudentForm'

const AddStudent = () => {
  return (
    <div className='container mt-5'>

      <div className='text-center mb-4'>

        <h1 className='fw-bold display-5 text-primary'>
          Add Students
        </h1>

        <p className='fs-5 text-secondary'>
          Fill the form to add new student details
        </p>

      </div>

      <StudentForm />

    </div>
  )
}

export default AddStudent