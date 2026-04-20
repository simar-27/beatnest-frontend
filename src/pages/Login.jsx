import React, { useState } from 'react';
import { useAuth } from '../services/authContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, ChevronRight, Music } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
     <div className="min-h-screen flex items-center justify-center bg-[#09090b] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/20 blur-[150px] -z-10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] -z-10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-md p-10 glass rounded-[40px] shadow-2xl relative z-10 mx-6 hover:shadow-violet-500/10 transition-shadow duration-700">
        <div className="flex flex-col items-center mb-10">
           <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white mb-6 shadow-xl shadow-violet-500/20">
             <Music size={32} />
           </div>
           <h2 className="text-4xl font-black text-white tracking-tighter mb-2">Welcome Back</h2>
           <p className="text-white/40 text-sm font-medium">Continue your journey with Beatnest</p>
        </div>

        {error && <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-2xl flex items-center gap-2 animate-shake">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
          {error}
        </div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-violet-500 transition-colors" size={18} />
              <input 
                type="email" 
                placeholder="name@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all duration-300"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
             <div className="flex justify-between items-center px-1">
               <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Password</label>
               <button type="button" className="text-[10px] font-bold text-violet-400 hover:text-violet-300 transition-colors uppercase tracking-widest">Forgot?</button>
             </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-violet-500 transition-colors" size={18} />
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all duration-300"
                required
              />
            </div>
          </div>

          <button className="w-full py-4 bg-white text-black font-black rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group mt-8 shadow-xl hover:shadow-white/5">
            Log In <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-white/40">Don't have an account? <Link to="/register" className="text-white font-bold hover:text-violet-400 transition-colors underline-offset-4 hover:underline">Create One</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
