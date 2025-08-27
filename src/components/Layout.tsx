import React from "react";
import { Outlet } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

const Layout = () => {
  const isMobile = useIsMobile();

  return (
    <div className="flex min-h-screen">
      {isMobile ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="absolute top-4 left-4 z-50 text-app-foreground hover:bg-transparent">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 bg-app-ui-primary border-none">
            <Sidebar />
          </SheetContent>
        </Sheet>
      ) : (
        <aside className="w-64 flex-shrink-0 shadow-lg">
          <Sidebar />
        </aside>
      )}
      <div className="flex flex-col flex-grow">
        <TopBar />
        <main className="flex-grow p-6 text-app-foreground">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;