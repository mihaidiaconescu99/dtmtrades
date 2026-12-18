import { Wrench } from 'lucide-react';

export default function PropFirmHub() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 pt-20 text-white">
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/[0.05] blur-3xl" />
      <div className="relative w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/[0.025] px-8 py-16 text-center shadow-[0_30px_120px_rgba(0,0,0,0.5)] sm:px-16"><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-amber-300/20 bg-amber-300/10 text-amber-200"><Wrench size={26} strokeWidth={1.5} /></div><p className="mt-8 text-[10px] font-bold uppercase tracking-[0.32em] text-amber-200/70">Prop firm desk</p><h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">On Maintenance</h1><p className="mx-auto mt-5 max-w-md text-sm leading-7 text-zinc-400">The comparison desk is temporarily offline while the firm data and account rules are being refreshed.</p><div className="mx-auto mt-10 h-px max-w-xs bg-gradient-to-r from-transparent via-amber-200/30 to-transparent" /><p className="mt-6 text-xs text-zinc-600">Please check back soon.</p></div>
    </section>
  );
}
