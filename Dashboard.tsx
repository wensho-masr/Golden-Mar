
import React, { useState, useMemo } from 'react';
import { Invoice } from '../types';
import { TrendingUp, FileText, CheckCircle, Clock } from 'lucide-react';

interface Props {
  invoices: Invoice[];
}

const Dashboard: React.FC<Props> = ({ invoices }) => {
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => inv.date.split('T')[0] === filterDate);
  }, [invoices, filterDate]);

  const totalAmount = useMemo(() => {
    return invoices.reduce((sum, inv) => sum + inv.total, 0);
  }, [invoices]);

  const dailyTotal = useMemo(() => {
    return filteredInvoices.reduce((sum, inv) => sum + inv.total, 0);
  }, [filteredInvoices]);

  const stats = [
    { label: 'إجمالي الفواتير', value: invoices.length, icon: <FileText className="text-[#1A73E8]" />, bg: 'bg-blue-50' },
    { label: 'المبلغ الإجمالي (جميع الأوقات)', value: `${totalAmount.toLocaleString()} ج.م`, icon: <TrendingUp className="text-[#1A73E8]" />, bg: 'bg-blue-50' },
    { label: 'فواتير اليوم', value: filteredInvoices.length, icon: <Clock className="text-[#1A73E8]" />, bg: 'bg-blue-50' },
    { label: 'إجمالي اليوم المختار', value: `${dailyTotal.toLocaleString()} ج.م`, icon: <CheckCircle className="text-[#1A73E8]" />, bg: 'bg-blue-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className={`p-6 rounded-2xl border border-gray-100 bg-white shadow-sm flex items-center gap-4`}>
            <div className={`p-3 rounded-xl ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-medium opacity-60">{stat.label}</p>
              <h3 className="text-xl font-bold">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h3 className="text-lg font-bold">إحصائيات اليوم</h3>
          <div className="flex items-center gap-2">
            <label className="text-sm font-semibold whitespace-nowrap">تصفية بالتاريخ:</label>
            <input 
              type="date" 
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#1A73E8] outline-none"
            />
          </div>
        </div>

        {filteredInvoices.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 border-b">
                  <th className="px-4 py-3 font-semibold">رقم الفاتورة</th>
                  <th className="px-4 py-3 font-semibold">العميل</th>
                  <th className="px-4 py-3 font-semibold">الإجمالي</th>
                  <th className="px-4 py-3 font-semibold">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium">#{inv.id.slice(-6)}</td>
                    <td className="px-4 py-3">{inv.customerName}</td>
                    <td className="px-4 py-3 font-bold">{inv.total.toLocaleString()} ج.م</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        inv.status === 'تم تحصيل الأموال' ? 'bg-green-100 text-green-700' :
                        inv.status === 'تم التوصيل' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 opacity-50">
            <FileText size={48} className="mx-auto mb-4" />
            <p>لا توجد فواتير في هذا التاريخ</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
