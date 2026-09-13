import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../components/Logo';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    if (email && password) {
      localStorage.setItem('adminAuth', 'true');
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-screen bg-brand-light flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex justify-center mb-6">
        <Logo className="scale-125 origin-center" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-6 sm:px-10 rounded-2xl shadow-xl border border-brand-tan/50">
          <h2 className="text-center text-2xl font-bold text-brand-dark mb-8">Admin Portal</h2>
          
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-1.5 uppercase tracking-wide">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-[#FAFAFA]"
                placeholder="admin@ambeyproperties.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-brand-tan rounded-md px-4 py-3 text-sm outline-none focus:border-brand-dark transition-colors bg-[#FAFAFA]"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-brand-dark focus:ring-brand-dark border-brand-tan rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-brand-gray cursor-pointer">
                  Remember me
                </label>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold py-3.5 rounded-lg transition-colors text-sm shadow-sm"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
