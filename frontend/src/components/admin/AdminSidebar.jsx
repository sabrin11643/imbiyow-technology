import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Home, LayoutGrid, Users } from 'lucide-react';

const navItems = [
  { label: 'Overview', path: '/admin', icon: Home },
  { label: 'Courses', path: '/admin/courses', icon: LayoutGrid },
  { label: 'Payments', path: '/admin/payments', icon: CheckCircle2 },
  { label: 'Users', path: '/admin/users', icon: Users },
];

function AdminSidebar({ mobileOpen = false, onNavigate }) {
  const location = useLocation();

  return (
    <aside className={`w-full shrink-0 space-y-6 rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-glow lg:block lg:w-72 ${mobileOpen ? 'block' : 'hidden'}`}>
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Admin panel</p>
        <h2 className="text-2xl font-semibold text-slate-900">Control suite</h2>
      </div>
      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path || (item.path === '/admin' && location.pathname === '/admin');
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${active ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-100 hover:text-primary-700'}`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className="rounded-3xl bg-primary-50 p-4 text-sm text-primary-700">
        Manage courses, approve payments, and keep student access up to date from one easy admin console.
      </div>
    </aside>
  );
}

export default AdminSidebar;
