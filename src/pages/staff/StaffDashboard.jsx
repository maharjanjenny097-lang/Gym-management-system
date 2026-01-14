import React from 'react';

const StaffDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Staff Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Assigned Members</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">42</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Today's Classes</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">4</p>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
