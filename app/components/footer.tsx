import Link from 'next/link';

export default function Footer() {
  return (
    <footer className='border-t border-black/15 dark:border-white/15 bg-[#CFF0DF] dark:bg-[#07100E] text-[#10261F] dark:text-white'>
      <div className='mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:justify-between'>
        <div>
          <p className='flex items-center gap-2 text-xl font-extrabold'><img src='/exp-tracker-high-resolution-logo-transparent%20(1).png' alt='Moneyexp logo' className='h-10 w-auto' />
          <span>Money<span className='text-[#0F7A55] dark:text-[#3DDCB0]'>exp</span></span></p>
          <p className='mt-2 text-sm text-[#10261F]/60 dark:text-white/60'>Know where your money goes.</p>
        </div>
        <div className='flex gap-6 font-bold'>
          <Link href='/' className='hover:text-[#0F7A55] dark:hover:text-[#3DDCB0]'>Home</Link>
          <Link href='/contact' className='hover:text-[#0F7A55] dark:hover:text-[#3DDCB0]'>Contact</Link>
          <a href='https://github.com/Varun345-bit' target='_blank' rel='noreferrer' className='hover:text-[#0F7A55] dark:hover:text-[#3DDCB0]'>GitHub</a>
        </div>
      </div>
      <p className='border-t border-black/10 dark:border-white/10 py-4 text-center text-xs text-[#10261F]/60 dark:text-white/50'>© {new Date().getFullYear()} Moneyexp Tracker</p>
    </footer>
  );
}