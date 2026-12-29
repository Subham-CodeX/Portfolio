import { NavLink } from "react-router-dom";

import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import { navigation } from "../../data/navigation";

export default function MobileNavbar() {
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Mobile navigation"
      className="mobile-navbar"
    >

      {navigation.map((item) => {
        const Icon = item.icon;

        const mobileLabel =
          item.mobileLabel ||
          (item.label === "Achievements"
            ? "Awards"
            : item.label);

        return (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === "/"}
            aria-label={item.label}

            className={({ isActive }) => `
              relative
              flex
              min-w-0
              min-h-12
              flex-1
              flex-col
              items-center
              justify-center
              gap-1.5
              rounded-xl
              px-1
              py-2
              transition-colors
              motion-reduce:transition-none
              ${
                isActive
                  ? "text-primary"
                  : "text-muted hover:text-heading"
              }
            `}
          >

            {({ isActive }) => (
              <>

                <div className="relative flex h-7 w-10 items-center justify-center">

                  {isActive && (
                    <Motion.span
                      layoutId={
                        reduceMotion
                          ? undefined
                          : "mobile-active-nav"
                      }

                      className="pointer-events-none absolute inset-0 rounded-lg bg-primary/15"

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
                    size={20}
                    strokeWidth={
                      isActive ? 2 : 1.6
                    }
                    className="relative z-10"
                    aria-hidden="true"
                  />

                </div>

                <span className="relative max-w-full truncate text-center text-[9px] font-medium min-[380px]:text-[10px]">

                  {mobileLabel}

                </span>

              </>
            )}

          </NavLink>
        );
      })}

    </nav>
  );
}