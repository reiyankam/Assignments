
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [
    { id: 1, name: "Aarav Sharma", roll: "BCA001", course: "BCA", present: true, total: 20, attended: 18 },
    { id: 2, name: "Ananya Das", roll: "BCA002", course: "BCA", present: true, total: 20, attended: 19 },
    { id: 3, name: "Rohan Gupta", roll: "BCA003", course: "BCA", present: false, total: 20, attended: 15 },
    { id: 4, name: "Priya Singh", roll: "BCA004", course: "BCA", present: true, total: 20, attended: 20 },
    { id: 5, name: "Ishita Roy", roll: "BCA005", course: "BCA", present: false, total: 20, attended: 16 },
    { id: 6, name: "Aditya Verma", roll: "BCA006", course: "BCA", present: true, total: 20, attended: 17 },
  ],
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.students.push({
        ...action.payload,
        id: Date.now(),
        present: false,
        total: 0,
        attended: 0,
      });
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );
      if (index !== -1) {
        state.students[index] = {
          ...state.students[index],
          name: action.payload.name,
          roll: action.payload.roll,
          course: action.payload.course,
        };
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },

    markAttendance: (state, action) => {
      const student = state.students.find(
        (item) => item.id === action.payload.id
      );

      if (student) {
        student.present = action.payload.present;
      }
    },

    saveAttendance: (state) => {
      state.students.forEach((student) => {
        student.total += 1;
        if (student.present) student.attended += 1;
      });
    },
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  markAttendance,
  saveAttendance,
} = studentSlice.actions;

export default studentSlice.reducer;
