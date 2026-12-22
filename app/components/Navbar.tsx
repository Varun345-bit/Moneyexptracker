'use client';

import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { useState } from 'react';
import ThemeToggle from './Themetoggle';

const links = [['Home', '/'], ['Contact', '/contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className='sticky top-0 z-50 border-b border-black/15 dark:border-white/15 bg-[#CFF0DF]/95 dark:bg-[#07100E]/90 text-[#10261F] dark:text-white backdrop-blur'>
      <div className='mx-auto flex max-w-6xl items-center justify-between px-5 py-4'>
        <Link href='/' className='flex items-center gap-2 text-xl font-extrabold'>
          <img src='/exp-tracker-high-resolution-logo-transparent%20(1).png' alt='Moneyexp logo' className='h-10 w-auto' />
          <span>Money<span className='text-[#0F7A55] dark:text-[#3DDCB0]'>exp</span></span>
        </Link>
        <div className='flex items-center gap-4'>
          <div className='hidden gap-6 sm:flex'>
            {links.map(([name, href]) => (
              <Link key={href} href={href} className='font-bold transition hover:text-[#0F7A55] dark:hover:text-[#3DDCB0]'>{name}</Link>
            ))}
          </div>
          <ThemeToggle />
          <SignedIn><UserButton /></SignedIn>
          <SignedOut>
            <SignInButton>
              <button className='bg-[#3DDCB0] px-4 py-2 font-bold text-[#07100E]'>Sign in</button>
            </SignInButton>
          </SignedOut>
          <button onClick={() => setOpen(!open)} className='text-2xl sm:hidden' aria-label='Menu' aria-expanded={open}>☰</button>
        </div>
      </div>
      {open && (
        <div className='border-t border-black/15 dark:border-white/15 px-5 py-3 sm:hidden'>
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className='block py-2 font-bold'>{name}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}