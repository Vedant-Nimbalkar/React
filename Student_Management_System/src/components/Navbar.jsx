import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `text-decoration-none fw-semibold px-3 py-2 rounded-pill ${isActive ? 'text-white bg-primary' : 'text-dark'}`

  return (
    <nav className='navbar navbar-expand-lg sticky-top shadow-sm' style={{ background: 'rgba(255,255,255,0.96)' }}>
      <div className='container py-2'>
        <NavLink to='/' className='navbar-brand fw-bold text-primary fs-4 mb-0'>
          StudentFlow
        </NavLink>

        <div className='d-flex gap-2 flex-wrap justify-content-end'>
          <NavLink to='/' className={linkClass}>
            Home
          </NavLink>
          <NavLink to='/add' className={linkClass}>
            Add Student
          </NavLink>
          <NavLink to='/students' className={linkClass}>
            Student List
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar