import { useState } from 'react';
import { Mail, Lock, UserCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../lib/api';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.fullName || !form.email || !form.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (form.password.length < 8) {
      setError('Use at least 8 characters for your password.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await registerUser({ fullName: form.fullName, email: form.email, password: form.password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/courses');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <Card title="Create your account" subtitle="Join thousands of learners today" className="w-full max-w-md bg-white/90">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full name" type="text" icon={<UserCircle2 className="h-4 w-4" />} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          <Input label="Email" type="email" icon={<Mail className="h-4 w-4" />} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" minLength="8" autoComplete="new-password" icon={<Lock className="h-4 w-4" />} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <p className="-mt-2 text-xs text-slate-500">Use at least 8 characters.</p>
          <Input label="Confirm password" type="password" minLength="8" autoComplete="new-password" icon={<Lock className="h-4 w-4" />} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button className="w-full" loading={loading}>Create Account</Button>
        </form>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
          <span>Already have an account?</span>
          <Link to="/login" className="font-semibold text-primary-600">Login</Link>
        </div>
      </Card>
    </div>
  );
}

export default Register;
