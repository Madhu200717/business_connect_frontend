import { ArrowRight, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import './feature.css';

const descriptions = {
  chapters: 'Explore local circles built around complementary businesses and shared growth.',
  directory: 'Find trusted members by business, industry, location and what they need next.',
  gatherings: 'Make time for weekly conversations, monthly CLUB and cross-chapter events.',
  'audio-room': 'A thoughtful, moderated space for your chapter to meet and share.',
  connections: 'Build one-to-one relationships with relevant members across the network.',
  referrals: 'Follow introductions from first permission through to a meaningful outcome.',
  community: 'Share experience, ideas and opportunities with your chapter.',
  profile: 'Tell the community what you do, who you help and what you are looking for.',
  membership: 'Explore membership options and what comes with each plan.',
  operations: 'Support healthy chapters with clear moderation and useful community signals.',
  'screen-map': 'A guide to the core areas of the Business Network CLUB workspace.',
};

export function PlaceholderPage({ page }) {
  return <>
    <div className="page-heading"><p className="eyebrow">BUSINESS NETWORK CLUB</p><h1>{page.label}</h1><p className="page-subtitle">{descriptions[page.id]}</p></div>
    <Card className="coming-card"><span className="coming-card__icon"><Sparkles size={21} /></span><span className="eyebrow">READY FOR THE NEXT STEP</span><h2>This space is taking shape.</h2><p>The folder structure is in place for the {page.label.toLowerCase()} experience. Each screen can now grow into its own focused React feature.</p><div className="coming-card__tags"><span>React feature</span><span>Responsive layout</span><span>Shared UI</span></div><div className="coming-card__line"><span /><span /><span /></div><small>Business Network CLUB <ArrowRight size={13} /> {page.label}</small></Card>
  </>;
}
