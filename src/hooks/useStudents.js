import { useState } from "react";

function useStudents() {
  const [students, setStudents] = useState([]);

  // Check duplicate student information
  function checkDuplicates(studentData, excludeId = null) {
    const errors = {};

    const rollExists = students.some(
      (student) =>
        student.id !== excludeId &&
        student.rollNumber.toUpperCase() ===
          studentData.rollNumber.toUpperCase()
    );

    const emailExists = students.some(
      (student) =>
        student.id !== excludeId &&
        student.email.toLowerCase() ===
          studentData.email.toLowerCase()
    );

    if (rollExists) {
      errors.rollNumber =
        "This roll number is already registered.";
    }

    if (emailExists) {
      errors.email =
        "This email address is already registered.";
    }

    return errors;
  }

  // Register a new student
  function addStudent(studentData) {
    const duplicateErrors = checkDuplicates(studentData);

    if (Object.keys(duplicateErrors).length > 0) {
      return {
        success: false,
        errors: duplicateErrors,
      };
    }

    const newStudent = {
      ...studentData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    setStudents((previous) => [
      newStudent,
      ...previous,
    ]);

    return {
      success: true,
      student: newStudent,
    };
  }

  // Update an existing student
  function updateStudent(studentId, studentData) {
    const existingStudent = students.find(
      (student) => student.id === studentId
    );

    if (!existingStudent) {
      return {
        success: false,
        errors: {},
        message: "Student record not found.",
      };
    }

    const duplicateErrors = checkDuplicates(
      studentData,
      studentId
    );

    if (Object.keys(duplicateErrors).length > 0) {
      return {
        success: false,
        errors: duplicateErrors,
      };
    }

    const updatedStudent = {
      ...existingStudent,
      ...studentData,
      id: existingStudent.id,
      createdAt: existingStudent.createdAt,
      updatedAt: new Date().toISOString(),
    };

    setStudents((previous) =>
      previous.map((student) =>
        student.id === studentId
          ? updatedStudent
          : student
      )
    );

    return {
      success: true,
      student: updatedStudent,
    };
  }

  return {
    students,
    addStudent,
    updateStudent,
  };
}

export default useStudents;