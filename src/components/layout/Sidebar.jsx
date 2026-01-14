import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCircle, 
  Calendar, 
  Dumbbell, 
  ClipboardList, 
  Settings,
  LogOut
} from 'lucide-react';
import { cn } from '../../lib/utils';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const menuItems = {
    admin: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
      { icon: Users, label: 'Staff Management', path: '/admin/staff' },
      { icon: UserCircle, label: 'Member Management', path: '/admin/members' },
      { icon: ClipboardList, label: 'Reports', path: '/admin/reports' },
      { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ],
    staff: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/staff' },
      { icon: Users, label: 'My Members', path: '/staff/members' },
      { icon: Calendar, label: 'Classes', path: '/staff/classes' },
      { icon: Dumbbell, label: 'Workouts', path: '/staff/workouts' },
    ],
    member: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/member' },
      { icon: Calendar, label: 'My Schedule', path: '/member/schedule' },
      { icon: Dumbbell, label: 'Workout Plan', path: '/member/workout' },
      { icon: UserCircle, label: 'Profile', path: '/member/profile' },
    ],
  };

  const items = menuItems[role] || [];

  return (
    <div className="flex flex-col h-screen w-64 bg-slate-900 text-white">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-500">GymFlow</h1>
        <p className="text-xs text-slate-400 mt-1 capitalize">{role} Portal</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
              location.pathname === item.path 
                ? "bg-blue-600 text-white" 
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
