# Business Network CLUB

Mobile-first React frontend scaffold based on the supplied Business Network CLUB prototype. The supplied file describes a web prototype; this scaffold adapts its information architecture into a touch-first mobile app shell with a persistent bottom tab bar and a More sheet for secondary sections.

## Getting started

```sh
npm install
npm run dev
```

## Project structure

```text
src/
  app/                  App shell, page routing state, and navigation map
  components/
    layout/              App bar, desktop sidebar, mobile bottom tabs and More sheet
    ui/                  Shared Button, Card, and Icon components
  data/                  Sample data and static option lists
  features/              One focused folder per product area
    dashboard/           Overview experience
    chapters/            Chapter discovery and membership
    directory/           Member search and profiles
    events/              Gatherings and RSVP flows
    audio-room/          Audio room and moderator controls
    connections/         Introductions and meetings
    referrals/           Permission based referral tracking
    community/           Community exchange and discussions
    profile/             Business profile and verification
    membership/          Plans and membership options
    admin/               Chapter operations and moderation
    screen-map/          Prototype requirement index
    shared/              Shared feature-level components and styles
  hooks/                 Reusable React hooks
  lib/                   Helpers and service adapters
  styles/                Design tokens and global styles
```

The mobile bottom bar gives quick access to Overview, Chapters, Directory, and Gatherings. The More sheet opens all other prototype areas. Navigation currently opens the overview and a clear placeholder for each remaining screen. Implement each feature in its matching folder, then register it in `src/app/PageView.jsx`. Product copy and sample values should live in `src/data/` as screens are developed. This is a responsive web preview of the mobile app UX; a native iOS/Android build can use this feature architecture if the product needs device packaging.

The supplied prototype includes illustrative data and simulated workflows. Authentication, live audio, payments, identity verification, cross-user messaging, and synchronized data need backend services before they can be production features.
