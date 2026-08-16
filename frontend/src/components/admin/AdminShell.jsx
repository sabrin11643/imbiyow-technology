import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, X, ArrowLeft } from 'lucide-react';
import AdminSidebar from './AdminSidebar';

function AdminShell() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),_transparent_28%),linear-gradient(135deg,_#f8fbff_0%,_#f4f7fb_100%)] text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 lg:px-8 lg:flex-row lg:py-6">
        <div className="flex items-center justify-between lg:hidden">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
          <button onClick={() => setMobileOpen((value) => !value)} className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-700 shadow-sm">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="lg:hidden">
          <AdminSidebar mobileOpen={mobileOpen} onNavigate={() => setMobileOpen(false)} />
        </div>

        <div className="hidden lg:block">
          <AdminSidebar />
        </div>

        <div className="min-w-0 flex-1 space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-glow">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Admin Workspace</p>
                <h1 className="text-2xl font-semibold text-slate-900">Welcome back, Admin</h1>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/" className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 lg:inline-flex">
                  <ArrowLeft className="h-4 w-4" />
                  Back to site
                </Link>
                <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="text-sm font-medium text-slate-700">Mode</span>
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-700">Admin</span>
                </div>
              </div>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminShell;
