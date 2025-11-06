
import React, { useState } from 'react';
import { User } from '../types';

interface UserFormModalProps {
  user: User | null;
  onClose: () => void;
  onSave: (user: User) => void;
  role: 'artist' | 'staff';
}

const UserFormModal: React.FC<UserFormModalProps> = ({ user, onClose, onSave, role }) => {
  const [formData, setFormData] = useState<Omit<User, 'id' | 'role'>>({
    name: user?.name || '',
    email: user?.email || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: user?.id || '', role });
  };

  const title = `${user ? 'Chỉnh sửa' : 'Thêm'} ${role === 'artist' ? 'Nghệ sĩ' : 'Nhân viên'}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="w-full max-w-lg p-6 mx-4 bg-secondary rounded-lg shadow-xl">
        <h2 className="mb-4 text-xl font-bold">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-text-secondary">Tên</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 text-white placeholder-gray-400 border border-gray-600 rounded-md bg-accent focus:outline-none focus:ring-highlight focus:border-highlight"
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-text-secondary">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 text-white placeholder-gray-400 border border-gray-600 rounded-md bg-accent focus:outline-none focus:ring-highlight focus:border-highlight"
            />
          </div>
          <div className="flex justify-end pt-4 space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-medium text-gray-300 transition-colors bg-gray-600 rounded-md hover:bg-gray-700"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 font-medium text-white transition-colors rounded-md bg-highlight hover:bg-blue-600"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserFormModal;
