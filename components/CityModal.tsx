import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { read, resultText, sendForm, SendResult } from './forms';

const input = 'w-full bg-gray-50 text-black border border-gray-200 rounded-lg md:rounded-xl px-3 py-2 md:py-3 text-base focus:ring-2 focus:ring-[#EF5B25] focus:border-transparent outline-none transition-all placeholder-gray-400 font-bold';
const label = 'block text-[10px] md:text-xs font-bold text-gray-500 mb-1 uppercase tracking-widest';

const CityModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [result, setResult] = useState<SendResult | null>(null);
  const [busy, setBusy] = useState(false);
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    first.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = read(e.currentTarget);
    setBusy(true);
    setResult(await sendForm(`Come to ${d.city}!`, { Name: d.firstName, City: d.city, Email: d.email, Phone: d.phone, 'OK to email or text about shows': d.consent ? 'Yes' : 'No' }));
    setBusy(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div role="dialog" aria-modal="true" aria-labelledby="city-title" className="relative bg-white w-full max-w-xl max-h-full overflow-y-auto rounded-2xl md:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
        <button type="button" onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-black transition-colors p-2 z-10 bg-white rounded-full" aria-label="Close"><X size={22} /></button>
        <div className="p-5 md:p-10">
          <div className="text-center mb-4 md:mb-8">
            <h2 id="city-title" className="text-2xl md:text-5xl font-black text-black mb-1 tracking-tight leading-none uppercase">Join The <span className="text-[#EF5B25]">Family</span></h2>
            <p className="text-gray-500 text-[10px] md:text-sm font-bold uppercase tracking-widest mt-1">Tell Cam where to perform next</p>
          </div>
          {result ? <p role="status" className="text-center text-lg font-bold py-6">{resultText[result]}</p> : (
            <form onSubmit={submit} className="space-y-3 md:space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                <div><label htmlFor="c-name" className={label}>First Name</label><input ref={first} id="c-name" name="firstName" required autoComplete="given-name" className={input} /></div>
                <div><label htmlFor="c-city" className={label}>City</label><input id="c-city" name="city" required autoComplete="address-level2" className={input} /></div>
                <div><label htmlFor="c-email" className={label}>Email</label><input id="c-email" type="email" name="email" required autoComplete="email" className={input} /></div>
                <div><label htmlFor="c-phone" className={label}>Phone (optional)</label><input id="c-phone" type="tel" name="phone" autoComplete="tel" className={input} /></div>
              </div>
              <label className="flex items-start gap-3 pt-1 cursor-pointer">
                <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-[#EF5B25]" />
                <span className="text-[11px] leading-snug text-gray-500 font-bold">I consent to receive marketing emails and texts about shows. Msg &amp; data rates may apply. See the <a href="/privacy" className="underline">privacy policy</a>.</span>
              </label>
              <button type="submit" disabled={busy} className="w-full bg-[#EF5B25] hover:bg-black text-white disabled:opacity-60 rounded-lg md:rounded-xl font-black text-sm md:text-lg py-3 md:py-4 transition-all shadow-lg uppercase tracking-widest">{busy ? 'Sending' : 'Request my city'}</button>
            </form>
          )}
          <p className="text-center text-[10px] text-zinc-500 mt-4 md:mt-6 font-bold tracking-tight uppercase">No spam. Just laughs.</p>
        </div>
      </div>
    </div>
  );
};
export default CityModal;
