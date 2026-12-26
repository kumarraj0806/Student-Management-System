import { useState } from "react";
import {
  UserRound,
  GraduationCap,
  UserPlus,
  RotateCcw,
} from "lucide-react";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  rollNumber: "",
  department: "",
  academicYear: "",
  section: "",
};

const departments = [
  "CSE",
  "CSE (AI & ML)",
  "CSE (Data Science)",
  "Information Technology",
  "ECE",
  "EEE",
  "Mechanical Engineering",
  "Civil Engineering",
];

function StudentForm({ onSubmit }) {
  const [formData, setFormData] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit(formData);

    setFormData({ ...initialForm });
  }

  function handleReset() {
    setFormData({ ...initialForm });
  }

  return (
    <form
      className="student-form"
      onSubmit={handleSubmit}
    >
      {/* Personal Information */}

      <div className="form-card">
        <div className="form-card-header">
          <div className="form-section-icon personal-icon">
            <UserRound size={24} />
          </div>

          <div>
            <h3>Personal Information</h3>
            <p>Enter the student's personal details.</p>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="fullName">
              Full Name <span>*</span>
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span>*</span>
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Phone Number <span>*</span>
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="dateOfBirth">
              Date of Birth <span>*</span>
            </label>

            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">
              Gender <span>*</span>
            </label>

            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>
          </div>

          <div className="form-group full-width">
            <label htmlFor="address">Address</label>

            <textarea
              id="address"
              name="address"
              rows={3}
              placeholder="Enter residential address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* Academic Information */}

      <div className="form-card">
        <div className="form-card-header">
          <div className="form-section-icon academic-icon">
            <GraduationCap size={24} />
          </div>

          <div>
            <h3>Academic Information</h3>
            <p>Enter the student's academic details.</p>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="rollNumber">
              Roll Number <span>*</span>
            </label>

            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="Enter roll number"
              value={formData.rollNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">
              Department <span>*</span>
            </label>

            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select department</option>

              {departments.map((department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="academicYear">
              Academic Year <span>*</span>
            </label>

            <select
              id="academicYear"
              name="academicYear"
              value={formData.academicYear}
              onChange={handleChange}
              required
            >
              <option value="">Select year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="section">
              Section <span>*</span>
            </label>

            <select
              id="section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              required
            >
              <option value="">Select section</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
              <option value="D">Section D</option>
            </select>
          </div>
        </div>
      </div>

      {/* Form Actions */}

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={handleReset}
        >
          <RotateCcw size={18} />
          Reset Form
        </button>

        <button
          type="submit"
          className="btn-primary"
        >
          <UserPlus size={18} />
          Register Student
        </button>
      </div>
    </form>
  );
}

export default StudentForm;