import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { DollarSign, CreditCard, Wallet, Search } from 'lucide-react';

const BillingManagement = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, count: 0 });

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const { data, error } = await supabase
        .from('payments')
        .select(`
          *,
          subscription:subscriptions (
            member:profiles (full_name)
          )
        `)
        .order('payment_date', { ascending: false });

      if (error) throw error;
      setPayments(data);
      
      const total = data.reduce((sum, p) => sum + Number(p.amount), 0);
      setStats({ total, count: data.length });
    } catch (error) {
      console.error('Error fetching payments:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const getPaymentIcon = (method) => {
    switch (method) {
      case 'card': return <CreditCard size={18} className="text-blue-500" />;
      case 'online_wallet': return <Wallet size={18} className="text-purple-500" />;
      default: return <DollarSign size={18} className="text-green-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Billing & Payments</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Total Revenue</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">${stats.total.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-slate-500 text-sm font-medium">Total Transactions</h3>
          <p className="text-3xl font-bold text-slate-900 mt-2">{stats.count}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-slate-900">Recent Transactions</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search payments..." 
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm uppercase font-medium">
              <tr>
                <th className="px-6 py-4">Invoice #</th>
                <th className="px-6 py-4">Member</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                  </td>
                </tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">No transactions found</td>
                </tr>
              ) : (
                payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">INV-{payment.invoice_number.toString().padStart(5, '0')}</td>
                    <td className="px-6 py-4 text-slate-600">{payment.subscription?.member?.full_name || 'Unknown'}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">${payment.amount}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 capitalize text-slate-600">
                        {getPaymentIcon(payment.payment_method)}
                        {payment.payment_method.replace('_', ' ')}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(payment.payment_date).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BillingManagement;
