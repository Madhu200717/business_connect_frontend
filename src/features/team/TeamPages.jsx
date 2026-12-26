import { useState } from 'react';
import { ArrowUpRight, Headphones, Mic, MicOff, MoreHorizontal, PhoneOff, Plus, Search, Send, UsersRound } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import '../shared/feature.css';
import './team.css';

const members = [
  { initials: 'AD', name: 'Aditi Desai', business: 'Fieldline Solutions', role: 'Business strategy', status: 'You', color: 'lavender' },
  { initials: 'NP', name: 'Neel Patel', business: 'Northstar Finance', role: 'Financial planning', status: 'Online', color: 'sage' },
  { initials: 'VR', name: 'Vanya Rao', business: 'Kindred Studio', role: 'Brand & design', status: 'Online', color: 'peach' },
  { initials: 'AM', name: 'Arjun Mehta', business: 'Morrow Health', role: 'Wellness services', status: 'Away', color: 'blue' },
  { initials: 'FK', name: 'Farah Khan', business: 'Open Door Realty', role: 'Real estate', status: 'Offline', color: 'rose' },
  { initials: 'SD', name: 'Samar Das', business: 'Goodgrain Foods', role: 'Food & hospitality', status: 'Online', color: 'gold' },
];
const initialMessages = [
  { initials: 'NP', name: 'Neel Patel', time: '9:42 AM', text: 'Morning team! I have two open spots for a finance check-in this week if anyone would find that useful.', color: 'sage' },
  { initials: 'VR', name: 'Vanya Rao', time: '9:48 AM', text: 'That would be lovely, Neel. I’ll message you directly to find a time.', color: 'peach' },
  { initials: 'AM', name: 'Arjun Mehta', time: '10:03 AM', text: 'Quick reminder: our chapter voice catch-up is at 6:30 today. Looking forward to seeing everyone.', color: 'blue' },
];
function Avatar({ member, size = '' }) { return <span className={`team-avatar team-avatar--${member.color} ${size ? `team-avatar--${size}` : ''}`}>{member.initials}</span>; }

export function TeamDirectoryPage() {
  const [query, setQuery] = useState('');
  const shown = members.filter((member) => `${member.name} ${member.business} ${member.role}`.toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="page-heading team-heading"><div><p className="eyebrow">HYDERABAD FOUNDERS · YOUR TEAM</p><h1>Everyone</h1><p className="page-subtitle">Get to know the people growing alongside you.</p></div><span className="team-count"><UsersRound size={15} /> 22 members</span></div>
    <Card className="team-directory"><div className="team-directory__bar"><div><h2>Chapter members</h2><p>Find a person or business in your chapter.</p></div><label className="team-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search members" aria-label="Search members" /></label></div><div className="member-grid">{shown.map((member) => <article className="member-card" key={member.name}><Avatar member={member} size="large" /><div className="member-card__body"><div className="member-card__name"><h3>{member.name}</h3><span className={`presence presence--${member.status.toLowerCase()}`}><i />{member.status}</span></div><p>{member.business}</p><small>{member.role}</small></div><button className="member-card__more" aria-label={`More about ${member.name}`}><MoreHorizontal size={18} /></button></article>)}</div>{shown.length === 0 && <p className="empty-state">No members match “{query}”. Try a name or business.</p>}</Card>
  </>;
}

export function TeamChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  function sendMessage(event) { event.preventDefault(); const text = draft.trim(); if (!text) return; setMessages((current) => [...current, { initials: 'AD', name: 'Aditi Desai', time: 'Just now', text, color: 'lavender' }]); setDraft(''); }
  return <>
    <div className="page-heading team-heading"><div><p className="eyebrow">YOUR CHAPTER · CONVERSATIONS</p><h1>Team chat</h1><p className="page-subtitle">A shared space for updates, questions and good ideas.</p></div><Button variant="secondary"><Plus size={16} /> New conversation</Button></div>
    <div className="chat-layout"><Card className="chat-sidebar"><div className="chat-sidebar__top"><h2>Messages</h2><button aria-label="New conversation"><Plus size={17} /></button></div><button className="chat-room chat-room--active"><span className="chat-room__icon"><UsersRound size={17} /></span><span><strong>Hyderabad Founders</strong><small>Chapter group · 22 members</small></span><i className="chat-unread">3</i></button><button className="chat-room"><span className="chat-room__avatar">NP</span><span><strong>Neel Patel</strong><small>Finance check-in</small></span><span className="chat-room__time">9:48</span></button><button className="chat-room"><span className="chat-room__avatar chat-room__avatar--peach">VR</span><span><strong>Vanya Rao</strong><small>Brand introduction</small></span><span className="chat-room__time">Yesterday</span></button><button className="chat-room"><span className="chat-room__avatar chat-room__avatar--blue">AM</span><span><strong>Arjun Mehta</strong><small>Thanks for the intro!</small></span><span className="chat-room__time">Tue</span></button></Card>
      <Card className="chat-thread"><header className="chat-thread__header"><span className="chat-thread__group"><span className="chat-room__icon"><UsersRound size={17} /></span><span><strong>Hyderabad Founders</strong><small>22 members · 8 online</small></span></span><button className="member-card__more" aria-label="Conversation options"><MoreHorizontal size={19} /></button></header><div className="chat-messages"><div className="chat-day">TODAY</div>{messages.map((message, index) => <article className="chat-message" key={`${message.name}-${index}`}><Avatar member={message} /><div><div className="chat-message__meta"><strong>{message.name}</strong><time>{message.time}</time></div><p>{message.text}</p></div></article>)}</div><form className="chat-compose" onSubmit={sendMessage}><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message to your chapter..." aria-label="Write a message" /><button type="button" aria-label="Add attachment"><Plus size={18} /></button><Button type="submit" aria-label="Send message"><Send size={16} /> <span>Send</span></Button></form><p className="chat-prototype-note">Prototype conversation · Messages are only visible in this preview.</p></Card>
    </div>
  </>;
}

export function VoiceRoomPage() {
  const [joined, setJoined] = useState(false);
  const [muted, setMuted] = useState(false);
  return <>
    <div className="page-heading team-heading"><div><p className="eyebrow">HYDERABAD FOUNDERS · LIVE TOGETHER</p><h1>Voice room</h1><p className="page-subtitle">Drop in, say hello and make space for a good conversation.</p></div><span className="team-count"><i className="presence__live" /> {joined ? 'You’re in the room' : 'Room is open'}</span></div>
    <Card className={`voice-card${joined ? ' voice-card--joined' : ''}`}><div className="voice-card__top"><span className="voice-card__badge"><i /> CHAPTER VOICE ROOM</span><span className="voice-card__private"><Headphones size={14} /> Members only</span></div><div className="voice-card__center"><div className="voice-pulse"><div className="voice-pulse__ring voice-pulse__ring--one" /><div className="voice-pulse__ring voice-pulse__ring--two" /><span><Headphones size={28} /></span></div><h2>Hyderabad Founders</h2><p>Open conversation · started 6:24 PM</p><div className="voice-attendees">{members.slice(1, 5).map((member) => <div className="voice-attendee" key={member.name}><Avatar member={member} /><span>{member.name.split(' ')[0]}{member.name === 'Arjun Mehta' && <i className="speaking-mark" />}</span></div>)}</div><div className="voice-joined-count"><span className="voice-count-avatars"><Avatar member={members[1]} /><Avatar member={members[2]} /><Avatar member={members[3]} /></span><strong>8 members</strong><span>are here now</span></div></div><div className="voice-card__actions">{joined && <button className={`voice-control${muted ? ' voice-control--muted' : ''}`} onClick={() => setMuted((value) => !value)}>{muted ? <MicOff size={18} /> : <Mic size={18} />}<span>{muted ? 'Unmute' : 'Mute'}</span></button>}<Button className={joined ? 'voice-leave' : ''} onClick={() => { setJoined((value) => !value); setMuted(false); }}>{joined ? <><PhoneOff size={17} /> Leave room</> : <><Headphones size={17} /> Join voice room <ArrowUpRight size={16} /></>}</Button>{joined && <span className="voice-connected"><i /> Connected</span>}</div></Card>
    <div className="voice-footnote"><span><Mic size={16} /></span><p><strong>Good conversations start with listening.</strong><br />Please keep your mic muted when you’re not speaking and make room for everyone.</p></div>
    <p className="voice-prototype-note">Voice room controls are a preview. Live audio requires a connected audio service.</p>
  </>;
}
