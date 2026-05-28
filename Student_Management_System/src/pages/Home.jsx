import { Link } from 'react-router-dom'

const Home = () => {
  const features = [
    {
      title: 'Create Records',
      text: 'Add student details in a clean form with instant validation.'
    },
    {
      title: 'Update Details',
      text: 'Edit records inline and keep your student list organized.'
    },
    {
      title: 'Delete Safely',
      text: 'Remove outdated records with a confirmation step for safety.'
    }
  ]

  return (
    <div className='container py-5'>
      <div className='row justify-content-center'>
        <div className='col-xl-10'>
          <div className='card border-0 shadow-lg rounded-4 text-center p-5' style={{ background: 'linear-gradient(135deg, #ffffff, #eff6ff)' }}>
            <p className='text-uppercase fw-semibold text-primary mb-2'>Modern Student Management</p>
            <h1 className='display-4 fw-bold text-dark mb-3'>
              Manage your students with a professional dashboard
            </h1>
            <p className='fs-5 text-secondary mb-4'>
              Built to simplify the complete student CRUD workflow with a polished UI and responsive layout.
            </p>

            <div className='d-flex justify-content-center gap-3 flex-wrap mb-5'>
              <Link to='/add' className='btn btn-primary btn-lg px-4'>
                Add Student
              </Link>
              <Link to='/students' className='btn btn-dark btn-lg px-4'>
                View Students
              </Link>
            </div>

            <div className='row g-3 text-start'>
              {features.map((feature) => (
                <div className='col-md-4' key={feature.title}>
                  <div className='p-4 rounded-4 bg-white shadow-sm h-100'>
                    <h5 className='fw-bold mb-2'>{feature.title}</h5>
                    <p className='mb-0 text-secondary'>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home