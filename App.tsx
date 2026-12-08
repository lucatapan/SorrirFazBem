import React, { useState } from "react";
import heroImg from "container:///mnt/data/src/assets/3ca33d2288362a2c-image_20261207_203939.webp";
import receptionImg from "container:///mnt/data/src/assets/f5343642e92f91d6-image_20261207_203936.webp";
import whiteningImg from "container:///mnt/data/src/assets/e6847559bbe03b1b-image_20261207_203934_2.webp";
import implantImg from "container:///mnt/data/src/assets/8cbd2dac38c175f4-image_20261207_203934_1.webp";
import teamImg from "container:///mnt/data/src/assets/413385dfb9751177-image_20261207_203934.webp";
import childImg from "container:///mnt/data/src/assets/e731d88a8795a4c0-image_20261207_203935.webp";
import { Menu, X, Play, Star, MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Sparkles, ShieldCheck, Heart, ArrowRight, CalendarCheck } from "lucide-react";

const services = [
  { name: "Clareamento", desc: "Dentes mais brancos e um sorriso iluminado em poucas sessões, com segurança e resultado natural.", img: whiteningImg, tag: "Estética do sorriso" },
  { name: "Implantes", desc: "Recupere função, conforto e confiança com implantes planejados digitalmente para o seu caso.", img: implantImg, tag: "Reabilitação oral" },
  { name: "Ortodontia", desc: "Alinhe os dentes com aparelhos modernos e acompanhamento próximo em cada etapa.", img: receptionImg, tag: "Alinhamento" },
  { name: "Clínica Geral", desc: "Prevenção, limpeza, restaurações e cuidados completos para manter sua saúde bucal em dia.", img: teamImg, tag: "Cuidado completo" },
  { name: "Odontopediatria", desc: "Atendimento lúdico e acolhedor para crianças perderem o medo do dentista desde cedo.", img: childImg, tag: "Para os pequenos" },
];

const team = [
  { name: "Dra. Camila Santos", role: "Clínica Geral", img: teamImg },
  { name: "Dr. Rafael Mendes", role: "Implantodontista", img: implantImg },
  { name: "Dra. Juliana Costa", role: "Ortodontista", img: childImg },
];

const testimonials = [
  { name: "Mariana L.", text: "Fui atendida com tanto carinho que perdi o medo. Meu sorriso mudou e minha autoestima também.", stars: 5 },
  { name: "Carlos Eduardo", text: "O implante foi tranquilo do início ao fim. Equipe atenciosa e clínica impecável do começo ao fim.", stars: 5 },
  { name: "Fernanda R.", text: "Levo minha filha e ela sai feliz da consulta. Atendimento humanizado de verdade, recomendo demais.", stars: 5 },
];

const gallery = [heroImg, receptionImg, whiteningImg, implantImg, teamImg, childImg];

export default function App(){
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeReel, setActiveReel] = useState<number | null>(null);
  const [form, setForm] = useState({name:"", phone:"", service:"Clareamento"});
  const [sent, setSent] = useState(false);

  const reels = [
    { img: heroImg, label: "1 - Tour pela clínica" },
    { img: whiteningImg, label: "2 - Clareamento: antes e depois do sorriso" },
    { img: childImg, label: "3 - Crianças sem medo do dentista" },
  ];

  return (
    <div data-safe-area-inset-root style={{boxSizing:"border-box", paddingTop:"var(--safe-area-inset-top)"}} className="min-h-screen bg-[var(--bg)] overflow-x-clip">
      {/* Header */}
      <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-40 bg-white/90 backdrop-blur border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-2 shrink-0">
            <span className="w-10 h-10 rounded-2xl bg-[var(--teal)] text-white grid place-items-center font-black text-lg">S</span>
            <span className="leading-none">
              <span className="block font-extrabold text-[17px] text-teal-900">Sorrir Faz Bem</span>
              <span className="block text-[11px] tracking-widest uppercase text-teal-600 font-bold">Odontologia</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-teal-900">
            <a href="#sobre" className="hover:text-[var(--teal)]">Sobre</a>
            <a href="#servicos" className="hover:text-[var(--teal)]">Serviços</a>
            <a href="#equipe" className="hover:text-[var(--teal)]">Equipe</a>
            <a href="#depoimentos" className="hover:text-[var(--teal)]">Depoimentos</a>
            <a href="#contato" className="hover:text-[var(--teal)]">Contato</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contato" className="hidden sm:inline-flex bg-[var(--teal)] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[var(--teal-dark)]">Agendar</a>
            <button onClick={()=>setMenuOpen(!menuOpen)} className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-teal-200" aria-label="Abrir menu">{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
          </div>
        </div>
        {menuOpen && (
          <nav className="lg:hidden border-t border-teal-100 bg-white px-4 py-4 flex flex-col gap-3 font-semibold">
            <a onClick={()=>setMenuOpen(false)} href="#sobre">Sobre</a><a onClick={()=>setMenuOpen(false)} href="#servicos">Serviços</a><a onClick={()=>setMenuOpen(false)} href="#equipe">Equipe</a><a onClick={()=>setMenuOpen(false)} href="#depoimentos">Depoimentos</a><a onClick={()=>setMenuOpen(false)} href="#contato">Contato</a>
            <a onClick={()=>setMenuOpen(false)} href="#contato" className="bg-[var(--teal)] text-white text-center py-3 rounded-full font-bold">Agendar Avaliação</a>
          </nav>
        )}
      </header>

      <main id="inicio">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 lg:pt-14 pb-10 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] font-bold text-teal-950">Seu sorriso merece o <span className="text-[var(--teal)] italic">melhor cuidado</span></h1>
            <p className="mt-5 text-lg text-[var(--muted)] max-w-xl">Tratamentos modernos e atendimento humanizado em Itapecerica da Serra, para você sorrir com saúde, conforto e confiança.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contato" className="inline-flex items-center gap-2 bg-[var(--teal)] text-white px-6 py-3.5 rounded-full font-bold shadow-lg shadow-teal-600/20"><CalendarCheck size={18}/> Agendar Avaliação</a>
              <a href="#servicos" className="inline-flex items-center gap-2 bg-white border border-teal-200 px-6 py-3.5 rounded-full font-bold text-teal-900">Ver Serviços <ArrowRight size={18}/></a>
            </div>
            <div className="mt-10 grid grid-cols-3 max-w-lg divide-x divide-teal-100 bg-white rounded-3xl border border-teal-100 p-4 text-center">
              <div><p className="text-2xl sm:text-3xl font-black text-teal-900">2500+</p><p className="text-xs sm:text-sm text-[var(--muted)] font-semibold">sorrisos transformados</p></div>
              <div><p className="text-2xl sm:text-3xl font-black text-teal-900 flex items-center justify-center gap-1">4.9 <Star size={18} className="fill-amber-400 text-amber-400"/></p><p className="text-xs sm:text-sm text-[var(--muted)] font-semibold">avaliação média</p></div>
              <div><p className="text-2xl sm:text-3xl font-black text-teal-900">8 anos</p><p className="text-xs sm:text-sm text-[var(--muted)] font-semibold">cuidando de você</p></div>
            </div>
          </div>
          <div className="relative">
            <img src={heroImg} alt="Dentista e paciente sorrindo na Clínica Sorrir Faz Bem" className="w-full h-[420px] sm:h-[540px] object-cover rounded-[24px] shadow-2xl"/>
            <div className="absolute -bottom-4 left-4 sm:left-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-teal-100">
              <span className="w-10 h-10 rounded-full bg-teal-50 grid place-items-center text-[var(--teal)]"><ShieldCheck size={20}/></span>
              <div><p className="font-extrabold text-sm text-teal-950">Avaliação sem compromisso</p><p className="text-xs text-[var(--muted)]">Primeiro passo para o seu novo sorriso</p></div>
            </div>
            <div className="absolute top-4 right-4 bg-white/95 rounded-full px-3 py-1.5 text-xs font-bold text-teal-800 flex items-center gap-1"><Sparkles size={14}/> Itapecerica da Serra - SP</div>
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
            <img src={receptionImg} alt="Recepção acolhedora da clínica" className="w-full h-[360px] object-cover rounded-[24px]"/>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-teal-950">Um lugar pensado para você se sentir em casa</h2>
              <p className="mt-4 text-[var(--muted)] leading-relaxed">Na Clínica Sorrir Faz Bem, unimos tecnologia, conforto e escuta atenta. Cada detalhe — da recepção ao atendimento — foi pensado para transformar a ida ao dentista em uma experiência leve.</p>
              <div className="mt-6 space-y-3">
                {["Atendimento humanizado em cada consulta","Tecnologia moderna para tratamentos mais precisos","Ambiente confortável e acolhedor para toda a família"].map(t=>(
                  <div key={t} className="flex gap-3 items-start"><span className="w-6 h-6 rounded-full bg-teal-50 text-[var(--teal)] grid place-items-center shrink-0 mt-0.5"><Heart size={14}/></span><p className="font-semibold text-teal-900">{t}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div><h2 className="text-4xl sm:text-5xl font-bold text-teal-950">Serviços para cada sorriso</h2><p className="text-[var(--muted)] mt-2">Do check-up ao tratamento completo, cuidamos de você em todas as fases.</p></div>
            <a href="#contato" className="font-bold text-[var(--teal)] inline-flex items-center gap-1">Falar com a clínica <ArrowRight size={16}/></a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(s=>(
              <article key={s.name} className="bg-white rounded-[24px] overflow-hidden border border-teal-100 shadow-sm hover:shadow-xl transition">
                <div role="img" aria-label={s.name} style={{backgroundImage:`url(${s.img})`}} className="w-full h-52 bg-cover bg-center"/>
                <div className="p-5">
                  <span className="text-[11px] font-extrabold tracking-widest uppercase text-[var(--teal)] bg-teal-50 px-2.5 py-1 rounded-full">{s.tag}</span>
                  <h3 className="text-2xl font-bold mt-3 text-teal-950">{s.name}</h3>
                  <p className="text-sm text-[var(--muted)] mt-2 leading-relaxed">{s.desc}</p>
                  <a href="#contato" className="mt-4 inline-flex items-center gap-1 font-bold text-[var(--teal)] text-sm">Agendar este serviço <ArrowRight size={15}/></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Mini Reels */}
        <section className="bg-teal-950 py-16 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><h2 className="text-4xl sm:text-5xl font-bold">Mini Reels da Clínica</h2><p className="text-teal-100/80 mt-2">Conheça de perto nosso espaço, resultados e o cuidado com os pequenos.</p></div>
              <a href="https://instagram.com" target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-white text-teal-950 px-5 py-3 rounded-full font-bold"><Instagram size={18}/> Ver no Instagram</a>
            </div>
            <div className="mt-8 grid sm:grid-cols-3 gap-5">
              {reels.map((r,i)=>(
                <button key={r.label} onClick={()=>setActiveReel(activeReel===i?null:i)} className="relative aspect-[9/16] rounded-[24px] overflow-hidden text-left group border border-white/10">
                  <div role="img" aria-label={r.label} style={{backgroundImage:`url(${r.img})`}} className="kenburns absolute inset-0 bg-cover bg-center"/>
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20"/>
                  <span className="absolute inset-0 grid place-items-center"><span className="w-16 h-16 rounded-full bg-white/95 text-teal-900 grid place-items-center shadow-xl group-hover:scale-110 transition"><Play size={26} className="fill-current ml-1"/></span></span>
                  <span className="absolute bottom-0 inset-x-0 p-4"><span className="block font-bold leading-snug">{r.label}</span><span className="block text-xs text-white/80 mt-1">{activeReel===i?"Reproduzindo prévia • Toque para pausar":"Toque para assistir"}</span></span>
                  <span className="absolute top-3 left-3 bg-black/40 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-bold">REEL</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-teal-950">Sorrisos reais</h2>
            <p className="hidden sm:block text-sm text-[var(--muted)] font-semibold">Arraste para ver mais →</p>
          </div>
          <div className="mt-6 flex gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 pb-2 snap-x">
            {gallery.map((img,i)=>(
              <div key={i} role="img" aria-label={`Sorriso real ${i+1} na Clínica Sorrir Faz Bem`} style={{backgroundImage:`url(${img})`}} className="snap-start shrink-0 w-[280px] sm:w-[340px] h-[380px] bg-cover bg-center rounded-[24px]"/>
            ))}
          </div>
        </section>

        {/* Equipe */}
        <section id="equipe" className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 text-center">Quem cuida do seu sorriso</h2>
            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              {team.map(m=>(
                <div key={m.name} className="text-center bg-[var(--bg)] rounded-[24px] p-6 border border-teal-100">
                  <div role="img" aria-label={m.name} style={{backgroundImage:`url(${m.img})`}} className="w-32 h-32 rounded-full bg-cover bg-center mx-auto ring-4 ring-white shadow"/>
                  <h3 className="text-xl font-bold mt-4 text-teal-950">{m.name}</h3>
                  <p className="text-[var(--teal)] font-bold text-sm">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section id="depoimentos" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950">Quem já sorriu com a gente</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {testimonials.map(t=>(
              <figure key={t.name} className="bg-white rounded-[24px] p-6 border border-teal-100">
                <div className="flex gap-1">{Array.from({length:t.stars}).map((_,i)=><Star key={i} size={16} className="fill-amber-400 text-amber-400"/>)}</div>
                <blockquote className="mt-3 text-teal-900 leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-4 font-extrabold text-teal-950">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CTA + Contato */}
        <section id="contato" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="bg-[var(--teal)] rounded-[28px] p-6 sm:p-10 text-white grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold leading-tight">Pronto para sorrir sem medo?</h2>
              <p className="mt-3 text-teal-50">Agende sua avaliação e descubra o melhor plano para o seu sorriso.</p>
              <div className="mt-6 space-y-3 text-sm">
                <p className="flex gap-2 items-start"><MapPin size={18} className="shrink-0"/> Rua Exemplo, 123 - Centro, Itapecerica da Serra - SP</p>
                <p className="flex gap-2 items-center"><Phone size={18}/> (11) 99999-9999</p>
                <p className="flex gap-2 items-center"><Mail size={18}/> contato@sorrirfazbem.com.br</p>
                <p className="flex gap-2 items-start"><Clock size={18} className="shrink-0"/> Seg a Sex: 8h às 18h • Sábado: 8h às 12h</p>
              </div>
            </div>
            <form onSubmit={(e)=>{e.preventDefault(); if(form.name.trim() && form.phone.trim()) setSent(true);}} className="bg-white text-teal-950 rounded-[24px] p-5 sm:p-6 space-y-3">
              <h3 className="text-2xl font-bold">Agendar avaliação</h3>
              <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Seu nome" className="w-full border border-teal-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-[var(--teal)]"/>
              <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Seu WhatsApp" className="w-full border border-teal-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-[var(--teal)]"/>
              <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="w-full border border-teal-200 rounded-xl px-4 py-3 bg-white">
                {services.map(s=><option key={s.name}>{s.name}</option>)}
              </select>
              <button className="w-full bg-[var(--teal)] text-white py-3.5 rounded-full font-bold hover:bg-[var(--teal-dark)]">Confirmar agendamento</button>
              {sent && <p className="text-sm font-bold text-[var(--teal)] bg-teal-50 rounded-xl px-4 py-3">Obrigado, {form.name}! Recebemos seu pedido de {form.service}. Entraremos em contato pelo WhatsApp.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-teal-950 text-teal-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="font-bold text-white">Clínica Sorrir Faz Bem • Itapecerica da Serra - SP</p>
          <p>Desenvolvido com amor pela equipe Hare</p>
        </div>
      </footer>

      <a href="https://wa.me/5511999999999" target="_blank" rel="noopener" aria-label="Falar no WhatsApp" className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-2xl hover:scale-105 transition">
        <MessageCircle size={26}/>
      </a>
    </div>
  );
}
