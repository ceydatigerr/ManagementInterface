import { useState, useMemo } from 'react';
import UserGrid from './UserGrid';
import UserForm from './UserForm';

const initialUsers = [
  { id: 1, username: 'AdminUser', email: 'admin@piworks.net', enabled: true, displayName: 'Admin', phone: '', roles: 'SuperAdmin' },
  { id: 2, username: 'Test User', email: 'testuser@piworks.net', enabled: true, displayName: 'Test', phone: '', roles: 'Guest' },
  { id: 3, username: 'Old User', email: 'old@piworks.net', enabled: false, displayName: 'Old', phone: '', roles: 'Guest' },
];

export default function UserManagementPage() {
  const [users, setUsers] = useState(initialUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [hideDisabled, setHideDisabled] = useState(true);

  const filteredUsers = useMemo(() => {
    if (hideDisabled) return users.filter(u => u.enabled);
    return users;
  }, [users, hideDisabled]);

  const handleNewUserClick = () => setSelectedUser(null);

  const handleSaveUser = (userData) => {
    if (userData.id) {
      setUsers(users.map(u => u.id === userData.id ? userData : u));
    } else {
      const newUser = { ...userData, id: Math.max(0, ...users.map(u => u.id)) + 1 };
      setUsers([...users, newUser]);
    }
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white p-4 flex items-center justify-between border-b shadow-sm">
        <div className="flex items-center gap-6">
          <button onClick={handleNewUserClick} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow text-sm font-medium">
            + New User
          </button>
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 cursor-pointer">
            <input type="checkbox" checked={hideDisabled} onChange={(e) => setHideDisabled(e.target.checked)} className="w-4 h-4 text-blue-600 rounded" />
            Hide Disabled User
          </label>
        </div>
        <button type="submit" form="user-details-form" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded shadow text-sm font-medium">
          Save User
        </button>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <section className="w-[55%] border-r bg-white overflow-auto p-4">
          <UserGrid users={filteredUsers} onSelectUser={setSelectedUser} selectedUserId={selectedUser?.id} />
        </section>
        <section className="w-[45%] bg-white p-6 overflow-auto">
          <UserForm selectedUser={selectedUser} onSave={handleSaveUser} />
        </section>
      </main>
    </div>
  );
}