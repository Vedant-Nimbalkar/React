import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteStudent, fetchStudents } from '../services/api'
import StudentForm from './StudentForm'

const StudentList = () => {
    const [students, setStudents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [editingStudent, setEditingStudent] = useState(null)

    const loadStudents = async () => {
        setLoading(true)
        setError('')

        try {
            const data = await fetchStudents()
            setStudents(data)
        } catch (err) {
            console.error(err)
            setError('Unable to load students right now. Please check your backend connection.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        let isActive = true

        const initializeStudents = async () => {
            setLoading(true)
            setError('')

            try {
                const data = await fetchStudents()
                if (isActive) {
                    setStudents(data)
                }
            } catch (err) {
                console.error(err)
                if (isActive) {
                    setError('Unable to load students right now. Please check your backend connection.')
                }
            } finally {
                if (isActive) {
                    setLoading(false)
                }
            }
        }

        initializeStudents()

        return () => {
            isActive = false
        }
    }, [])

    const filteredStudents = useMemo(() => {
        const query = search.toLowerCase().trim()

        if (!query) {
            return students
        }

        return students.filter((student) => {
            const haystack = `${student.name} ${student.email} ${student.course}`.toLowerCase()
            return haystack.includes(query)
        })
    }, [search, students])

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this student?')

        if (!confirmDelete) {
            return
        }

        try {
            await deleteStudent(id)
            await loadStudents()
            setEditingStudent(null)
        } catch (err) {
            console.error(err)
            setError('Unable to delete student. Please try again.')
        }
    }

    const handleEditSuccess = async () => {
        setEditingStudent(null)
        await loadStudents()
    }

    const totalCourses = new Set(students.map((student) => student.course)).size

    return (
        <div className='container py-4'>
            <div className='row g-4 align-items-stretch'>
                <div className='col-lg-4'>
                    <div className='card border-0 shadow-lg rounded-4 h-100'>
                        <div className='card-body p-4'>
                            <p className='text-uppercase fw-semibold text-primary mb-2'>Overview</p>
                            <h3 className='fw-bold mb-3'>Student Dashboard</h3>
                            <p className='text-secondary mb-4'>
                                Manage student records, update details, and keep your academic list organized.
                            </p>

                            <div className='d-grid gap-2'>
                                <div className='p-3 rounded-3 bg-light'>
                                    <div className='text-muted small'>Total Students</div>
                                    <div className='fs-3 fw-bold text-dark'>{students.length}</div>
                                </div>
                                <div className='p-3 rounded-3 bg-light'>
                                    <div className='text-muted small'>Course Categories</div>
                                    <div className='fs-3 fw-bold text-dark'>{totalCourses}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='col-lg-8'>
                    <div className='card border-0 shadow-lg rounded-4 h-100'>
                        <div className='card-body p-4'>
                            <div className='d-flex flex-column flex-md-row justify-content-between gap-3 mb-4'>
                                <div>
                                    <p className='text-uppercase fw-semibold text-primary mb-1'>Search & Filter</p>
                                    <h3 className='fw-bold mb-0'>Find a student quickly</h3>
                                </div>
                                <Link to='/add' className='btn btn-primary btn-lg px-4'>
                                    + Add Student
                                </Link>
                            </div>

                            <div className='mb-4'>
                                <input
                                    type='text'
                                    className='form-control form-control-lg'
                                    placeholder='Search by name, email, or course'
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                />
                            </div>

                            {error && (
                                <div className='alert alert-danger' role='alert'>
                                    {error}
                                </div>
                            )}

                            {loading ? (
                                <div className='text-center py-5'>
                                    <div className='spinner-border text-primary' role='status'></div>
                                    <p className='mt-3 text-secondary mb-0'>Loading student records...</p>
                                </div>
                            ) : filteredStudents.length === 0 ? (
                                <div className='text-center py-5'>
                                    <h4 className='fw-bold'>No students found</h4>
                                    <p className='text-secondary mb-4'>
                                        Try another search term or add a new student record.
                                    </p>
                                    <Link to='/add' className='btn btn-outline-primary'>
                                        Add Student
                                    </Link>
                                </div>
                            ) : (
                                <div className='row g-3'>
                                    {filteredStudents.map((student) => (
                                        <div className='col-md-6' key={student.id}>
                                            <div className='card border-0 rounded-4 h-100 shadow-sm' style={{ background: '#ffffff' }}>
                                                <div className='card-body p-4'>
                                                    <div className='d-flex justify-content-between align-items-start gap-2 mb-3'>
                                                        <div>
                                                            <p className='text-muted small mb-1'>Student ID: {student.id}</p>
                                                            <h5 className='fw-bold mb-0'>{student.name}</h5>
                                                        </div>
                                                        <span className='badge bg-primary-subtle text-primary px-3 py-2'>
                                                            {student.course}
                                                        </span>
                                                    </div>

                                                    <p className='mb-2 text-secondary'>
                                                        <strong>Email:</strong> {student.email}
                                                    </p>
                                                    <p className='mb-4 text-secondary'>
                                                        <strong>Course:</strong> {student.course}
                                                    </p>

                                                    <div className='d-flex flex-wrap gap-2'>
                                                        <button
                                                            type='button'
                                                            className='btn btn-warning'
                                                            onClick={() => setEditingStudent(student)}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type='button'
                                                            className='btn btn-danger'
                                                            onClick={() => handleDelete(student.id)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {editingStudent && (
                <div className='row justify-content-center mt-4'>
                    <div className='col-lg-10'>
                        <StudentForm
                            key={editingStudent.id}
                            mode='edit'
                            initialStudent={editingStudent}
                            onSuccess={handleEditSuccess}
                            onCancel={() => setEditingStudent(null)}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default StudentList