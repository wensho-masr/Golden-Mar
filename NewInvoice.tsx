
import React, { useState, useMemo, useEffect } from 'react';
import { Customer, Invoice, Product, InvoiceStatus } from '../types';
import { Plus, Trash2, Save, User } from 'lucide-react';

interface Props {
  customers: Customer[];
  onSave: (invoice: Invoice) => void;
}

const NewInvoice: React.FC<Props> = ({ customers, onSave }) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: '', price: 0, qty: 1 }
  ]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Auto-fill logic
  useEffect(() => {
    const match = customers.find(c => c.name === customerName);
    if (match) {
      setPhone(match.phone);
      setAddress(match.address);
    }
  }, [customerName, customers]);

  const filteredCustomers = useMemo(() => {
    if (!customerName) return [];
    return customers.filter(c => c.name.includes(customerName));
  }, [customerName, customers]);

  const addProductRow = () => {
    setProducts([...products, { id: Date.now().toString(), name: '', price: 0, qty: 1 }]);
  };

  const removeProductRow = (id: string) => {
    if (products.length > 1) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const updateProduct = (id: string, field: keyof Product, value: any) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const grandTotal = useMemo(() => {
    return products.reduce((sum, p) => sum + (p.price * p.qty), 0);
  }, [products]);

  const handleSave = () => {
    if (!customerName || !phone || products.some(p => !p.name)) {
      alert('يرجى ملء جميع البيانات الأساسية');
      return;
    }

    const invoice: Invoice = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      customerName,
      customerPhone: phone,
      customerAddress: address,
      products,
      total: grandTotal,
      status: InvoiceStatus.PENDING
    };

    onSave(invoice);
    alert('تم حفظ الفاتورة بنجاح');
    // Reset form
    setCustomerName('');
    setPhone('');
    setAddress('');
    setProducts([{ id: '1', name: '', price: 0, qty: 1 }]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-2 border-b pb-4">
          <User className="text-[#1A73E8]" />
          بيانات العميل
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative">
            <label className="block text-sm font-bold mb-2">اسم العميل</label>
            <input 
              type="text" 
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#1A73E8] outline-none"
              placeholder="ابحث أو أدخل اسم جديد"
            />
            {showSuggestions && filteredCustomers.length > 0 && (
              <ul className="absolute z-10 w-full bg-white border rounded-lg shadow-xl mt-1 max-h-48 overflow-y-auto">
                {filteredCustomers.map(c => (
                  <li 
                    key={c.id}
                    onClick={() => {
                      setCustomerName(c.name);
                      setShowSuggestions(false);
                    }}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer border-b last:border-0"
                  >
                    {c.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">رقم التليفون</label>
            <input 
              type="text" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#1A73E8] outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">العنوان</label>
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#1A73E8] outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
        <h3 className="text-xl font-bold border-b pb-4">المنتجات</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 font-semibold">اسم المنتج</th>
                <th className="px-4 py-3 font-semibold w-24">السعر</th>
                <th className="px-4 py-3 font-semibold w-24">الكمية</th>
                <th className="px-4 py-3 font-semibold w-32">المجموع</th>
                <th className="px-4 py-3 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="px-4 py-3">
                    <input 
                      type="text" 
                      value={p.name}
                      onChange={(e) => updateProduct(p.id, 'name', e.target.value)}
                      placeholder="اسم الصنف"
                      className="w-full bg-transparent outline-none focus:text-[#1A73E8]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input 
                      type="number" 
                      value={p.price}
                      onChange={(e) => updateProduct(p.id, 'price', Number(e.target.value))}
                      className="w-full bg-transparent outline-none font-bold"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input 
                      type="number" 
                      value={p.qty}
                      onChange={(e) => updateProduct(p.id, 'qty', Number(e.target.value))}
                      className="w-full bg-transparent outline-none font-bold"
                    />
                  </td>
                  <td className="px-4 py-3 font-bold text-lg">
                    {(p.price * p.qty).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <button 
                      onClick={() => removeProductRow(p.id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t">
          <button 
            onClick={addProductRow}
            className="flex items-center gap-2 text-[#1A73E8] font-bold px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Plus size={20} />
            إضافة صنف
          </button>
          
          <div className="text-left space-y-1">
            <p className="text-sm opacity-60">الإجمالي الكلي</p>
            <p className="text-3xl font-extrabold text-[#1A73E8]">{grandTotal.toLocaleString()} ج.م</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          className="bg-primary text-white-force font-bold px-10 py-4 rounded-xl shadow-lg shadow-blue-200 hover:scale-105 active:scale-95 transition-transform flex items-center gap-3"
        >
          <Save size={24} />
          حفظ الفاتورة
        </button>
      </div>
    </div>
  );
};

export default NewInvoice;
