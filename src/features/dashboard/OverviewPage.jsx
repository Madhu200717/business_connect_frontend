import { ArrowRight, CalendarDays, ChevronRight, CircleHelp, Clock3, Headphones, Sparkles, UsersRound } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import '../shared/feature.css';

const gatherings = [
  { month: 'NOV', day: '28', title: 'Monthly CLUB', detail: 'Business breakfast · Hyderabad', time: '9:00 AM IST', tone: 'blue' },
  { month: 'DEC', day: '05', title: 'Business visit', detail: 'Small group · Optional', time: '10:00 AM IST', tone: 'amber' },
];

export function OverviewPage({ onNavigate }) {
  return <>
    <div className="page-heading page-heading--between">
      <div><p className="eyebrow">THURSDAY, NOVEMBER 19, 2026 <span className="eyebrow__dot">·</span> HYDERABAD FOUNDERS</p><h1>Good morning, Aditi <span className="heading-wave">✳</span></h1><p className="page-subtitle">Here’s what’s happening across your business community.</p></div>
      <Button variant="secondary"><CircleHelp size={17} /> How the CLUB works</Button>
    </div>

    <section className="hero-card">
      <div className="hero-card__content"><span className="eyebrow hero-card__eyebrow"><span className="live-dot" /> NEXT UP · WEEKLY GATHERING</span><h2>Your people are<br />in the room.</h2><p>Join your chapter for focused introductions, shared experience and meaningful next steps.</p><div className="hero-card__meta"><span><CalendarDays size={16} /> Today, Nov 19</span><span><Clock3 size={16} /> 6:30 PM IST</span><span><UsersRound size={16} /> Hyderabad Founders</span></div><div className="hero-card__actions"><Button onClick={() => onNavigate('audio-room')}>Enter audio room <ArrowRight size={17} /></Button><button className="text-button" onClick={() => onNavigate('gatherings')}>View gathering details <ChevronRight size={16} /></button></div></div>
      <div className="hero-card__art" aria-hidden="true"><div className="orbit orbit--outer" /><div className="orbit orbit--inner" /><div className="orbit-core"><span>B</span></div><span className="orbit-node orbit-node--one">NP</span><span className="orbit-node orbit-node--two">VR</span><span className="orbit-node orbit-node--three">AM</span><span className="orbit-node orbit-node--four">FI</span></div>
      <div className="hero-card__foot"><span><span className="avatar-stack"><i>NP</i><i>VR</i><i>AM</i><i>+8</i></span> <span><strong>11 members</strong> are expected today</span></span><span>75 min <span className="hero-card__foot-dot">·</span> Moderated chapter room</span></div>
    </section>

    <div className="section-heading"><div><h2>Your business at a glance</h2><p>Small steps, steady relationships, real growth.</p></div><button className="link-button" onClick={() => onNavigate('profile')}>View your profile <ArrowRight size={15} /></button></div>
    <section className="stats-grid">
      <Card className="stat-card"><div className="stat-card__top"><span className="stat-icon stat-icon--mint"><Sparkles size={18} /></span><span className="stat-trend">Getting started</span></div><p className="stat-card__label">Business class</p><div className="stat-card__value">L2 <span>of 5</span></div><div className="level-track"><i /></div><p className="stat-card__foot">Growing small business</p></Card>
      <Card className="stat-card"><div className="stat-card__top"><span className="stat-icon stat-icon--blue"><UsersRound size={18} /></span><button className="card-arrow" aria-label="View connections" onClick={() => onNavigate('connections')}><ArrowRight size={16} /></button></div><p className="stat-card__label">Your connections</p><div className="stat-card__value">03 <span>active</span></div><p className="stat-card__foot"><span className="mini-avatars"><i>VR</i><i>FK</i><i>SD</i></span> Keep the conversation going</p></Card>
      <Card className="stat-card"><div className="stat-card__top"><span className="stat-icon stat-icon--peach"><Headphones size={18} /></span><button className="card-arrow" aria-label="View referrals" onClick={() => onNavigate('referrals')}><ArrowRight size={16} /></button></div><p className="stat-card__label">Referrals in progress</p><div className="stat-card__value">02 <span>being nurtured</span></div><p className="stat-card__foot">Thoughtful introductions build trust.</p></Card>
    </section>

    <div className="lower-grid">
      <section className="panel upcoming-panel"><div className="section-heading section-heading--compact"><div><h2>Coming up</h2><p>Make room for the conversations that matter.</p></div><button className="link-button" onClick={() => onNavigate('gatherings')}>All gatherings <ArrowRight size={15} /></button></div><div className="event-list">{gatherings.map((event) => <button className="event-row" key={event.title} onClick={() => onNavigate('gatherings')}><span className={`event-date event-date--${event.tone}`}><small>{event.month}</small><strong>{event.day}</strong></span><span className="event-info"><strong>{event.title}</strong><small>{event.detail}</small></span><span className="event-time">{event.time}<ChevronRight size={16} /></span></button>)}</div></section>
      <section className="chapter-card"><div className="chapter-card__top"><span className="chapter-card__icon"><UsersRound size={19} /></span><span className="chapter-card__pill"><i /> YOUR CHAPTER</span></div><h2>Hyderabad<br />Founders</h2><p>A close-knit circle for curious, growth-minded business owners.</p><div className="chapter-card__rule" /><div className="chapter-card__foot"><span><strong>22</strong><small>members</small></span><span><strong>5</strong><small>business classes</small></span><button onClick={() => onNavigate('chapters')} aria-label="Open chapter"><ArrowRight size={18} /></button></div></section>
    </div>
    <footer className="page-footer">Business Network CLUB <span>·</span> Build trust. Grow together.</footer>
  </>;
}
