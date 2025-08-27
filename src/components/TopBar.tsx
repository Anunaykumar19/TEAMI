import React from "react";
import { Button } from "@/components/ui/button";

const TopBar = () => (
  <div className="flex items-center justify-between p-4 bg-app-ui-primary text-app-ui-primary-foreground shadow-md">
    <h1 className="text-xl font-bold">Team Work Tracker</h1>
    <Button className="bg-app-ui-primary-foreground text-app-ui-primary hover:bg-app-ui-primary-foreground/90 transition-colors">
      Add Task
    </Button>
  </div>
);

export default TopBar;