import React from 'react';

const MemberDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Welcome back, Alex!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Current Plan</h3>
          <p className="text-xl font-bold text-slate-900 mt-2">Premium Yearly</p>
          <p className="text-sm text-slate-400 mt-1">Expires in 245 days</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Next Session</h3>
          <p className="text-xl font-bold text-slate-900 mt-2">HIIT Training</p>
          <p className="text-sm text-slate-400 mt-1">Today at 5:00 PM</p>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;
