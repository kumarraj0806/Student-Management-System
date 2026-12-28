
import {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StorageAlert from "./components/StorageAlert";
import PageTransition from "./components/PageTransition";
import ToastContainer from "./components/ToastContainer";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import RegisterStudent from "./pages/RegisterStudent";

import useStudents from "./hooks/useStudents";
import useToast from "./hooks/useToast";

import "./styles/theme.css";
import "./App.css";
import "./styles/responsive.css";
import "./styles/sidebar.css";
import "./styles/cards.css";
import "./styles/buttons.css";
import "./styles/interactions.css";
import "./styles/responsive-final.css";

const MOBILE_BREAKPOINT = "(max-width: 768px)";

function AppLayout() {
  const [collapsed, setCollapsed] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_BREAKPOINT).matches
  );

  const mainContentRef = useRef(null);

  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    storageError,
    storageReady,
  } = useStudents();

  const {
    toasts,
    addToast,
    removeToast,
  } = useToast();

  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/students": "Manage Students",
    "/register": "Register Student",
  };

  // Detect mobile and desktop screen changes

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      MOBILE_BREAKPOINT
    );

    function handleScreenChange(event) {
      setIsMobile(event.matches);

      if (!event.matches) {
        setMobileOpen(false);
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleScreenChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleScreenChange
      );
    };
  }, []);

  // Mobile sidebar accessibility

  useEffect(() => {
    if (!isMobile || !mobileOpen) {
      return;
    }

    const sidebar = document.getElementById(
      "app-sidebar"
    );

    const toggleButton = document.getElementById(
      "sidebar-toggle"
    );

    const mainContent = mainContentRef.current;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (mainContent) {
      mainContent.inert = true;
    }

    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex="0"]';

    const closeButton =
      sidebar?.querySelector(".mobile-close");

    closeButton?.focus();

    function handleKeyDown(event) {
      // Close sidebar using Escape

      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      // Keep keyboard focus inside sidebar

      if (event.key === "Tab" && sidebar) {
        const focusableElements = Array.from(
          sidebar.querySelectorAll(
            focusableSelector
          )
        ).filter(
          (element) =>
            element.getClientRects().length > 0
        );

        if (focusableElements.length === 0) {
          return;
        }

        const firstElement =
          focusableElements[0];

        const lastElement =
          focusableElements[
            focusableElements.length - 1
          ];

        if (
          !sidebar.contains(document.activeElement)
        ) {
          event.preventDefault();

          if (event.shiftKey) {
            lastElement.focus();
          } else {
            firstElement.focus();
          }

          return;
        }

        if (
          event.shiftKey &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (mainContent) {
        mainContent.inert = false;
      }

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      toggleButton?.focus();
    };
  }, [isMobile, mobileOpen]);

  // Toggle desktop or mobile sidebar

  function toggleSidebar() {
    if (isMobile) {
      setMobileOpen(
        (previous) => !previous
      );
    } else {
      setCollapsed(
        (previous) => !previous
      );
    }
  }

  function closeMobileSidebar() {
    setMobileOpen(false);
  }

  // Register student

  function handleAddStudent(studentData) {
    const result = addStudent(studentData);

    if (result.success) {
      addToast({
        title: "Student Registered",
        message:
          `${result.student.fullName} has been registered successfully.`,
        type: "success",
      });
    }

    return result;
  }

  // Update student

  function handleUpdateStudent(
    studentId,
    studentData
  ) {
    const result = updateStudent(
      studentId,
      studentData
    );

    if (result.success) {
      addToast({
        title: "Student Updated",
        message:
          `${result.student.fullName}'s details have been updated successfully.`,
        type: "success",
      });
    } else if (result.message) {
      addToast({
        title: "Update Failed",
        message: result.message,
        type: "error",
      });
    }

    return result;
  }

  // Delete student

  function handleDeleteStudent(studentId) {
    const result = deleteStudent(studentId);

    if (result.success) {
      addToast({
        title: "Student Deleted",
        message:
          `${result.student.fullName} has been deleted successfully.`,
        type: "success",
      });
    } else {
      addToast({
        title: "Deletion Failed",
        message:
          result.message ||
          "Unable to delete the student record.",
        type: "error",
      });
    }

    return result;
  }

  return (
    <div className="app">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={closeMobileSidebar}
      />

      {isMobile && mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMobileSidebar}
          aria-hidden="true"
        />
      )}

      <div
        className="main-content"
        ref={mainContentRef}
      >
        <Header
          title={
            pageTitles[location.pathname] ||
            "EduManage"
          }
          onToggleSidebar={toggleSidebar}
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          isMobile={isMobile}
        />

        <main className="content-area">
          <StorageAlert
            message={storageError}
            storageReady={storageReady}
          />

          <PageTransition
            key={location.pathname}
          >
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard students={students} />
                }
              />

              <Route
                path="/students"
                element={
                  <Students
                    students={students}
                    onUpdateStudent={
                      handleUpdateStudent
                    }
                    onDeleteStudent={
                      handleDeleteStudent
                    }
                  />
                }
              />

              <Route
                path="/register"
                element={
                  <RegisterStudent
                    onAddStudent={
                      handleAddStudent
                    }
                  />
                }
              />
            </Routes>
          </PageTransition>
        </main>
      </div>

      <ToastContainer
        toasts={toasts}
        onRemoveToast={removeToast}
      />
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
