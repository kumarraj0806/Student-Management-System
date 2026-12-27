import { useState } from "react";

function useStudents() {
  const [students, setStudents] = useState([]);

  function addStudent(studentData) {
    const duplicateErrors = {};

    const rollExists = students.some(
      (student) =>
        student.rollNumber.toUpperCase() ===
        studentData.rollNumber.toUpperCase()
    );

    const emailExists = students.some(
      (student) =>
        student.email.toLowerCase() ===
        studentData.email.toLowerCase()
    );

    if (rollExists) {
      duplicateErrors.rollNumber =
        "This roll number is already registered.";
    }

    if (emailExists) {
      duplicateErrors.email =
        "This email address is already registered.";
    }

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

  return {
    students,
    addStudent,
  };
}

export default useStudents;