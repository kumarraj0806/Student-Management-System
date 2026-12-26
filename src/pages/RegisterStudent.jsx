import { UserPlus } from "lucide-react";

function RegisterStudent() {
  return (
    <section className="page">
      <div className="section-heading">
        <h2>Register Student</h2>
        <p>Add a new student to the management system.</p>
      </div>

      <div className="empty-state">
        <UserPlus size={48} />
        <h3>Student Registration</h3>
        <p>The registration form will be available here.</p>
      </div>
    </section>
  );
}

export default RegisterStudent;