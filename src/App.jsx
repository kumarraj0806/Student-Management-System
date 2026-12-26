import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header
        title="Student Management System"
        subtitle="Student Registration and Management Portal"
      />

      <Dashboard />
    </div>
  );
}

export default App;