'use client';

import { FormEvent } from 'react';

// Change this to the email you want visitors to use
const EMAIL = 'your-email@example.com';

const css = `
  .c-orb { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .22; animation: c-drift 11s ease-in-out infinite alternate; }
  .c-rise { animation: c-rise .8s ease-out both; }
  @keyframes c-drift { to { transform: translate(120px, -60px) scale(1.25); } }
  @keyframes c-rise { from { opacity: 0; transform: translateY(28px); } }
  @media (prefers-reduced-motion: reduce) { .c-orb, .c-rise { animation: none; } }
`;

const field =
  'w-full border border-black/20 dark:border-white/20 bg-white dark:bg-white/5 px-4 py-3 text-[#10261F] dark:text-white outline-none transition focus:border-[#3DDCB0]';

export default function ContactPage() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Moneyexp message from ${data.get('name')}`);
    const body = encodeURIComponent(String(data.get('message')));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className='relative overflow-hidden bg-[#DFF5E9] bg-[linear-gradient(#0f7a551f_1px,transparent_1px),linear-gradient(90deg,#0f7a551f_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-none dark:bg-[#07100E] text-[#10261F] dark:text-white'>
      <style>{css}</style>
      <div aria-hidden className='c-orb left-0 bottom-0 h-72 w-72 bg-[#3DDCB0]' />
      <div aria-hidden className='c-orb right-10 top-10 h-72 w-72 bg-[#FF7A7A]' />
      <div className='relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2'>
        <div className='c-rise'>
          <h2 className='text-4xl font-extrabold'>
            Say <span className='text-[#0F7A55] dark:text-[#3DDCB0]'>hello</span>
          </h2>
          <p className='mt-4 max-w-md text-[#10261F]/70 dark:text-white/70'>
            Found a bug or have an idea? Send a message.
          </p>
          <a href={`mailto:${EMAIL}`} className='mt-6 block font-bold hover:text-[#0F7A55] dark:hover:text-[#3DDCB0]'>
            {EMAIL}
          </a>
          <a href='https://github.com/Varun345-bit' target='_blank' rel='noreferrer' className='mt-2 block font-bold hover:text-[#0F7A55] dark:hover:text-[#3DDCB0]'>
            GitHub
          </a>
        </div>
        <form onSubmit={send} className='c-rise space-y-4' style={{ animationDelay: '.15s' }}>
          <input name='name' required placeholder='Your name' aria-label='Your name' className={field} />
          <textarea name='message' required rows={5} placeholder='Your message' aria-label='Your message' className={field} />
          <button className='bg-[#3DDCB0] px-8 py-3 font-bold text-[#07100E] transition hover:-translate-y-1 hover:bg-[#0F7A55] hover:text-white dark:hover:bg-white dark:hover:text-[#07100E]'>
            Open in email app
          </button>
        </form>
      </div>
      <div className='relative mx-auto max-w-6xl px-5 pb-20'>
        <h2 className='text-2xl font-extrabold'>Before you write</h2>
        <div className='mt-6 grid gap-5 md:grid-cols-3'>
          {[
            ['Reporting a bug', 'Say what you clicked, what happened and which device you used.'],
            ['Suggesting a feature', 'Describe the problem it would solve for you.'],
            ['Your privacy', 'Never send passwords or bank details.'],
          ].map(([title, text]) => (
            <div key={title} className='c-rise border border-black/15 dark:border-white/15 p-6 bg-white shadow-[6px_6px_0_#10261F] dark:bg-transparent dark:shadow-none transition hover:-translate-y-2 hover:border-[#3DDCB0]'>
              <h3 className='font-bold text-[#0F7A55] dark:text-[#3DDCB0]'>{title}</h3>
              <p className='mt-2 text-sm text-[#10261F]/70 dark:text-white/70'>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}