
import React, { useState } from 'react';
import { Customer } from '../types';
import { Search, User, Phone, MapPin } from 'lucide-react';

interface Props {
  customers: Customer[];
}

const CustomerList: React.FC<Props> = ({ customers }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
        <Search className="text-gray-400" size={20} />
        <input 
          type="text"
          placeholder="ابحث باسم العميل أو رقم الهاتف..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full outline-none text-lg"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((customer) => (
            <div key={customer.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#1A73E8] group-hover:bg-[#1A73E8] group-hover:text-white transition-colors">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{customer.name}</h3>
                  <p className="text-xs opacity-50">عميل مسجل</p>
                </div>
              </div>
              
              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-center gap-3 opacity-70">
                  <Phone size={16} className="text-[#1A73E8]" />
                  <span className="font-bold">{customer.phone}</span>
                </div>
                <div className="flex items-center gap-3 opacity-70">
                  <MapPin size={16} className="text-[#1A73E8]" />
                  <span>{customer.address || 'لا يوجد عنوان مسجل'}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center opacity-40">
            <User size={64} className="mx-auto mb-4" />
            <p className="text-xl">لا يوجد عملاء مسجلين حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerList;
