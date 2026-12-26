import { useState } from 'react';
import { AudioLines, BadgeIndianRupee, Building2, CalendarDays, Handshake, LayoutDashboard, Map, Menu, MessagesSquare, MoreHorizontal, Network, Settings2, Share2, UsersRound, X, MessageCircle } from 'lucide-react';
import { navigation } from './navigation.js';
import { PageView } from './PageView.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Icon } from '../components/ui/Icon.jsx';
import '../components/layout/shell.css';

const iconMap = { LayoutDashboard, Network, UsersRound, CalendarDays, AudioLines, Handshake, Share2, MessagesSquare, Building2, BadgeIndianRupee, Settings2, Map };
const primaryTabs = ['directory', 'community', 'audio-room'];
const collaborationTabs = [
  { id: 'directory', label: 'Everyone', icon: UsersRound, hint: 'Team members' },
  { id: 'community', label: 'Chat', icon: MessageCircle, hint: 'Team conversations' },
  { id: 'audio-room', label: 'Voice room', icon: AudioLines, hint: 'Talk together' },
];

export default function App() {
  const [activePage, setActivePage] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const active = navigation.find((item) => item.id === activePage) ?? navigation[0];

  function navigate(id) {
    setActivePage(id);
    setMobileOpen(false);
    setMoreOpen(false);
  }

  return (
    <div className={`app-shell${wireframe ? ' app-shell--wireframe' : ''}`}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar${mobileOpen ? ' sidebar--open' : ''}`}>
        <a className="brand" href="#overview" onClick={(event) => { event.preventDefault(); navigate('overview'); }}>
          <span className="brand__mark">B</span>
          <span className="brand__name">Business Network<strong>CLUB</strong></span>
          <button className="sidebar__close" aria-label="Close navigation" onClick={(event) => { event.preventDefault(); setMobileOpen(false); }}><X size={19} /></button>
        </a>
        <p className="sidebar__label">WORKSPACE</p>
        <nav className="sidebar__nav" aria-label="Platform screens">
          {navigation.map((item) => (
            <button key={item.id} className={`nav-item${activePage === item.id ? ' nav-item--active' : ''}`} aria-current={activePage === item.id ? 'page' : undefined} onClick={() => navigate(item.id)}>
              <Icon name={item.icon} icons={iconMap} size={18} /><span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar__footer"><span className="status-dot" /> Pilot workspace <span className="sidebar__version">v0.1</span></div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="topbar__left">
            <Button className="menu-button" variant="ghost" aria-label="Open navigation" onClick={() => setMoreOpen(true)}><Menu size={20} /></Button>
            <span className="mobile-brand"><span className="mobile-brand__mark">B</span><strong>CLUB</strong></span>
            <span className="topbar__crumb">Workspace <span>/</span> {active.label}</span>
          </div>
          <div className="topbar__actions">
            <Button variant="secondary" className="wire-toggle" aria-pressed={wireframe} onClick={() => setWireframe((value) => !value)}>{wireframe ? 'Preview UI' : 'Wireframe'}</Button>
            <button className="user-chip" onClick={() => navigate('profile')}><span className="avatar avatar--small">AD</span><span className="user-chip__name">Aditi Desai</span></button>
          </div>
        </header>
        <nav className="collab-nav" aria-label="Team navigation">
          {collaborationTabs.map(({ id, label, icon: TabIcon, hint }) => <button key={id} className={`collab-nav__item${activePage === id ? ' collab-nav__item--active' : ''}`} aria-current={activePage === id ? 'page' : undefined} onClick={() => navigate(id)}><span className="collab-nav__icon"><TabIcon size={18} /></span><span className="collab-nav__copy"><strong>{label}</strong><small>{hint}</small></span></button>)}
        </nav>
        <main className="main-content"><PageView page={activePage} onNavigate={navigate} /></main>
      </div>
      <nav className="bottom-nav" aria-label="Main navigation">
        {primaryTabs.map((id) => {
          const item = navigation.find((entry) => entry.id === id);
          return <button key={id} className={`bottom-nav__item${activePage === id ? ' bottom-nav__item--active' : ''}`} aria-current={activePage === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon name={item.icon} icons={iconMap} size={19} /><span>{item.label}</span></button>;
        })}
        <button className={`bottom-nav__item${moreOpen || (!primaryTabs.includes(activePage)) ? ' bottom-nav__item--active' : ''}`} onClick={() => setMoreOpen(true)}><MoreHorizontal size={20} /><span>More</span></button>
      </nav>
      {moreOpen && <div className="more-layer"><button className="more-layer__scrim" aria-label="Close menu" onClick={() => setMoreOpen(false)} /><section className="more-sheet" aria-label="More sections"><div className="more-sheet__handle" /><div className="more-sheet__heading"><div><p className="eyebrow">BUSINESS NETWORK CLUB</p><h2>Explore your workspace</h2></div><button className="more-sheet__close" aria-label="Close menu" onClick={() => setMoreOpen(false)}><X size={19} /></button></div><div className="more-sheet__grid">{navigation.filter((item) => !primaryTabs.includes(item.id)).map((item) => <button key={item.id} className={`more-item${activePage === item.id ? ' more-item--active' : ''}`} onClick={() => navigate(item.id)}><span className="more-item__icon"><Icon name={item.icon} icons={iconMap} size={19} /></span><span>{item.label}</span><span className="more-item__arrow">›</span></button>)}</div><div className="more-sheet__profile"><span className="avatar">AD</span><span><strong>Aditi Desai</strong><small>Fieldline Solutions · L2</small></span><button onClick={() => navigate('profile')}>My business</button></div></section></div>}
    </div>
  );
}
