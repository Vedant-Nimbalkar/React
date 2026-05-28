import axios from 'axios';

const API = axios.create({
    baseURL: "http://localhost:8080"
});

// Fetch all students
export const fetchStudents = async () => {
    try {
        const response = await API.get('/students');
        return response.data;
    } catch (error) {
        console.error('Error fetching students:', error);
        throw error;
    }
};

// Add a new student
export const addStudent = async (student) => {
    try {
        const response = await API.post('/students', student);
        return response.data;
    } catch (error) {
        console.error('Error adding student:', error);
        throw error;
    }
};

// Update a student using PUT
export const updateStudent = async (id, updatedStudent) => {
    try {
        const response = await API.put(`/students/${id}`, updatedStudent);
        return response.data;
    } catch (error) {
        console.error('Error updating student:', error);
        throw error;
    }
};

// Update a student using PATCH
export const patchStudent = async (id, updatedStudent) => {
    try {
        const response = await API.patch(`/students/${id}`, updatedStudent);
        return response.data;
    } catch (error) {
        console.error('Error patching student:', error);
        throw error;
    }
};

// Delete a student
export const deleteStudent = async (id) => {
    try {
        await API.delete(`/students/${id}`);
    } catch (error) {
        console.error('Error deleting student:', error);
        throw error;
    }
};

export default API;