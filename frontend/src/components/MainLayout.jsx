import React, { useEffect, useState } from "react";
import Header from "./Header";
import Customer from "@/pages/Customer";
import Provider from "@/pages/Provider";
import Admin from "@/pages/Admin";

const MainLayout = () => {
  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || "customer";
  });

  useEffect(() => {
    if (role) {
      localStorage.setItem("role", role);
    }
  }, [role]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header role={role} setRole={setRole} />
      <main className="flex-1 overflow-hidden px-6 mt-4 border mx-4 py-4">
        {role === "customer" && <Customer />}
        {role === "provider" && <Provider />}
        {role === "admin" && <Admin />}
      </main>
    </div>
  );
};

export default MainLayout;
