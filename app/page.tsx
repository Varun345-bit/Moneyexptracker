import { Converter, CurrencySelect } from '@/app/components/CurrencyTools';
import { Manrope } from 'next/font/google';
import AddNewRecord from '@/app/components/AddNewRecord ';
import AIInsights from '@/app/components/AIInsights';
import ExpenseStats from '@/app/components/ExpenseStats';
import Guest from '@/app/components/Guest';
import DougnutChart from '@/app/components/Dougnutchart';
import RecordChart from '@/app/components/RecordChart';
import RecordHistory from '@/app/components/RecordHistory';
import { currentUser } from '@clerk/nextjs/server';

const font = Manrope({ subsets: ['latin'] });

const cards =
  '[&>div]:!rounded-none [&>div]:!border-2 [&>div]:!border-[#10261F] [&>div]:!bg-white [&>div]:!shadow-[6px_6px_0_#10261F] [&>div]:transition-transform [&>div:hover]:-translate-y-1 dark:[&>div]:!border-white/15 dark:[&>div]:!bg-[#0E1A16] dark:[&>div]:!shadow-none';

const css = `
  .rise { animation: rise .7s ease-out backwards; }
  .float { animation: float 7s ease-in-out infinite alternate; }
  .wave { animation: wave 1.2s ease-in-out 3; transform-origin: 70% 70%; }
  @keyframes rise { from { opacity: 0; transform: translateY(24px); } }
  @keyframes float { to { transform: translate(-80px, 50px); } }
  @keyframes wave { 25% { transform: rotate(18deg); } 75% { transform: rotate(-10deg); } }
  @media (prefers-reduced-motion: reduce) { .rise, .float, .wave { animation: none; } }
`;

export default async function HomePage() {
  const user = await currentUser();
  if (!user) return <Guest />;

  return (
    <main className={`${font.className} min-h-screen bg-[#DFF5E9] bg-[linear-gradient(#0f7a551f_1px,transparent_1px),linear-gradient(90deg,#0f7a551f_1px,transparent_1px)] bg-[size:32px_32px] text-[#10261F] dark:bg-none dark:bg-[#07100E] dark:text-[#E7F0EC]`}>
      <style>{css}</style>
      <div className='mx-auto max-w-7xl px-4 py-8'>
        <header className='rise relative mb-8 overflow-hidden border-2 border-[#10261F] bg-white p-6 text-[#10261F] shadow-[8px_8px_0_#FF7A7A] sm:p-10 dark:border-white/15 dark:bg-[#10261F] dark:text-white dark:shadow-none'>
          <div aria-hidden className='float absolute -right-10 -top-16 h-56 w-56 rounded-full bg-[#3DDCB0] opacity-30 blur-3xl' />
          <h1 className='relative text-3xl font-extrabold sm:text-4xl'>
            Hi {user.firstName || 'there'} <span className='wave inline-block'>👋</span>
          </h1>
          <p className='relative mt-2 text-[#10261F]/70 dark:text-white/70'>Here is where your money went.</p>
          <CurrencySelect />
        </header>
        <div className='rise space-y-6'>
          <div className={cards}>
            <ExpenseStats />
          </div>
          <div className={`grid items-start gap-6 lg:grid-cols-2 [&>*]:min-w-0 ${cards}`}>
            <AddNewRecord />
            <RecordChart />
          </div>
          <div className={`grid items-start gap-6 lg:grid-cols-2 [&>*]:min-w-0 ${cards}`}>
             <AIInsights />
            <DougnutChart />
          </div>
          <div className={`space-y-6 ${cards}`}>
            <RecordHistory />
            <Converter />
          </div>
        </div>
      </div>
    </main>
  );
}
