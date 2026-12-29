import {
  useLocation,
  useOutlet,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MobileNavbar from "./MobileNavbar";

import BackgroundEffects from "../common/BackgroundEffects";
import PageTransition from "../common/PageTransition";

import { profile } from "../../data/profile";

import ScrollProgress from "../common/ScrollProgress";
import BackToTop from "../common/BackToTop";

export default function MainLayout() {
  const location = useLocation();

  const outlet = useOutlet();

  return (
    <>
      <BackgroundEffects />
      <ScrollProgress />

      <div className="portfolio-shell relative z-10">

        <Sidebar />

        <main className="portfolio-content panel">

          <Navbar />

          <div className="page-content">

            <AnimatePresence
              mode="wait"
              initial={false}
            >

              <PageTransition key={location.pathname}>
                {outlet}
              </PageTransition>

            </AnimatePresence>

            <footer className="mt-12 border-t border-border pt-6">

              <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

                <p className="text-xs text-muted">
                  © {new Date().getFullYear()}{" "}
                  {profile.name}. All rights reserved.
                </p>

                <p className="text-[10px] uppercase tracking-wider text-muted">
                  Designed to create.
                  <span className="ml-1 text-primary">
                    Built to innovate.
                  </span>
                </p>

              </div>

            </footer>

          </div>

        </main>

      </div>

      <MobileNavbar />
      <BackToTop />

    </>
  );
}
