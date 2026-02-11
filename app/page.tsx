'use client';
import { BookOpenCheck } from 'lucide-react';
import Card from './components/Card';
import {useState} from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      body: JSON.stringify({email}),
    });
    if (res.ok) {
      setEmail('');
    }
  };
  return (
    <div className="min-h-screen bg-white">
      <header className='flex items-center justify-between px-8 py-6 max-w-7xl mx-auto'>
        <div className='flex items-center gap-3'>
          <BookOpenCheck />
           <div className="text-2xl font-bold">Daily News</div>
        </div>
        <nav className='flex items-center gap-6'>
          <div className='text-lg font-medium'>About</div>
          <div className='text-lg font-medium'>Contact</div>
        </nav>
      </header>
      {/* main content */}
      <div className='max-w-7xl mx-auto px-8 py-12'>
        <h2 className='text-5xl font-bold mb-16'>Daily News of AI</h2>
        <p className='text-lg text-gray-700 max-auto leading-relaxed'>
          Stay updated with the latest news and developments in the field of artificial intelligence.
        </p>
      </div>

      {/* imput and subscribe button */}
      <div className='text-center flex items-center justify-center gap-4'>
        <input
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}  
          placeholder='Enter your email'
          className='w-full max-w-md p-3 border border-gray-300 rounded-ld focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <button
          onClick={handleSubmit}
          className='px-6 py-3 bg-black text-white rounded-md hover:bg-blue-600 transition-colors'>
          Subscribe
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 mt-16'>
        <Card title='AI' description='Discover how AI is transforming the healthcare industry.' />
        <Card title='Startups' description='Businesses are increasingly using AI to drive innovation and growth.' />
        <Card title='Tech' description='Learn about the role of AI in education and its impact on learning.' />
      </div>
    </div>
  );
}
