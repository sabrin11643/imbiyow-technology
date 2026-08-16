import { Activity, BarChart3, CreditCard, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const paymentRequests = [
  { id: 1, student: 'Hassan Noor', course: 'React Bootcamp', amount: 89, status: 'Pending', date: 'Aug 1, 2026' },
  { id: 2, student: 'Aisha Ahmed', course: 'Cyber Security Lab', amount: 99, status: 'Pending', date: 'Aug 2, 2026' },
];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-[28px] border border-slate-200 p-6 bg-white">
          <div className="flex items-center gap-3 text-primary-700">
            <CreditCard className="h-6 w-6" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Revenue</p>
          </div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">$38,400</p>
          <p className="mt-2 text-sm text-slate-500">Total revenue this quarter</p>
        </Card>
        <Card className="rounded-[28px] border border-slate-200 p-6 bg-white">
          <div className="flex items-center gap-3 text-emerald-700">
            <Users className="h-6 w-6" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Students</p>
          </div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">1,240</p>
          <p className="mt-2 text-sm text-slate-500">Active learners this month</p>
        </Card>
        <Card className="rounded-[28px] border border-slate-200 p-6 bg-white">
          <div className="flex items-center gap-3 text-primary-700">
            <BarChart3 className="h-6 w-6" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Courses</p>
          </div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">34</p>
          <p className="mt-2 text-sm text-slate-500">Published learning paths</p>
        </Card>
        <Card className="rounded-[28px] border border-slate-200 p-6 bg-white">
          <div className="flex items-center gap-3 text-amber-700">
            <Activity className="h-6 w-6" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">Pending</p>
          </div>
          <p className="mt-4 text-3xl font-semibold text-slate-900">8</p>
          <p className="mt-2 text-sm text-slate-500">Payments awaiting review</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card title="Recent payment requests" subtitle="Verify and approve student transactions">
          <div className="overflow-hidden rounded-3xl border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Course</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {paymentRequests.map((request) => (
                  <tr key={request.id} className="border-t border-slate-200 bg-white">
                    <td className="px-4 py-3">{request.student}</td>
                    <td className="px-4 py-3">{request.course}</td>
                    <td className="px-4 py-3">${request.amount}</td>
                    <td className="px-4 py-3"><Badge variant="pending">{request.status}</Badge></td>
                    <td className="px-4 py-3">{request.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Quick actions" subtitle="Jump into course operations">
          <div className="space-y-4">
            <Link to="/admin/courses/new" className="block">
              <Button className="w-full">Create new course</Button>
            </Link>
            <Link to="/admin/payments" className="block">
              <Button variant="outline" className="w-full">Review pending payments</Button>
            </Link>
            <Link to="/admin/users" className="block">
              <Button variant="outline" className="w-full">Manage students</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default AdminDashboard;
