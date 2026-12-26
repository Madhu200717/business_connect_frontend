import { OverviewPage } from '../features/dashboard/OverviewPage.jsx';
import { PlaceholderPage } from '../features/shared/PlaceholderPage.jsx';
import { navigation } from './navigation.js';
import { TeamChatPage, TeamDirectoryPage, VoiceRoomPage } from '../features/team/TeamPages.jsx';

const pages = { overview: OverviewPage, directory: TeamDirectoryPage, community: TeamChatPage, 'audio-room': VoiceRoomPage };

export function PageView({ page, onNavigate }) {
  const Page = pages[page] ?? PlaceholderPage;
  const current = navigation.find((item) => item.id === page) ?? navigation[0];
  return <Page page={current} onNavigate={onNavigate} />;
}
