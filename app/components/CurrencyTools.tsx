'use client';

import { useEffect, useState } from 'react';
import { CURRENCIES, money, setCurrency, useCurrency } from '../lib/currency';

const field = 'w-full border-2 border-current bg-transparent p-2';
const label = (c: string) => (c === 'JPY' ? 'JPY ¥' : c);
const options = CURRENCIES.map((c) => (
  <option key={c} value={c} className='text-black'>
    {label(c)}
  </option>
));

export function CurrencySelect() {
  const code = useCurrency();
  return (
    <label className='relative mt-4 flex items-center gap-2 text-sm font-bold'>
      My currency
      <select value={code} onChange={(e) => setCurrency(e.target.value)} className='border-2 border-current bg-transparent px-2 py-1'>
        {options}
      </select>
    </label>
  );
}

export function Converter() {
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [data, setData] = useState<{ rates: Record<string, number>; time_last_update_utc: string }>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((d) => (d.result === 'success' ? setData(d) : setFailed(true)))
      .catch(() => setFailed(true));
  }, []);

  const result = data && money((Number(amount) / data.rates[from]) * data.rates[to], to);

  return (
    <div className='p-5'>
      <h3 className='mb-3 text-lg font-bold'>Currency converter</h3>
      <div className='grid gap-3 sm:grid-cols-3'>
        <input type='number' min='0' value={amount} onChange={(e) => setAmount(e.target.value)} aria-label='Amount' className={field} />
        <select value={from} onChange={(e) => setFrom(e.target.value)} aria-label='From' className={field}>{options}</select>
        <select value={to} onChange={(e) => setTo(e.target.value)} aria-label='To' className={field}>{options}</select>
      </div>
      <p className='mt-4 text-2xl font-extrabold'>{failed ? 'Rates unavailable' : result ?? 'Loading…'}</p>
      {data && <p className='mt-1 text-xs opacity-60'>Updated {data.time_last_update_utc.slice(0, 16)}</p>}
      <a href='https://www.exchangerate-api.com' target='_blank' rel='noreferrer' className='text-xs underline opacity-60'>
        Rates By Exchange Rate API
      </a>
    </div>
  );
}
