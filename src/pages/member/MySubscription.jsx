import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const MySubscription = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchSubscription();
  }, [user]);

  const fetchSubscription = async () => {
    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .select(`
          *,
          membership_type:membership_types (*)
        `)
        .eq('member_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      setSubscription(data);
    } catch (error) {
      console.error('Error fetching subscription:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm font-medium"><CheckCircle2 size={16} /> Active</span>;
      case 'expired':
        return <span className="flex items-center gap-1 text-red-600 bg-red-50 px-3 py-1 rounded-full text-sm font-medium"><AlertCircle size={16} /> Expired</span>;
      default:
        return <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-3 py-1 rounded-full text-sm font-medium"><Clock size={16} /> {status}</span>;
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">My Subscription</h1>

      {subscription ? (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="bg-blue-600 p-8 text-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">Current Plan</p>
                <h2 className="text-3xl font-bold mt-1">{subscription.membership_type.name}</h2>
              </div>
              {getStatusBadge(subscription.status)}
            </div>
          </div>
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-slate-500 text-sm">Start Date</p>
                <p className="text-lg font-semibold text-slate-900">{new Date(subscription.start_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Expiry Date</p>
                <p className="text-lg font-semibold text-slate-900">{new Date(subscription.end_date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-100">
              <p className="text-slate-500 text-sm mb-2">Plan Details</p>
              <p className="text-slate-700">{subscription.membership_type.description}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-200 text-center">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={32} className="text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">No Active Subscription</h2>
          <p className="text-slate-500 mt-2 mb-6">You don't have an active membership plan yet.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Browse Plans
          </button>
        </div>
      )}
    </div>
  );
};

export default MySubscription;
