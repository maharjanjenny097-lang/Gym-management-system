import React from 'react';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children, role }) => {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role={role} />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
