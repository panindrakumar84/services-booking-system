import React from "react";

const Header = ({ role, setRole }) => {
  return (
    <div>
      <header className=" h-14 border-b flex justify-between px-4 items-center">
        <h1 className="text-2xl font-medium">Booking System</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 font-medium">User Type:</span>
          <select
            className="border px-2 py-1 rounded"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="customer">Customer</option>
            <option value="provider">Provider</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </header>
    </div>
  );
};

export default Header;
