import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => (
  <nav className="flex flex-col space-y-2 p-4 bg-app-ui-primary text-app-ui-primary-foreground h-full">
    <Link to="/" className="block p-2 rounded-md hover:bg-app-ui-primary/80 transition-colors">
      Dashboard
    </Link>
    <Link to="/goals" className="block p-2 rounded-md hover:bg-app-ui-primary/80 transition-colors">
      Goals
    </Link>
    <Link to="/topics" className="block p-2 rounded-md hover:bg-app-ui-primary/80 transition-colors">
      Topics
    </Link>
  </nav>
);

export default Sidebar;