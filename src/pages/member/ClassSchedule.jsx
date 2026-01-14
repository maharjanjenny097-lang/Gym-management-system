import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';

const ClassSchedule = () => {
  const { user } = useAuth();
  const [classes, setClasses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const { data: classesData } = await supabase
        .from('classes')
        .select('*, trainer:profiles(full_name)')
        .gte('start_time', new Date().toISOString())
        .order('start_time', { ascending: true });

      const { data: bookingsData } = await supabase
        .from('class_bookings')
        .select('*')
        .eq('member_id', user.id);

      setClasses(classesData || []);
      setBookings(bookingsData || []);
    } catch (error) {
      console.error('Error fetching classes:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (classId) => {
    try {
      const { error } = await supabase
        .from('class_bookings')
        .insert([{ class_id: classId, member_id: user.id }]);
      if (error) throw error;
      fetchClasses();
    } catch (error) {
      alert(error.message);
    }
  };

  const isBooked = (classId) => bookings.some(b => b.class_id === classId);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Class Schedule</h1>

      {loading ? (
        <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map(cls => (
            <div key={cls.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{cls.name}</h3>
                  {isBooked(cls.id) && (
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <CheckCircle size={12} /> BOOKED
                    </span>
                  )}
                </div>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{cls.description}</p>
                
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-500" />
                    {new Date(cls.start_time).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-500" />
                    {new Date(cls.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - 
                    {new Date(cls.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-blue-500" />
                    Trainer: {cls.trainer?.full_name || 'TBA'}
                  </div>
                </div>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <button
                  disabled={isBooked(cls.id)}
                  onClick={() => handleBooking(cls.id)}
                  className={`w-full py-2 rounded-lg font-medium transition-colors ${
                    isBooked(cls.id)
                      ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {isBooked(cls.id) ? 'Already Booked' : 'Book Class'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClassSchedule;
