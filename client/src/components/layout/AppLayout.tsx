import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import PlayerBar from "./PlayerBar";

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background-cream">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 pb-28">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Global Music Player */}
      <PlayerBar />
    </div>
  );
};

export default AppLayout;
