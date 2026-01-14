import React from 'react';

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Total Members</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">1,284</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Active Staff</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">24</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Monthly Revenue</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">$12,450</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
