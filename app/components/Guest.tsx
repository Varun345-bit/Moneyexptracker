import { SignInButton } from '@clerk/nextjs';
import { Manrope } from 'next/font/google';

const font = Manrope({ subsets: ['latin'] });

const css = `
  .glow { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .25; animation: drift 12s ease-in-out infinite alternate; }
  .rise { animation: rise .8s ease-out both; }
  .line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 3.5s ease-in-out infinite alternate; }
  .ticker { display: inline-block; animation: tick 30s linear infinite; }
  @keyframes tick { to { transform: translateX(-25%); } }
  @keyframes drift { to { transform: translate(140px, 70px) scale(1.2); } }
  @keyframes rise { from { opacity: 0; transform: translateY(24px); } }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) { .glow, .rise, .line, .ticker { animation: none; } .line { stroke-dashoffset: 0; } }
`;

const features = [
  ['Track', 'Add expenses and see your full history.'],
  ['Sort', 'AI suggests a category as you describe a purchase.'],
  ['Understand', 'Ask for AI insights when you want them.'],
];

const steps = [
  ['Sign in', 'Create your account so your records stay yours.'],
  ['Add expenses', 'Enter the amount, date and a short description.'],
  ['Review', 'Check charts and history, and ask AI for advice.'],
];

const faqs = [
  ['What is Moneyexp Tracker?', 'A web app for recording expenses and seeing where your money goes.'],
  ['What does the AI do?', 'It suggests categories and, when you ask, gives insights on your spending.'],
  ['Does it work on a phone?', 'Yes, it runs in your mobile browser.'],
];

const Guest = () => (
  <div className={`${font.className} min-h-screen bg-[#DFF5E9] bg-[linear-gradient(#0f7a551f_1px,transparent_1px),linear-gradient(90deg,#0f7a551f_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-none dark:bg-[#07100E] text-[#10261F] dark:text-white`}>
    <style>{css}</style>
    <section className='relative overflow-hidden border-b border-black/15 dark:border-white/15'>
      <div aria-hidden className='glow -left-20 top-0 h-80 w-80 bg-[#3DDCB0]' />
      <div aria-hidden className='glow right-0 bottom-0 h-80 w-80 bg-[#FF7A7A]' />
      <div className='relative mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center'>
        <div className='rise'>
          <h1 className='text-4xl font-extrabold leading-tight sm:text-6xl'>
            See every rupee, <span className='text-[#0F7A55] dark:text-[#3DDCB0]'>clearly.</span>
          </h1>
          <p className='mt-5 max-w-md text-lg text-[#10261F]/70 dark:text-white/70'>
            Moneyexp Tracker records your spending and shows where it goes.
          </p>
          <SignInButton>
            <button className='mt-8 bg-[#3DDCB0] px-8 py-4 font-bold text-[#07100E] transition hover:bg-[#0F7A55] hover:text-white dark:hover:bg-white dark:hover:text-[#07100E]'>
              Get started
            </button>
          </SignInButton>
        </div>
        <div aria-hidden className='rise border border-black/15 dark:border-white/15 bg-white shadow-[6px_6px_0_#10261F] dark:bg-transparent dark:shadow-none'>
          <svg viewBox='0 0 400 220' className='w-full'>
            <path d='M0 55H400M0 110H400M0 165H400M100 0V220M200 0V220M300 0V220' stroke='currentColor' strokeOpacity='.12' />
            <path className='line' pathLength={1} d='M0 150L60 140L100 170L150 90L190 120L240 40L280 130L330 80L400 60' fill='none' stroke='#3DDCB0' strokeWidth='3' />
          </svg>
        </div>
      </div>
    </section>

    <section id='about' className='mx-auto grid max-w-6xl border-x border-black/15 dark:border-white/15 sm:grid-cols-3'>
      {features.map(([title, text]) => (
        <div key={title} className='border-b border-black/15 dark:border-white/15 p-8 transition hover:bg-black/5 dark:hover:bg-white/5'>
          <h2 className='text-xl font-bold text-[#0F7A55] dark:text-[#3DDCB0]'>{title}</h2>
          <p className='mt-2 text-[#10261F]/70 dark:text-white/70'>{text}</p>
        </div>
      ))}
    </section>

    <section className='mx-auto max-w-6xl px-5 py-20'>
      <h2 className='text-3xl font-extrabold'>How it works</h2>
      <ol className='mt-8 grid gap-5 md:grid-cols-3'>
        {steps.map(([title, text], i) => (
          <li key={title} className='rise border border-black/15 dark:border-white/15 p-7 bg-white shadow-[6px_6px_0_#10261F] dark:bg-transparent dark:shadow-none transition hover:-translate-y-2 hover:border-[#3DDCB0]' style={{ animationDelay: `${i * 0.15}s` }}>
            <span className='text-4xl font-extrabold text-[#FF7A7A]'>{i + 1}</span>
            <h3 className='mt-3 text-xl font-bold'>{title}</h3>
            <p className='mt-2 text-[#10261F]/70 dark:text-white/70'>{text}</p>
          </li>
        ))}
      </ol>
    </section>

    <div aria-hidden className='overflow-hidden border-y-2 border-[#10261F] bg-[#FF7A7A] py-5 dark:border-white/15 dark:bg-transparent'>
      <p className='ticker whitespace-nowrap text-2xl font-extrabold text-[#10261F] dark:text-white/40'>
        {'Food • Transportation • Entertainment • Shopping • Bills • Healthcare • Other • '.repeat(4)}
      </p>
    </div>

    <section className='mx-auto max-w-3xl px-5 py-20'>
      <h2 className='text-3xl font-extrabold'>Common questions</h2>
      {faqs.map(([q, a]) => (
        <details key={q} className='border-b border-black/15 dark:border-white/15 py-5'>
          <summary className='cursor-pointer font-bold'>{q}</summary>
          <p className='mt-3 text-[#10261F]/70 dark:text-white/70'>{a}</p>
        </details>
      ))}
    </section>

    <section className='px-5 pb-24 text-center'>
      <h2 className='text-3xl font-extrabold'>Start tracking today</h2>
      <SignInButton>
        <button className='mt-6 bg-[#3DDCB0] px-8 py-4 font-bold text-[#07100E] transition hover:bg-[#0F7A55] hover:text-white dark:hover:bg-white dark:hover:text-[#07100E]'>
          Sign in
        </button>
      </SignInButton>
    </section>
  </div>
);

export default Guest;