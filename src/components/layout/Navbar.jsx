import { NavLink } from "react-router-dom";

import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import { navigation } from "../../data/navigation";

export default function Navbar() {
  const reduceMotion = useReducedMotion();

  return (
    <header className="desktop-navbar">

      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-end gap-1"
      >

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === "/"}

              className={({ isActive }) =>
                `nav-link relative ${
                  isActive
                    ? "text-primary"
                    : "text-muted hover:text-heading"
                }`
              }
            >

              {({ isActive }) => (
                <>

                  {isActive && (
                    <Motion.span
                      layoutId={
                        reduceMotion
                          ? undefined
                          : "desktop-active-nav"
                      }

                      className="pointer-events-none absolute inset-0 rounded-[10px] border border-primary/15 bg-primary/10"

                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }
                      }

                      aria-hidden="true"
                    />
                  )}


                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    className="relative z-10"
                    aria-hidden="true"
                  />


                  <span className="relative z-10">
                    {item.label}
                  </span>

                </>
              )}

            </NavLink>
          );
        })}

      </nav>

    </header>
  );
}