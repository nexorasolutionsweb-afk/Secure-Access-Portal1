import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { AuthLayout } from '@/components/AuthLayout';
import { saveUser } from '@/lib/storage';
import logoImage from '@/assets/images/logo.png';

export default function Register() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    tel: '',
    date: '',
    gender: 'other',
    terms: false,
    color: '#6366f1',
    experience: '50',
    profileImage: '', // Will store as base64 data URL
    userId: ''
  });

  useEffect(() => {
    // Auto-generated User ID
    setFormData(prev => ({
      ...prev,
      userId: 'USR-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          profileImage: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      username: '',
      email: '',
      password: '',
      tel: '',
      date: '',
      gender: 'other',
      terms: false,
      color: '#6366f1',
      experience: '50',
      profileImage: '',
      userId: 'USR-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.terms) {
      alert("Please accept the terms and conditions");
      return;
    }
    
    // Store user data in localStorage
    saveUser(formData);
    setLocation('/login');
  };

  return (
    <AuthLayout>
      <div className="flex flex-col items-center mb-6">
        <img src={logoImage} alt="Logo" className="w-12 h-12 mb-3 object-contain" />
        <h1 className="text-2xl font-bold text-white tracking-wide">Create Account</h1>
      </div>

      <form onSubmit={handleSubmit} className="max-h-[60vh] overflow-y-auto pr-2 -mr-2">
        {/* Hidden Auto-generated User ID */}
        <input type="hidden" name="userId" value={formData.userId} />

        <div className="form-group">
          <label className="form-label" htmlFor="fullName">Full Name</label>
          <input id="fullName" name="fullName" type="text" className="glass-input rounded-lg px-4 py-2.5 w-full text-sm" value={formData.fullName} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="username">Username</label>
          <input id="username" name="username" type="text" className="glass-input rounded-lg px-4 py-2.5 w-full text-sm" value={formData.username} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className="glass-input rounded-lg px-4 py-2.5 w-full text-sm" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" className="glass-input rounded-lg px-4 py-2.5 w-full text-sm" value={formData.password} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="tel">Phone Number</label>
          <input id="tel" name="tel" type="tel" className="glass-input rounded-lg px-4 py-2.5 w-full text-sm" value={formData.tel} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="date">Date of Birth</label>
          <input id="date" name="date" type="date" className="glass-input rounded-lg px-4 py-2.5 w-full text-sm [color-scheme:dark]" value={formData.date} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">Gender</label>
          <div className="flex gap-4 mt-1">
            {['Male', 'Female', 'Other'].map(g => (
              <label key={g} className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
                <input type="radio" name="gender" value={g.toLowerCase()} checked={formData.gender === g.toLowerCase()} onChange={handleChange} className="w-4 h-4 bg-white/10 border-white/20 text-indigo-500 focus:ring-white/50 focus:ring-offset-0" />
                {g}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="color">Favorite Color</label>
          <div className="flex items-center gap-3">
            <input id="color" name="color" type="color" className="w-10 h-10 rounded cursor-pointer bg-transparent border-0 p-0" value={formData.color} onChange={handleChange} />
            <span className="text-sm text-white/60 uppercase">{formData.color}</span>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="experience">Experience Level</label>
          <input id="experience" name="experience" type="range" className="w-full accent-white" value={formData.experience} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="profileImage">Profile Image</label>
          <input id="profileImage" type="file" accept="image/*" className="text-sm text-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20 transition-all cursor-pointer w-full" onChange={handleImageChange} required />
        </div>

        <div className="flex items-center gap-2 mb-[18px] mt-2">
          <input id="terms" name="terms" type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/10 text-indigo-500 focus:ring-white/50 focus:ring-offset-0 cursor-pointer" checked={formData.terms} onChange={handleChange} />
          <label htmlFor="terms" className="text-sm text-white/80 cursor-pointer">I accept the terms & conditions</label>
        </div>

        <div className="flex gap-3 mt-6">
          <button type="button" onClick={handleReset} className="flex-1 glass-button rounded-lg py-3 font-semibold text-white/80 bg-white/5 hover:text-white">
            Reset
          </button>
          <button type="submit" className="flex-1 glass-button rounded-lg py-3 font-semibold text-white">
            Register
          </button>
        </div>
      </form>

      <div className="mt-6 text-center text-sm text-white/70 border-t border-white/10 pt-4">
        Already have an account? <Link href="/login" className="text-white font-medium hover:underline">Sign in</Link>
      </div>
    </AuthLayout>
  );
}