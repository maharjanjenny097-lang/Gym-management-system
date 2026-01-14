import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Search, UserCheck, UserMinus, Clock } from 'lucide-react';

const AttendanceTracking = () => {
  const [members, setMembers] = useState([]);
  const [activeAttendance, setActiveAttendance] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch all members
      const { data: membersData } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'member');
      
      // Fetch active attendance (checked in but not out)
      const { data: attendanceData } = await supabase
        .from('attendance')
        .select('*, member:profiles(full_name)')
        .is('check_out', null);

      setMembers(membersData || []);
      setActiveAttendance(attendanceData || []);
    } catch (error) {
      console.error('Error fetching attendance data:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async (memberId) => {
    try {
      const { error } = await supabase
        .from('attendance')
        .insert([{ member_id: memberId }]);
      if (error) throw error;
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleCheckOut = async (attendanceId) => {
    try {
      const { error } = await supabase
        .from('attendance')
        .update({ check_out: new Date().toISOString() })
        .eq('id', attendanceId);
      if (error) throw error;
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredMembers = members.filter(m => 
    m.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Attendance Tracking</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Check-in Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <UserCheck className="text-blue-600" /> Member Check-in
          </h2>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search members..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="max-h-96 overflow-y-auto space-y-2">
            {filteredMembers.map(member => {
              const isActive = activeAttendance.some(a => a.member_id === member.id);
              return (
                <div key={member.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <p className="font-medium text-slate-900">{member.full_name}</p>
                    <p className="text-xs text-slate-500">{member.id.slice(0, 8)}</p>
                  </div>
                  <button
                    disabled={isActive}
                    onClick={() => handleCheckIn(member.id)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive 
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {isActive ? 'Checked In' : 'Check In'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Members Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="text-green-600" /> Currently in Gym ({activeAttendance.length})
          </h2>
          <div className="max-h-[450px] overflow-y-auto space-y-2">
            {activeAttendance.length === 0 ? (
              <p className="text-center py-8 text-slate-500">No members currently checked in</p>
            ) : (
              activeAttendance.map(record => (
                <div key={record.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                  <div>
                    <p className="font-medium text-slate-900">{record.member?.full_name}</p>
                    <p className="text-xs text-slate-500">
                      In: {new Date(record.check_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCheckOut(record.id)}
                    className="flex items-center gap-1 px-4 py-1.5 bg-white text-red-600 border border-red-200 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                  >
                    <UserMinus size={16} /> Check Out
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTracking;
