import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-lg mt-2">Oops Page not found</p>
      <a href="/" className="text-primary underline hover:text-primary/80 mt-4">
        Go back home
      </a>
    </div>
  );
};

export default NotFound;
