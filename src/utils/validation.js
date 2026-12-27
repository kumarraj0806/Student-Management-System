export function validateStudent(formData) {
  const errors = {};

  const fullName = formData.fullName.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const rollNumber = formData.rollNumber.trim();

  // Full name validation
  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 3) {
    errors.fullName =
      "Name must contain at least 3 characters.";
  } else if (fullName.length > 100) {
    errors.fullName =
      "Name cannot exceed 100 characters.";
  } else if (!/^[\p{L}\p{M}\s.'’-]+$/u.test(fullName)) {
    errors.fullName =
      "Enter a valid name without numbers or invalid symbols.";
  }

  // Email validation
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  // Phone number validation
  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone =
      "Enter a valid 10-digit mobile number.";
  }

  // Date of birth validation
  if (!formData.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required.";
  } else {
    const dob = new Date(
      `${formData.dateOfBirth}T00:00:00`
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = "Enter a valid date.";
    } else if (dob > today) {
      errors.dateOfBirth =
        "Date of birth cannot be in the future.";
    }
  }

  // Gender validation
  if (!formData.gender) {
    errors.gender = "Please select gender.";
  }

  // Address validation
  if (formData.address.trim().length > 300) {
    errors.address =
      "Address cannot exceed 300 characters.";
  }

  // Roll number validation
  if (!rollNumber) {
    errors.rollNumber = "Roll number is required.";
  } else if (!/^[A-Za-z0-9]{3,20}$/.test(rollNumber)) {
    errors.rollNumber =
      "Enter 3–20 letters or numbers.";
  }

  // Department validation
  if (!formData.department) {
    errors.department = "Please select a department.";
  }

  // Academic year validation
  if (!["1", "2", "3", "4"].includes(formData.academicYear)) {
    errors.academicYear = "Please select an academic year.";
  }

  // Section validation
  if (!["A", "B", "C", "D"].includes(formData.section)) {
    errors.section = "Please select a section.";
  }

  return errors;
}