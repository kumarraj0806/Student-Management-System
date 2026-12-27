const STORAGE_KEY = "edumanage_students_v1";

// Validate the structure of stored student records

function isValidStudent(student) {
  if (
    !student ||
    typeof student !== "object" ||
    Array.isArray(student)
  ) {
    return false;
  }

  const requiredFields = [
    "id",
    "fullName",
    "email",
    "phone",
    "dateOfBirth",
    "gender",
    "address",
    "rollNumber",
    "department",
    "academicYear",
    "section",
    "createdAt",
  ];

  return requiredFields.every(
    (field) => typeof student[field] === "string"
  );
}

// Load student records from LocalStorage

export function loadStudents() {
  try {
    const storedData = localStorage.getItem(
      STORAGE_KEY
    );

    if (storedData === null) {
      return {
        success: true,
        students: [],
      };
    }

    const parsedData = JSON.parse(storedData);

    if (!Array.isArray(parsedData)) {
      throw new Error("Invalid student storage format.");
    }

    if (!parsedData.every(isValidStudent)) {
      throw new Error("Invalid student record structure.");
    }

    return {
      success: true,
      students: parsedData,
    };
  } catch (error) {
    console.error(
      "Failed to load student records:",
      error
    );

    return {
      success: false,
      students: [],
      message:
        "Saved student records could not be loaded.",
    };
  }
}

// Save student records to LocalStorage

export function saveStudents(students) {
  try {
    if (
      !Array.isArray(students) ||
      !students.every(isValidStudent)
    ) {
      throw new Error("Invalid student records.");
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(students)
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error(
      "Failed to save student records:",
      error
    );

    return {
      success: false,
      message:
        "Student records could not be saved to browser storage.",
    };
  }
}