import { useMemo, useState } from 'react';
import { CheckCircle2, CreditCard, Smartphone, Landmark } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';

const paymentMethods = [
  {
    id: 'evc',
    name: 'EVC Plus',
    backendName: 'EVC',
    number: '252-001-1001',
    description: 'Use the EVC Plus merchant account to complete your payment.',
    icon: Smartphone,
  },
  {
    id: 'waafi',
    name: 'Waafi',
    backendName: 'Waafi',
    number: '252-554-8899',
    description: 'Send the amount to the Waafi merchant wallet shown below.',
    icon: CreditCard,
  },
  {
    id: 'bank',
    name: 'Premier Bank',
    backendName: 'Premier',
    number: '001-1234567',
    description: 'Deposit to the Premier Bank business account.',
    icon: Landmark,
  },
];

function PaymentModal({ open, onClose, courseTitle, onSubmit, loading = false, defaultAmount = '89' }) {
  const [selectedMethod, setSelectedMethod] = useState('evc');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ amount: defaultAmount, phone: '', transactionId: '' });
  const [error, setError] = useState('');

  const activeMethod = useMemo(() => paymentMethods.find((method) => method.id === selectedMethod), [selectedMethod]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.phone.trim()) {
      setError('Please enter your phone number or account number.');
      return;
    }

    if (!form.transactionId.trim()) {
      setError('Please enter a transaction reference.');
      return;
    }

    try {
      await onSubmit?.({
        amount: Number(form.amount || 0),
        method: activeMethod?.backendName || 'EVC',
        phone: form.phone.trim(),
        transactionId: form.transactionId.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Payment submission failed.');
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Complete your payment">
      {submitted ? (
        <div className="space-y-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-700">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6" />
            <div>
              <p className="font-semibold">Payment submitted successfully.</p>
              <p className="text-sm">Pending admin approval. We will notify you once your enrollment is confirmed.</p>
            </div>
          </div>
          <Button className="w-full" onClick={onClose}>Close</Button>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{courseTitle}</h3>
            <p className="mt-1 text-sm text-slate-500">Choose a payment channel and share the transfer details below.</p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSelectedMethod(method.id)}
                  className={`rounded-2xl border p-3 text-left transition ${selectedMethod === method.id ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white'}`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-primary-600" />
                    <span className="text-sm font-semibold text-slate-900">{method.name}</span>
                  </div>
                  <p className="text-xs text-slate-500">{method.number}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">{activeMethod?.name}</p>
            <p className="mt-1 text-sm text-slate-600">{activeMethod?.description}</p>
            <p className="mt-2 text-sm font-medium text-primary-700">Merchant number: {activeMethod?.number}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Amount"
              type="number"
              value={form.amount}
              onChange={(event) => setForm({ ...form, amount: event.target.value })}
            />
            <Input
              label="Phone number / account"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              placeholder="e.g. 25261..."
            />
          </div>

          <Input
            label="Transaction ID"
            value={form.transactionId}
            onChange={(event) => setForm({ ...form, transactionId: event.target.value })}
            placeholder="TXN-2026-001"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button className="w-full" type="submit" loading={loading}>Submit Payment</Button>
        </form>
      )}
    </Modal>
  );
}

export default PaymentModal;
