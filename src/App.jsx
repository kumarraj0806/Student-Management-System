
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
import NotFound from "./pages/NotFound";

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
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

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

  // Display accurate CRUD notifications
  function notifyStudentOperation(result, operation) {
    const messages = {
      register: {
        successTitle: "Student Registered",
        warningTitle: "Registration Not Saved",
        failureTitle: "Registration Failed",
        successMessage:
          "has been registered successfully.",
        temporaryMessage:
          "was added to the current session",
      },

      update: {
        successTitle: "Student Updated",
        warningTitle: "Changes Not Saved",
        failureTitle: "Update Failed",
        successMessage:
          "has been updated successfully.",
        temporaryMessage:
          "was updated in the current session",
      },

      delete: {
        successTitle: "Student Deleted",
        warningTitle: "Deletion Not Saved",
        failureTitle: "Deletion Failed",
        successMessage:
          "has been deleted successfully.",
        temporaryMessage:
          "was removed from the current session",
      },
    };

    const config = messages[operation];

    if (!config) {
      return;
    }

    // Failed operation
    if (!result.success) {
      // Field errors are displayed directly in the form
      if (result.message) {
        addToast({
          title: config.failureTitle,
          message: result.message,
          type: "error",
        });
      }

      return;
    }

    const studentName =
      result.student?.fullName || "Student";

    // Operation completed and saved successfully
    if (result.persisted === true) {
      addToast({
        title: config.successTitle,
        message:
          `${studentName} ${config.successMessage}`,
        type: "success",
      });

      return;
    }

    // Operation completed only in the current session
    addToast({
      title: config.warningTitle,
      message:
        `${studentName} ${config.temporaryMessage}, ` +
        "but the changes may be lost after refreshing.",
      type: "warning",
      duration: 7000,
    });
  }

  // Register student
  function handleAddStudent(studentData) {
    const result = addStudent(studentData);

    notifyStudentOperation(result, "register");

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

    notifyStudentOperation(result, "update");

    return result;
  }

  // Delete student
  function handleDeleteStudent(studentId) {
    const result = deleteStudent(studentId);

    notifyStudentOperation(result, "delete");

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
            <Route path="*" element={<NotFound />} />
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

