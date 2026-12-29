import { generateId } from "../utils/generateId.js";

import { useState } from "react";
import { loadStudents, saveStudents } from "../utils/storage";

function useStudents() {
  const [initialStorage] = useState(() => loadStudents());

  const [students, setStudents] = useState(
    initialStorage.students
  );

  const [storageError, setStorageError] = useState(
    initialStorage.success ? "" : initialStorage.message
  );

  const storageReady = initialStorage.success;

  // Update student records and browser storage
  function persistStudents(updatedStudents) {
    setStudents(updatedStudents);

    if (!storageReady) {
      return {
        persisted: false,
        storageMessage:
          "Automatic saving is disabled because stored records could not be loaded.",
      };
    }

    const result = saveStudents(updatedStudents);

    if (!result.success) {
      setStorageError(result.message);

      return {
        persisted: false,
        storageMessage: result.message,
      };
    }

    setStorageError("");

    return {
      persisted: true,
      storageMessage: "",
    };
  }

  // Check for duplicate roll numbers and emails
  function checkDuplicates(studentData, excludeId = null) {
    const errors = {};

    const rollExists = students.some(
      (student) =>
        student.id !== excludeId &&
        student.rollNumber.trim().toUpperCase() ===
          studentData.rollNumber.trim().toUpperCase()
    );

    const emailExists = students.some(
      (student) =>
        student.id !== excludeId &&
        student.email.trim().toLowerCase() ===
          studentData.email.trim().toLowerCase()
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
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    const updatedStudents = [newStudent, ...students];

    const persistence = persistStudents(updatedStudents);

    return {
      success: true,
      student: newStudent,
      ...persistence,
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

    const updatedStudents = students.map((student) =>
      student.id === studentId ? updatedStudent : student
    );

    const persistence = persistStudents(updatedStudents);

    return {
      success: true,
      student: updatedStudent,
      ...persistence,
    };
  }

  // Delete a student
  function deleteStudent(studentId) {
    const existingStudent = students.find(
      (student) => student.id === studentId
    );

    if (!existingStudent) {
      return {
        success: false,
        message: "Student record not found.",
      };
    }

    const updatedStudents = students.filter(
      (student) => student.id !== studentId
    );

    const persistence = persistStudents(updatedStudents);

    return {
      success: true,
      student: existingStudent,
      message: `${existingStudent.fullName} has been deleted from the current session.`,
      ...persistence,
    };
  }

  return {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    storageError,
    storageReady,
  };
}

export default useStudents;

