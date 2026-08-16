import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const initialUsers = [
  { id: 1, name: 'Amina Hassan', email: 'amina@example.com', role: 'Student', joined: 'Mar 14, 2026' },
  { id: 2, name: 'Yusuf Mohamed', email: 'yusuf@example.com', role: 'Admin', joined: 'Jan 10, 2026' },
  { id: 3, name: 'Nadia Abdi', email: 'nadia@example.com', role: 'Student', joined: 'May 2, 2026' },
];

function UserManager() {
  const [users, setUsers] = useState(initialUsers);

  const toggleRole = (id) => {
    setUsers((current) => current.map((user) => user.id === id ? { ...user, role: user.role === 'Admin' ? 'Student' : 'Admin' } : user));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">User Management</h2>
        <p className="mt-1 text-sm text-slate-500">Manage student and admin account roles.</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.map((user) => (
                <tr key={user.id} className="bg-white">
                  <td className="px-4 py-4 font-semibold text-slate-900">{user.name}</td>
                  <td className="px-4 py-4 text-slate-600">{user.email}</td>
                  <td className="px-4 py-4"><Badge variant={user.role === 'Admin' ? 'approved' : 'pending'}>{user.role}</Badge></td>
                  <td className="px-4 py-4">{user.joined}</td>
                  <td className="px-4 py-4">
                    <Button variant="outline" size="sm" onClick={() => toggleRole(user.id)}>
                      {user.role === 'Admin' ? 'Remove admin' : 'Make admin'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default UserManager;
