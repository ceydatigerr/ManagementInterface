export default function UserGrid({ users, onSelectUser, selectedUserId }) {
  return (
    <div className="border rounded overflow-hidden">
      <table className="min-w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-[#4472c4] text-white">
          <tr>
            <th className="px-4 py-3 cursor-pointer hover:bg-blue-700">ID ↕</th>
            <th className="px-4 py-3 cursor-pointer hover:bg-blue-700">User Name ↕</th>
            <th className="px-4 py-3 cursor-pointer hover:bg-blue-700">Email ↕</th>
            <th className="px-4 py-3 cursor-pointer hover:bg-blue-700">Enabled ↕</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} onClick={() => onSelectUser(user)} className={`cursor-pointer hover:bg-blue-50 transition-colors ${selectedUserId === user.id ? 'bg-[#d9e1f2]' : 'bg-white'}`}>
              <td className="px-4 py-2 border-r">{user.id}</td>
              <td className="px-4 py-2 border-r">{user.username}</td>
              <td className="px-4 py-2 border-r">{user.email}</td>
              <td className="px-4 py-2">{user.enabled ? 'true' : 'false'}</td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr><td colSpan="4" className="px-4 py-4 text-center text-gray-500">No users found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}