import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import DashboardSidebar from '../../components/ui/DashboardSidebar';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const [searchParams] = useSearchParams();
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState(searchParams.get('role') || '');

  const fetchUsers = () => {
    setLoading(true);
    adminAPI.getUsers({ role, search }).then(({ data }) => {
      setUsers(data.users);
      setTotal(data.total);
    }).finally(() => setLoading(false));
  };

  useEffect(fetchUsers, [role, search]);

  const handleToggle = async (id) => {
    try {
      const { data } = await adminAPI.toggleUser(id);
      setUsers(users.map((u) => (u._id === id ? data.user : u)));
      toast.success(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleVerify = async (id) => {
    try {
      const { data } = await adminAPI.verifyFarmer(id);
      setUsers(users.map((u) => (u._id === id ? data.user : u)));
      toast.success('Farmer verified!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 min-w-0 fade-in">
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-serif text-2xl font-bold text-forest-600">Users ({total})</h1>
            </div>

            <div className="flex gap-3 mb-4 flex-wrap">
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email..." className="input-field flex-1 min-w-[200px]" />
              <select value={role} onChange={(e) => setRole(e.target.value)} className="input-field w-auto">
                <option value="">All Roles</option>
                <option value="farmer">Farmers</option>
                <option value="buyer">Buyers</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-cream-100 border-b border-gray-100">
                      {['User', 'Role', 'Location', 'Joined', 'Status', 'Actions'].map((h) => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      [...Array(5)].map((_, i) => (
                        <tr key={i}><td colSpan={6} className="px-5 py-4"><div className="h-8 bg-gray-100 rounded-xl animate-pulse" /></td></tr>
                      ))
                    ) : users.length === 0 ? (
                      <tr><td colSpan={6} className="px-5 py-12 text-center text-gray-400">No users found</td></tr>
                    ) : (
                      users.map((u) => (
                        <tr key={u._id} className="border-b border-gray-50 hover:bg-cream-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              {u.avatar ? <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" /> : <div className="w-8 h-8 bg-forest-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{u.name?.charAt(0)}</div>}
                              <div>
                                <p className="text-sm font-semibold text-gray-700">{u.name}</p>
                                <p className="text-xs text-gray-400">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${u.role === 'farmer' ? 'bg-forest-600/10 text-forest-600' : u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="px-5 py-4"><span className="text-xs text-gray-500">{u.location?.city || '—'}</span></td>
                          <td className="px-5 py-4"><span className="text-xs text-gray-500">{new Date(u.createdAt).toLocaleDateString('en-IN')}</span></td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                                {u.isActive ? 'Active' : 'Blocked'}
                              </span>
                              {u.role === 'farmer' && u.isVerified && <span className="text-xs bg-forest-600/10 text-forest-600 px-1.5 py-0.5 rounded-full">✓ Verified</span>}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex gap-2">
                              {u.role !== 'admin' && (
                                <button onClick={() => handleToggle(u._id)}
                                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${u.isActive ? 'border-red-300 text-red-500 hover:bg-red-50' : 'border-green-300 text-green-600 hover:bg-green-50'}`}>
                                  {u.isActive ? 'Block' : 'Unblock'}
                                </button>
                              )}
                              {u.role === 'farmer' && !u.isVerified && (
                                <button onClick={() => handleVerify(u._id)}
                                  className="text-xs px-3 py-1.5 rounded-lg border border-forest-600 text-forest-600 hover:bg-forest-600 hover:text-white transition-colors">
                                  Verify
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
