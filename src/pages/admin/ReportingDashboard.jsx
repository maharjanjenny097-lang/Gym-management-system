import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { BarChart3, TrendingUp, Users, Calendar } from 'lucide-react';

const ReportingDashboard = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeSubscriptions: 0,
    totalRevenue: 0,
    todayAttendance: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [members, subs, payments, attendance] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact' }).eq('role', 'member'),
        supabase.from('subscriptions').select('id', { count: 'exact' }).eq('status', 'active'),
        supabase.from('payments').select('amount'),
        supabase.from('attendance').select('id', { count: 'exact' }).gte('check_in', new Date().toISOString().split('T')[0])
      ]);

      setStats({
        totalMembers: members.count || 0,
        activeSubscriptions: subs.count || 0,
        totalRevenue: payments.data?.reduce((sum, p) => sum + Number(p.amount), 0) || 0,
        todayAttendance: attendance.count || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { label: 'Total Members', value: stats.totalMembers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Subscriptions', value: stats.activeSubscriptions, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: BarChart3, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: "Today's Attendance", value: stats.todayAttendance, icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Reporting & Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className={`${card.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <card.icon className={card.color} size={24} />
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{card.label}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{loading ? '...' : card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80 flex flex-col items-center justify-center text-slate-400">
          <BarChart3 size={48} className="mb-4 opacity-20" />
          <p>Revenue Growth Chart (Coming Soon)</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80 flex flex-col items-center justify-center text-slate-400">
          <Users size={48} className="mb-4 opacity-20" />
          <p>Member Retention Chart (Coming Soon)</p>
        </div>
      </div>
    </div>
  );
};

export default ReportingDashboard;
