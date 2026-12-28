import {
  Routes,
  Route,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import MainLayout from "./components/layout/MainLayout";
import ScrollToTop from "./components/common/ScrollToTop";

import About from "./pages/About";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ProjectDetails from "./pages/ProjectDetails";

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,

          style: {
            background: "#1e1e21",
            color: "#f5f5f5",
            border: "1px solid #2c2c30",
            borderRadius: "12px",
            fontSize: "14px",
          },

          success: {
            iconTheme: {
              primary: "#f5c542",
              secondary: "#0c0c0e",
            },
          },

          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#f5f5f5",
            },
          },
        }}
      />

      <Routes>

        <Route path="/" element={<MainLayout />}>

          <Route
            index
            element={<About />}
          />

          <Route
            path="resume"
            element={<Resume />}
          />

          <Route
            path="projects"
            element={<Projects />}
          />

          <Route
            path="projects/:slug"
            element={<ProjectDetails />}
          />

          <Route
            path="skills"
            element={<Skills />}
          />

          <Route
            path="achievements"
            element={<Achievements />}
          />

          <Route
            path="contact"
            element={<Contact />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Route>

      </Routes>
    </>
  );
}
