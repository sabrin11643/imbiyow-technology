import { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../lib/api';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError('Please enter your email and password.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await loginUser({ email: form.email, password: form.password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/courses');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <Card title="Welcome back" subtitle="Sign in to continue learning" className="w-full max-w-md bg-white/90">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" icon={<Mail className="h-4 w-4" />} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" autoComplete="current-password" icon={<Lock className="h-4 w-4" />} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button className="w-full" loading={loading}>Sign In</Button>
        </form>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
          <span>Don’t have an account?</span>
          <Link to="/register" className="font-semibold text-primary-600">Create one</Link>
        </div>
      </Card>
    </div>
  );
}

export default Login;
