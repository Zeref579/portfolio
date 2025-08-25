import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import arjavLogo from "@/assets/arjav-logo.jpg";

const navigationItems = [
  { id: "/", label: "Home" },
  { id: "/about", label: "About" },
  { id: "/skills", label: "Skills" },
  { id: "/projects", label: "Projects" },
  { id: "/contact", label: "Contact" },
  { id: "/cv", label: "CV" },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-glass mx-1 sm:mx-4 mt-1 sm:mt-4 rounded-xl sm:rounded-2xl">
      <div className="px-2 sm:px-6 py-2 sm:py-4">
        <div className="flex items-center justify-center w-full">
          <div className="flex items-center gap-1 sm:gap-2 flex-wrap justify-center max-w-full">
          {navigationItems.map((item) => (
            <Button
              key={item.id}
              variant={location.pathname === item.id ? "default" : "ghost"}
              size="sm"
              asChild
              className={`
                transition-all duration-300 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm
                px-2 sm:px-3 py-1 sm:py-2 min-w-0 flex-shrink-0
                ${location.pathname === item.id 
                  ? "bg-primary text-primary-foreground shadow-glow-cyan" 
                  : "text-foreground/80 hover:text-foreground hover:bg-space-light/50"
                }
              `}
            >
              <Link to={item.id} className="whitespace-nowrap">{item.label}</Link>
            </Button>
          ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
