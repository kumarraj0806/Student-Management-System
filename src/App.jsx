
import { useState } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StorageAlert from "./components/StorageAlert";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import RegisterStudent from "./pages/RegisterStudent";

import useStudents from "./hooks/useStudents";

import "./App.css";
import "./styles/responsive.css";

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    storageError,
    storageReady,
  } = useStudents();

  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/students": "Manage Students",
    "/register": "Register Student",
  };

  function toggleSidebar() {
    if (window.innerWidth <= 768) {
      setMobileOpen((previous) => !previous);
    } else {
      setCollapsed((previous) => !previous);
    }
  }

  return (
    <div className="app">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="main-content">
        <Header
          title={pageTitles[location.pathname] || "EduManage"}
          onToggleSidebar={toggleSidebar}
        />

        <main className="content-area">
          <StorageAlert
            message={storageError}
            storageReady={storageReady}
          />

          <Routes>
            <Route
              path="/"
              element={<Dashboard students={students} />}
            />

            <Route
              path="/students"
              element={
                <Students
                  students={students}
                  onUpdateStudent={updateStudent}
                  onDeleteStudent={deleteStudent}
                />
              }
            />

            <Route
              path="/register"
              element={
                <RegisterStudent onAddStudent={addStudent} />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <AppLayout />
    </HashRouter>
  );
}

export default App;
