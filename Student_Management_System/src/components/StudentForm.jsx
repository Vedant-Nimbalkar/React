import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addStudent, fetchStudents, patchStudent, updateStudent } from '../services/api'

const defaultStudent = {
    name: '',
    email: '',
    course: ''
}

const normalizeText = (value) => value.trim().toLowerCase()

const StudentForm = ({ mode = 'add', initialStudent = defaultStudent, onSuccess, onCancel }) => {
    const navigate = useNavigate()
    const [student, setStudent] = useState(() => initialStudent)
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target

        setStudent((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const submitStudent = async (method) => {
        const students = await fetchStudents()
        const normalizedName = normalizeText(student.name)
        const normalizedEmail = normalizeText(student.email)

        const duplicateStudent = students.some((existingStudent) => {
            const sameIdentity = normalizeText(existingStudent.name) === normalizedName
                && normalizeText(existingStudent.email) === normalizedEmail

            return mode === 'edit'
                ? sameIdentity && existingStudent.id !== student.id
                : sameIdentity
        })

        if (duplicateStudent) {
            window.alert('Student already added')
            return
        }

        if (mode === 'edit') {
            if (method === 'PATCH') {
                await patchStudent(student.id, student)
                return
            }

            await updateStudent(student.id, student)
            return
        }

        await addStudent(student)
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setLoading(true)

        try {
            await submitStudent(mode === 'edit' ? 'PUT' : 'POST')

            if (onSuccess) {
                onSuccess()
                return
            }

            navigate('/students')
        } catch (error) {
            console.error('Student form error:', error)
            window.alert('Unable to save student right now. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleUpdateMethod = async (method) => {
        setLoading(true)

        try {
            await submitStudent(method)
            if (onSuccess) {
                onSuccess()
                return
            }

            navigate('/students')
        } catch (error) {
            console.error('Student form error:', error)
            window.alert('Unable to save student right now. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='row justify-content-center'>
            <div className='col-xl-8'>
                <div className='card border-0 shadow-lg rounded-4 overflow-hidden'>
                    <div
                        className='p-4 text-white'
                        style={{
                            background: 'linear-gradient(135deg, #0f172a, #2563eb)'
                        }}
                    >
                        <h2 className='mb-1 fw-bold'>
                            {mode === 'edit' ? 'Edit Student' : 'Add New Student'}
                        </h2>
                        <p className='mb-0 opacity-75'>
                            {mode === 'edit'
                                ? 'Update the student details below.'
                                : 'Fill in the details to create a student profile.'}
                        </p>
                    </div>

                    <div className='card-body p-4'>
                        <form onSubmit={handleSubmit}>
                            <div className='mb-3'>
                                <label htmlFor='name' className='form-label fw-semibold'>
                                    Student Name
                                </label>
                                <input
                                    type='text'
                                    className='form-control form-control-lg'
                                    id='name'
                                    name='name'
                                    placeholder='Enter student name'
                                    required
                                    value={student.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className='mb-3'>
                                <label htmlFor='email' className='form-label fw-semibold'>
                                    Student Email
                                </label>
                                <input
                                    type='email'
                                    className='form-control form-control-lg'
                                    id='email'
                                    name='email'
                                    placeholder='Enter student email'
                                    required
                                    value={student.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className='mb-4'>
                                <label htmlFor='course' className='form-label fw-semibold'>
                                    Student Course
                                </label>
                                <input
                                    type='text'
                                    className='form-control form-control-lg'
                                    id='course'
                                    name='course'
                                    placeholder='Enter course name'
                                    required
                                    value={student.course}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className='d-flex flex-wrap gap-2'>
                                {mode === 'edit' ? (
                                    <>
                                        <button
                                            type='button'
                                            className='btn btn-primary btn-lg px-4'
                                            disabled={loading}
                                            onClick={() => handleUpdateMethod('PUT')}
                                        >
                                            {loading ? 'Saving...' : 'PUT'}
                                        </button>

                                        <button
                                            type='button'
                                            className='btn btn-outline-primary btn-lg px-4'
                                            disabled={loading}
                                            onClick={() => handleUpdateMethod('PATCH')}
                                        >
                                            {loading ? 'Saving...' : 'PATCH'}
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type='submit'
                                        className='btn btn-primary btn-lg px-4'
                                        disabled={loading}
                                    >
                                        {loading ? 'Saving...' : 'Add Student'}
                                    </button>
                                )}

                                {onCancel && (
                                    <button
                                        type='button'
                                        className='btn btn-outline-secondary btn-lg px-4'
                                        onClick={onCancel}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StudentForm