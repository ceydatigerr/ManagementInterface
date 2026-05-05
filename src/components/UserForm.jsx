import { useState, useEffect } from 'react';

const emptyForm = { username: '', displayName: '', phone: '', email: '', roles: '', enabled: false };

export default function UserForm({ selectedUser, onSave }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData(selectedUser || emptyForm);
  }, [selectedUser]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="max-w-md">
      <div className="bg-gray-100 p-3 mb-6 font-semibold text-gray-700 rounded">
        {selectedUser ? `Edit User: ${selectedUser.username}` : 'New User'}
      </div>
      <form id="user-details-form" onSubmit={handleSubmit} className="space-y-4">
        {['username', 'displayName', 'phone', 'email'].map((field) => (
          <div key={field} className="flex items-center">
            <label className="w-32 text-sm font-medium text-gray-700 capitalize">{field.replace(/([A-Z])/g, ' $1')} :</label>
            <input type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'} name={field} value={formData[field]} onChange={handleChange} required={field !== 'phone'} className="flex-1 border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
          </div>
        ))}
        <div className="flex items-center">
          <label className="w-32 text-sm font-medium text-gray-700">User Roles :</label>
          <select name="roles" value={formData.roles} onChange={handleChange} className="flex-1 border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500 bg-white">
            <option value="" disabled>Select user roles...</option>
            <option value="Guest">Guest</option>
            <option value="Admin">Admin</option>
            <option value="SuperAdmin">SuperAdmin</option>
          </select>
        </div>
        <div className="flex items-center pt-2">
          <label className="w-32 text-sm font-medium text-gray-700">Enabled :</label>
          <input type="checkbox" name="enabled" checked={formData.enabled} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded border-gray-300" />
        </div>
      </form>
    </div>
  );
}