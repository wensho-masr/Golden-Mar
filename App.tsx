
import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FilePlus, 
  History, 
  Users, 
  Menu, 
  X 
} from 'lucide-react';
import Dashboard from '.Dashboard';
import NewInvoice from '.NewInvoice';
import InvoiceHistory from '.InvoiceHistory';
import CustomerList from '.CustomerList';
import { Invoice, Customer } from './types';

const App: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem('invoices');
    return saved ? JSON.parse(saved) : [];
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('customers');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('customers', JSON.stringify(customers));
  }, [customers]);

  const addInvoice = (invoice: Invoice) => {
    setInvoices(prev => [invoice, ...prev]);
    
    // Manage unique customers
    setCustomers(prev => {
      const exists = prev.find(c => c.name === invoice.customerName);
      if (exists) return prev;
      const newCustomer: Customer = {
        id: Date.now().toString(),
        name: invoice.customerName,
        phone: invoice.customerPhone,
        address: invoice.customerAddress
      };
      return [newCustomer, ...prev];
    });
  };

  const updateInvoiceStatus = (id: string, status: any) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status } : inv));
  };

  const deleteInvoice = (id: string) => {
    setInvoices(prev => prev.filter(inv => inv.id !== id));
  };

  const navItems = [
    { path: '/', label: 'الإحصائيات', icon: <LayoutDashboard size={20} /> },
    { path: '/new-invoice', label: 'فاتورة جديدة', icon: <FilePlus size={20} /> },
    { path: '/invoices', label: 'سجل الفواتير', icon: <History size={20} /> },
    { path: '/customers', label: 'قاعدة بيانات العملاء', icon: <Users size={20} /> },
  ];

  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 right-0 z-50 w-64 bg-[#1A73E8] transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white-force mb-8 text-center">نظام الفواتير</h1>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${location.pathname === item.path 
                    ? 'bg-white/20 text-white-force' 
                    : 'text-white/80 hover:bg-white/10 text-white-force'}
                `}
              >
                {item.icon}
                <span className="font-semibold">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 lg:px-10 sticky top-0 z-30">
          <button 
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">
              {navItems.find(item => item.path === location.pathname)?.label || 'الرئيسية'}
            </h2>
          </div>
          <div className="text-sm font-medium opacity-70">
            {new Date().toLocaleDateString('ar-EG', { dateStyle: 'full' })}
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard invoices={invoices} />} />
            <Route path="/new-invoice" element={<NewInvoice customers={customers} onSave={addInvoice} />} />
            <Route path="/invoices" element={<InvoiceHistory invoices={invoices} onUpdateStatus={updateInvoiceStatus} onDelete={deleteInvoice} />} />
            <Route path="/customers" element={<CustomerList customers={customers} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
