import React, { useEffect } from "react";
import { Footer, Header, Nav, Notification } from "../components";
import { Outlet } from "react-router-dom";


const Dashboard = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="w-full">
        <Header />
        <Nav />
      </header>
      <main className="flex-1 overflow-auto p-4 max-h-screen">
        <Outlet />
      </main>
      <footer className="w-full">
        <Footer />
      </footer>
    </div>
  );
};

export default Dashboard;
