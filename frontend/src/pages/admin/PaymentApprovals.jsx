import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

const initialPayments = [
  { id: 1, student: 'Fatima Warsame', course: 'UI Design System', amount: 69, method: 'EVC Plus', transactionId: 'TXN-4567', date: 'Aug 3, 2026', status: 'Pending' },
  { id: 2, student: 'Ismail Yusuf', course: 'Python for Data Science', amount: 59, method: 'Waafi', transactionId: 'TXN-5678', date: 'Aug 4, 2026', status: 'Pending' },
];

function PaymentApprovals() {
  const [payments, setPayments] = useState(initialPayments);
  const [selected, setSelected] = useState(null);
  const [action, setAction] = useState('');

  const confirmAction = (payment, type) => {
    setSelected(payment);
    setAction(type);
  };

  const applyAction = () => {
    if (!selected) return;
    setPayments((current) => current.map((payment) => payment.id === selected.id ? { ...payment, status: action === 'approve' ? 'Approved' : 'Rejected' } : payment));
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Payment approvals</h2>
          <p className="mt-1 text-sm text-slate-500">Review manual payment requests, verify certificates, and unlock student access.</p>
        </div>
        <Button>Refresh queue</Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Txn ID</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {payments.map((payment) => (
                <tr key={payment.id} className="bg-white">
                  <td className="px-4 py-4">{payment.student}</td>
                  <td className="px-4 py-4">{payment.course}</td>
                  <td className="px-4 py-4">${payment.amount}</td>
                  <td className="px-4 py-4"><Badge variant="category">{payment.method}</Badge></td>
                  <td className="px-4 py-4">{payment.transactionId}</td>
                  <td className="px-4 py-4">{payment.date}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      {payment.status === 'Pending' ? (
                        <>
                          <Button variant="approved" size="sm" onClick={() => confirmAction(payment, 'approve')}><CheckCircle2 className="h-4 w-4" /></Button>
                          <Button variant="danger" size="sm" onClick={() => confirmAction(payment, 'reject')}><XCircle className="h-4 w-4" /></Button>
                          <Button variant="outline" size="sm" className="gap-2"><ShieldCheck className="h-4 w-4" /> Verify</Button>
                        </>
                      ) : (
                        <Badge variant={payment.status === 'Approved' ? 'approved' : 'rejected'}>{payment.status}</Badge>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={action === 'approve' ? 'Approve payment' : 'Reject payment'}>
        {selected && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">Are you sure you want to {action} the payment from <span className="font-semibold text-slate-900">{selected.student}</span> for <span className="font-semibold text-slate-900">{selected.course}</span>?</p>
            <div className="flex gap-3">
              <Button onClick={applyAction}>{action === 'approve' ? 'Approve' : 'Reject'}</Button>
              <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default PaymentApprovals;
