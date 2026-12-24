import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, Menu, X } from 'lucide-react';
import CityModal from './components/CityModal';
import Socials from './components/Socials';
import VideoCard from './components/VideoCard';
import VideoSlider, { outline } from './components/VideoSlider';
import { read, resultText, sendForm, SendResult } from './components/forms';
import { BIO, BOOKING_EMAIL, VIDEOS } from './content';
import { upcoming } from './seo';

const HERO = 'https://i.postimg.cc/PrgqVkyB/Screenshot-2025-11-22-at-1-46-41-PM.png';
const NAV = [['Shows', '/#shows'], ['Videos', '/videos'], ['About', '/about'], ['Contact', '/contact']] as const;
const orange = 'text-[#EF5B25]';

const Photo: React.FC<{ name: string; alt: string; ratio: [number, number]; className: string }> = ({ name, alt, ratio, className }) => (
  <img src={`/images/${name}-800.webp`} srcSet={`/images/${name}-800.webp 800w, /images/${name}-1600.webp 1600w`} sizes="(min-width: 768px) 50vw, 100vw" width={ratio[0]} height={ratio[1]} alt={alt} loading="lazy" className={className} />
);

const Header: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [open, setOpen] = useState(false);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    close.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);
  const text = dark ? 'text-white' : 'text-black';
  return (
    <>
      <header className={`absolute top-0 left-0 w-full z-50 py-6 ${dark ? 'bg-gradient-to-b from-black/80 via-black/40 to-transparent' : 'bg-white border-b border-zinc-100 shadow-sm'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="/" className={`text-2xl md:text-3xl font-bold tracking-tight ${text}`}>Cam <span className={dark ? orange : ''}>Amos</span></a>
          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {NAV.map(([n, h]) => <a key={n} href={h} className={`text-xs font-bold uppercase tracking-widest hover:text-[#EF5B25] transition-colors ${dark ? 'text-white' : 'text-gray-600'}`}>{n}</a>)}
            <span className={`h-4 w-px mx-2 ${dark ? 'bg-white/30' : 'bg-zinc-200'}`}></span>
            <Socials size={18} className="flex items-center gap-5" linkClass={`${text} hover:text-[#EF5B25]`} />
          </nav>
          <div className="md:hidden flex items-center gap-4">
            <a href="/#shows" className={`${dark ? 'text-white border-white hover:bg-white hover:text-black' : 'text-black border-black hover:bg-black hover:text-white'} border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors`}>Shows</a>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className={`${text} p-2 -mr-2`}><Menu size={24} /></button>
          </div>
        </div>
      </header>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[100] bg-black overflow-y-auto">
          <div className="flex flex-col min-h-full p-8">
            <div className="flex justify-between items-center mb-16">
              <span className="text-white text-2xl font-black tracking-tighter italic">CAM<span className={orange}>AMOS</span></span>
              <button ref={close} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="text-white p-2"><X size={32} /></button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col gap-8 mb-12">
              {NAV.map(([n, h]) => <a key={n} href={h} onClick={() => setOpen(false)} className={`text-4xl font-black uppercase italic tracking-tighter hover:text-[#EF5B25] ${n === 'Contact' ? orange : 'text-white'}`}>{n}</a>)}
            </nav>
            <Socials size={28} className="mt-auto flex gap-6" />
          </div>
        </div>
      )}
    </>
  );
};

const Shows: React.FC<{ onRequest: () => void }> = ({ onRequest }) => {
  const shows = upcoming();
  return (
    <section id="shows" className="py-24 bg-[#003C43] relative">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className={`flex flex-col items-center gap-8 ${shows.length ? 'mb-16 border-b-4 border-white pb-12' : ''}`}>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic text-white text-center">Upcoming Shows</h2>
          {!shows.length && <p className="text-white text-lg md:text-xl font-bold text-center max-w-xl">New dates are on the way. Tell Cam where he should perform next.</p>}
          <button type="button" onClick={onRequest} className="text-black uppercase tracking-widest font-black text-lg md:text-xl bg-white px-8 py-4 border-4 border-black shadow-[6px_6px_0px_0px_#EF5B25] hover:shadow-none transition-all hover:bg-[#EF5B25] hover:text-white">Request your city</button>
        </div>
        <div className="grid gap-6">
          {shows.map(s => {
            const d = new Date(`${s.date}T12:00:00Z`);
            return (
              <article key={s.date + s.venue} className="group bg-white hover:bg-[#FACC15] border-4 border-black p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all duration-200 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-16 w-full">
                  <time dateTime={s.date} className="text-black font-black text-4xl w-32 md:border-r-4 border-black md:pr-8 flex flex-col uppercase leading-none">
                    <span className="text-lg font-bold tracking-widest text-zinc-500 group-hover:text-black">{d.getUTCFullYear()}</span>
                    {d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}
                  </time>
                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-black text-black uppercase mb-1 tracking-tight">{s.city}</h3>
                    <p className="flex items-center text-zinc-500 group-hover:text-black font-bold text-lg uppercase tracking-wider"><MapPin size={18} className="mr-2" />{s.venue}</p>
                  </div>
                </div>
                {s.soldOut ? <span className="whitespace-nowrap px-6 py-3 bg-black text-white font-black text-sm tracking-widest -rotate-2">SOLD OUT</span>
                  : s.ticketLink && <a href={s.ticketLink} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap px-10 py-4 bg-[#EF5B25] text-black border-2 border-black font-black text-sm uppercase flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Tickets <ArrowRight size={16} /></a>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const About: React.FC<{ full?: boolean }> = ({ full }) => {
  const H = full ? 'h1' : 'h2';
  return (
    <section id="about" className={`grid grid-cols-1 md:grid-cols-2 min-h-[85vh] ${full ? 'pt-[84px]' : ''}`}>
      <div className="relative h-[75vh] md:h-auto overflow-hidden bg-black">
        <Photo name="cam-amos-comedian" ratio={[1600, 1582]} alt="Comedian Cam Amos in a denim jacket against an orange background" className="absolute inset-0 w-full h-full object-cover object-[50%_15%]" />
      </div>
      <div className="bg-white p-8 md:p-16 flex flex-col justify-center items-center text-center">
        <div className="max-w-lg">
          <H className={`${orange} mb-8 tracking-tighter leading-none italic`}>
            <span className="text-3xl md:text-4xl font-black uppercase block mb-2">About </span>
            <span className="text-6xl md:text-7xl xl:text-8xl font-black uppercase block">Cam Amos</span>
          </H>
          <div className="space-y-6 text-base md:text-lg font-bold text-zinc-800 leading-relaxed">
            {(full ? BIO : BIO.slice(0, 1)).map(p => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <p className="mt-8"><a href={full ? '/contact' : '/about'} className="inline-flex items-center gap-2 font-black uppercase tracking-widest text-sm text-black border-b-4 border-[#EF5B25] pb-1 hover:text-[#C2410C]">{full ? 'Book Cam' : 'More about Cam'} <ArrowRight size={16} /></a></p>
          <Socials className="flex gap-8 mt-10 justify-center" linkClass={`${orange} hover:text-black`} />
        </div>
      </div>
    </section>
  );
};

const Home: React.FC<{ onRequest: () => void }> = ({ onRequest }) => (
  <>
    <section id="hero" className="relative h-screen min-h-[560px] flex items-end justify-center overflow-hidden pb-16 md:pb-20 bg-black">
      <img src={HERO} alt="Cam Amos performing stand-up comedy on stage" width={1280} height={694} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-[#003C43] via-[#003C43]/70 to-transparent"></div>
      <div className="container mx-auto px-6 relative text-center">
        <h1 className="text-white font-black uppercase italic tracking-tighter leading-none text-6xl md:text-9xl">Cam <span className={orange}>Amos</span></h1>
        <p className="text-white font-bold uppercase tracking-[0.2em] text-xs md:text-base mt-4">Stand-up comedian from Minneapolis</p>
      </div>
    </section>
    <Shows onRequest={onRequest} />
    <section id="sketches" className="py-24 bg-zinc-100 overflow-hidden">
      <div className="container mx-auto px-6">
        <VideoSlider videos={VIDEOS.slice(0, 3)} title="Sketches" />
        <p className="text-center mt-8"><a href="/videos" className="inline-flex items-center gap-2 font-black uppercase tracking-widest text-sm text-black border-b-4 border-[#EF5B25] pb-1 hover:text-[#C2410C]">All videos <ArrowRight size={16} /></a></p>
      </div>
    </section>
    <About />
  </>
);

const Videos: React.FC = () => (
  <section className="pt-40 pb-24 bg-zinc-100">
    <div className="container mx-auto px-6">
      <h1 className={`text-5xl md:text-8xl font-black tracking-tighter uppercase italic ${orange} text-center leading-none mb-6`} style={outline}>Cam Amos Videos</h1>
      <p className="text-center text-lg font-bold text-zinc-700 mb-14">Comedy sketches and shorts from Minneapolis comedian Cam Amos.</p>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-12 max-w-6xl mx-auto">
        {VIDEOS.map(v => <article key={v.youtubeId}><VideoCard video={v} /><h2 className="text-xl font-black uppercase tracking-tight mt-4">{v.title}</h2><p className="text-zinc-600 font-medium mt-1">{v.description}</p></article>)}
      </div>
    </div>
  </section>
);

const field = 'w-full border-b border-zinc-400 py-3 text-lg font-bold text-black focus:border-[#EF5B25] outline-none transition-colors bg-transparent placeholder:text-zinc-500';
const Contact: React.FC = () => {
  const [result, setResult] = useState<SendResult | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = read(e.currentTarget);
    setBusy(true);
    setResult(await sendForm(`Website message from ${d.firstName} ${d.lastName}`.trim(), { Name: `${d.firstName} ${d.lastName}`.trim(), Email: d.email, Message: d.message }));
    setBusy(false);
  };
  return (
    <section className="min-h-screen bg-white pt-[100px] pb-20">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        <div className="w-full lg:w-1/2 pt-8">
          <h1 className="text-6xl md:text-8xl font-black text-black tracking-tighter mb-4 leading-none">WHATCHU <span className={orange}>WANT?</span></h1>
          <p className="text-sm text-zinc-600 font-medium mb-12 uppercase tracking-widest">Booking Cam Amos, or just saying hello?</p>
          <form onSubmit={submit} className="space-y-10">
            <div className="grid grid-cols-2 gap-10">
              <input name="firstName" required autoComplete="given-name" aria-label="First name" placeholder="First Name" className={field} />
              <input name="lastName" autoComplete="family-name" aria-label="Last name" placeholder="Last Name" className={field} />
            </div>
            <input name="email" type="email" required autoComplete="email" aria-label="Email address" placeholder="Email Address" className={field} />
            <textarea name="message" rows={4} required aria-label="Your message" placeholder="Your Message" className={`${field} resize-none`}></textarea>
            <button type="submit" disabled={busy} className="bg-black text-white px-12 py-5 text-sm font-black uppercase tracking-widest hover:bg-[#EF5B25] disabled:opacity-60 transition-all rounded-full shadow-lg">{busy ? 'Sending' : 'Send Message'}</button>
            {result && <p role="status" className="font-bold">{resultText[result]}</p>}
          </form>
          <p className="mt-10 text-zinc-700 font-medium">Prefer email? <a href={`mailto:${BOOKING_EMAIL}`} className="inline-block font-bold underline decoration-[#EF5B25] decoration-2 underline-offset-4">{BOOKING_EMAIL}</a></p>
        </div>
        <div className="w-full lg:w-1/2 aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
          <Photo name="cam-amos-contact" ratio={[1600, 1069]} alt="Comedian Cam Amos" className="w-full h-full object-cover object-[45%_50%]" />
        </div>
      </div>
    </section>
  );
};

const Privacy: React.FC = () => (
  <article className="container mx-auto px-6 max-w-2xl pt-40 pb-24 space-y-6 text-lg leading-relaxed text-zinc-800">
    <h1 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter text-black">Privacy Policy</h1>
    <p>Last updated December 23, 2026.</p>
    <h2 className="text-2xl font-black text-black">What you send</h2>
    <p>The contact and city request forms ask for things like your name, email, city and message. A phone number is always optional. What you send goes to Cam Amos and is used to reply to you and to decide where to perform.</p>
    <h2 className="text-2xl font-black text-black">Show updates</h2>
    <p>You only get emails or texts about shows if you tick the box asking for them. To stop, reply and say so.</p>
    <h2 className="text-2xl font-black text-black">Videos</h2>
    <p>Videos are hosted by YouTube. When you press play, YouTube may collect information under Google's own privacy policy.</p>
    <h2 className="text-2xl font-black text-black">Your choices</h2>
    <p>To see or delete what you've sent, email <a href={`mailto:${BOOKING_EMAIL}`} className="font-bold underline break-all">{BOOKING_EMAIL}</a>.</p>
  </article>
);

const NotFound: React.FC = () => (
  <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 gap-8 bg-white">
    <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">This page <span className={orange}>bombed</span></h1>
    <p className="text-lg font-bold text-zinc-700">There's nothing at this address.</p>
    <a href="/" className="bg-black text-white px-10 py-4 text-sm font-black uppercase tracking-widest rounded-full hover:bg-[#EF5B25]">Back to the site</a>
  </section>
);

const App: React.FC<{ path: string }> = ({ path }) => {
  const [asking, setAsking] = useState(false);
  const close = useCallback(() => setAsking(false), []);
  useEffect(() => { document.body.style.overflow = asking ? 'hidden' : ''; }, [asking]);
  const page = path === '/' ? <Home onRequest={() => setAsking(true)} /> : path === '/about' ? <About full /> : path === '/videos' ? <Videos /> : path === '/contact' ? <Contact /> : path === '/privacy' ? <Privacy /> : <NotFound />;
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#EF5B25] selection:text-white">
      <Header dark={path === '/'} />
      <main>{page}</main>
      {asking && <CityModal onClose={close} />}
      <footer className="bg-black text-white pt-12 pb-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10 border-b border-white/10">
            <a href="/" className="text-4xl font-black tracking-tighter italic md:flex-1 text-center md:text-left">CAM<span className={orange}>AMOS</span></a>
            <a href="/contact" className={`text-xs font-black uppercase tracking-[0.2em] ${orange} hover:text-white transition-all bg-white/5 px-6 py-2.5 rounded-full border border-white/10 hover:border-[#EF5B25]`}>Bookings &amp; Inquiries</a>
            <Socials className="flex items-center gap-8 md:flex-1 justify-center md:justify-end" />
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6 text-zinc-400 text-[11px] font-bold uppercase tracking-widest">
            <p suppressHydrationWarning>© {new Date().getFullYear()} Cam Amos. All rights reserved.</p>
            <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6">{NAV.map(([n, h]) => <a key={n} href={h} className="hover:text-white">{n}</a>)}<a href="/privacy" className="hover:text-white">Privacy Policy</a></nav>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
