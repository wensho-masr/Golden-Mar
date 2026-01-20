
import React, { useState } from 'react';
import { Invoice, InvoiceStatus } from '../types';
import { Search, Eye, Trash2, FileDown, MoreVertical, X } from 'lucide-react';

interface Props {
  invoices: Invoice[];
  onUpdateStatus: (id: string, status: InvoiceStatus) => void;
  onDelete: (id: string) => void;
}

const InvoiceHistory: React.FC<Props> = ({ invoices, onUpdateStatus, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const filteredInvoices = invoices.filter(inv => 
    inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.id.includes(searchTerm)
  );

  const handleExportPDF = (invoice: Invoice) => {
    // Basic browser print function as a reliable PDF export for Arabic
    // This allows the user to 'Save as PDF' with system rendering
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <html dir="rtl" lang="ar">
        <head>
          <title>فاتورة - ${invoice.customerName}</title>
          <style>
            body { font-family: 'Cairo', sans-serif; padding: 40px; color: #000; }
            .header { text-align: center; border-bottom: 2px solid #1A73E8; padding-bottom: 20px; margin-bottom: 30px; }
            .info { display: flex; justify-content: space-between; margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: right; }
            th { bg-color: #f8f9fa; }
            .total { text-align: left; font-size: 24px; font-weight: bold; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>فاتورة ضريبية</h1>
            <p>رقم الفاتورة: #${invoice.id.slice(-6)}</p>
            <p>التاريخ: ${new Date(invoice.date).toLocaleDateString('ar-EG')}</p>
          </div>
          <div class="info">
            <div>
              <h3>العميل: ${invoice.customerName}</h3>
              <p>الهاتف: ${invoice.customerPhone}</p>
              <p>العنوان: ${invoice.customerAddress}</p>
            </div>
            <div>
              <h3>الحالة: ${invoice.status}</h3>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>الصنف</th>
                <th>السعر</th>
                <th>الكمية</th>
                <th>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.products.map(p => `
                <tr>
                  <td>${p.name}</td>
                  <td>${p.price.toLocaleString()}</td>
                  <td>${p.qty}</td>
                  <td>${(p.price * p.qty).toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="total">
            الإجمالي الكلي: ${invoice.total.toLocaleString()} ج.م
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
        <Search className="text-gray-400" size={20} />
        <input 
          type="text"
          placeholder="ابحث باسم العميل أو رقم الفاتورة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full outline-none text-lg"
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-4 font-bold text-gray-600">التاريخ</th>
                <th className="px-6 py-4 font-bold text-gray-600">العميل</th>
                <th className="px-6 py-4 font-bold text-gray-600">القيمة</th>
                <th className="px-6 py-4 font-bold text-gray-600">الحالة</th>
                <th className="px-6 py-4 font-bold text-gray-600 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {new Date(inv.date).toLocaleDateString('ar-EG')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold">{inv.customerName}</div>
                    <div className="text-xs opacity-50">{inv.customerPhone}</div>
                  </td>
                  <td className="px-6 py-4 font-extrabold text-lg">
                    {inv.total.toLocaleString()} ج.م
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={inv.status}
                      onChange={(e) => onUpdateStatus(inv.id, e.target.value as InvoiceStatus)}
                      className={`px-3 py-1 rounded-lg text-sm font-bold outline-none border ${
                        inv.status === InvoiceStatus.COLLECTED ? 'bg-green-50 text-green-700 border-green-200' :
                        inv.status === InvoiceStatus.DELIVERED ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                        'bg-yellow-50 text-yellow-700 border-yellow-200'
                      }`}
                    >
                      {Object.values(InvoiceStatus).map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => setSelectedInvoice(inv)}
                        className="p-2 hover:bg-blue-50 text-[#1A73E8] rounded-lg transition-colors"
                        title="عرض التفاصيل"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        onClick={() => handleExportPDF(inv)}
                        className="p-2 hover:bg-gray-50 text-gray-600 rounded-lg transition-colors"
                        title="تصدير PDF"
                      >
                        <FileDown size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          if (confirm('هل أنت متأكد من حذف هذه الفاتورة نهائياً؟')) {
                            onDelete(inv.id);
                          }
                        }}
                        className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                        title="حذف"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-4 left-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
            <div className="p-8 space-y-6">
              <div className="text-center border-b pb-6">
                <h2 className="text-2xl font-black mb-2">تفاصيل الفاتورة</h2>
                <p className="opacity-60">رقم الفاتورة: #{selectedInvoice.id.slice(-6)}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-bold opacity-50 mb-1">العميل</p>
                  <p className="text-lg font-bold">{selectedInvoice.customerName}</p>
                  <p>{selectedInvoice.customerPhone}</p>
                </div>
                <div className="text-left">
                  <p className="font-bold opacity-50 mb-1">التاريخ</p>
                  <p className="text-lg font-bold">{new Date(selectedInvoice.date).toLocaleDateString('ar-EG')}</p>
                  <p className={`font-bold ${
                    selectedInvoice.status === InvoiceStatus.COLLECTED ? 'text-green-600' : 'text-blue-600'
                  }`}>{selectedInvoice.status}</p>
                </div>
              </div>

              <div className="border rounded-xl overflow-hidden">
                <table className="w-full text-right">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 font-bold">الصنف</th>
                      <th className="px-4 py-3 font-bold text-center">الكمية</th>
                      <th className="px-4 py-3 font-bold">السعر</th>
                      <th className="px-4 py-3 font-bold">المجموع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.products.map((p, idx) => (
                      <tr key={idx} className="border-b last:border-0">
                        <td className="px-4 py-3 font-bold">{p.name}</td>
                        <td className="px-4 py-3 text-center">{p.qty}</td>
                        <td className="px-4 py-3">{p.price.toLocaleString()}</td>
                        <td className="px-4 py-3 font-bold">{(p.price * p.qty).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-center bg-blue-50 p-6 rounded-2xl">
                <span className="text-xl font-bold">الإجمالي الكلي</span>
                <span className="text-3xl font-black text-[#1A73E8]">{selectedInvoice.total.toLocaleString()} ج.م</span>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => handleExportPDF(selectedInvoice)}
                  className="flex-1 bg-primary text-white-force font-bold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <FileDown size={20} />
                  طباعة الفاتورة
                </button>
                <button 
                  onClick={() => setSelectedInvoice(null)}
                  className="flex-1 bg-gray-100 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceHistory;
