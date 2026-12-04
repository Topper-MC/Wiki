import React from 'react';

export const PROJECT_LOGOS = {
  topper: 'https://topper-mc.github.io/Assets/topper/logo.svg',
  timedtopper: 'https://topper-mc.github.io/Assets/timedtopper/logo.svg',
  grouptopper: 'https://topper-mc.github.io/Assets/grouptopper/logo.svg',
  cachy: 'https://topper-mc.github.io/Assets/topper/logo.svg',
} as const;

export type ProjectKey = keyof typeof PROJECT_LOGOS;

/** a button of a project landing page, `primary` is the main action */
export interface ProjectAction {
  text: string;
  href: string;
  primary?: boolean;
}

/** a card of the features grid of a project landing page */
export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectInfo {
  id: ProjectKey;
  title: string;
  /** one line for the navbar menu */
  description: string;
  /** the subtitle of the project landing page */
  tagline: string;
  url: string;
  logo: string;
  actions: ProjectAction[];
  features: ProjectFeature[];
}

export const PROJECTS: ProjectInfo[] = [
  {
    id: 'topper',
    title: 'Topper',
    description:
      'The core, high-performance leaderboard plugin for Minecraft servers. Track, sort, and display any player statistics.',
    tagline: 'Another leaderboard plugin for Minecraft servers',
    url: '/topper/',
    logo: PROJECT_LOGOS.topper,
    actions: [
      { text: 'Explore Documentation ⚡', href: '/topper/quickstart/', primary: true },
      { text: 'Download Modrinth', href: 'https://modrinth.com/plugin/topper-lb' },
    ],
    features: [
      {
        icon: '🪶',
        title: 'Lightweight',
        description: 'Minimal resource usage and blazing-fast performance.',
      },
      {
        icon: '🏆',
        title: 'Leaderboard',
        description: 'Complete leaderboard system for tracking and displaying player rankings.',
      },
      {
        icon: '🗄️',
        title: 'Multiple Providers',
        description: 'Support YAML, JSON, SQLITE & MYSQL storage backends.',
      },
      {
        icon: '🧩',
        title: 'Placeholders',
        description: 'Flexible placeholder support for integration with other plugins.',
      },
      {
        icon: '🤝',
        title: 'Friendly for All Servers',
        description: 'Works seamlessly from small servers to large-scale deployments.',
      },
      {
        icon: '🪝',
        title: 'Multiple Hooks',
        description: 'Integration with PlaceholderAPI, MiniPlaceholders, LuckPerms, and more.',
      },
    ],
  },
  {
    id: 'timedtopper',
    title: 'TimedTopper',
    description:
      'Timed leaderboard addon for Topper. Reset stats periodically and distribute rewards automatically to top players.',
    tagline: 'An addon for Timely Leaderboard',
    url: '/timedtopper/',
    logo: PROJECT_LOGOS.timedtopper,
    actions: [
      { text: 'Explore Documentation ⚡', href: '/timedtopper/config/', primary: true },
      { text: 'Download SpigotMC', href: 'https://www.spigotmc.org/resources/timedtopper.116995/' },
      { text: 'Download Modrinth', href: 'https://modrinth.com/plugin/timedtopper' },
    ],
    features: [
      {
        icon: '🚀',
        title: 'Run on Topper',
        description: 'Built as an addon of Topper - the better leaderboard plugin.',
      },
      {
        icon: '⏱️',
        title: 'Configurable Reset Time',
        description: 'Configure the leaderboard to reset after your desired time interval.',
      },
      {
        icon: '⚡',
        title: 'Lightweight & High Performance',
        description: 'Heavy optimization for minimal server impact and blazing-fast performance.',
      },
      {
        icon: '🧩',
        title: 'Placeholders',
        description: 'Get top values and remaining time with flexible placeholder support.',
      },
      {
        icon: '💾',
        title: 'Multiple Storage Backends',
        description: 'Support YAML, JSON, SQLITE & MYSQL storage options.',
      },
      {
        icon: '🎁',
        title: 'Rewards System',
        description: 'Automated reward distribution to top players for each time period.',
      },
      {
        icon: '💻',
        title: 'Developer API',
        description: 'Full API access for developers to extend functionality.',
      },
    ],
  },
  {
    id: 'grouptopper',
    title: 'GroupTopper',
    description:
      'Group leaderboard addon for Topper. Calculate ranking metrics based on Towny, Factions, Parties, or LuckPerms groups.',
    tagline: 'An addon for Group Leaderboard',
    url: '/grouptopper/',
    logo: PROJECT_LOGOS.grouptopper,
    actions: [
      { text: 'Explore Documentation ⚡', href: '/grouptopper/installation/', primary: true },
      { text: 'Download Modrinth', href: 'https://modrinth.com/plugin/grouptopper' },
    ],
    features: [
      {
        icon: '🚀',
        title: 'Run on Topper',
        description: 'Seamlessly integrates with the core Topper leaderboard plugin.',
      },
      {
        icon: '👥',
        title: 'Group Metrics',
        description: 'Support Towny, Factions, Parties, or custom grouping calculations.',
      },
      {
        icon: '⚡',
        title: 'Optimized & Fast',
        description: 'Low overhead background score calculation and caching.',
      },
      {
        icon: '🧩',
        title: 'Placeholder Support',
        description: 'Display group leaderboard values and placements anywhere.',
      },
      {
        icon: '💾',
        title: 'Storage Options',
        description: 'Multiple storage options for saving group metrics.',
      },
      {
        icon: '🔧',
        title: 'Easy Setup',
        description: 'Simple configuration to map groups and top holders.',
      },
    ],
  },
  {
    id: 'cachy',
    title: 'Cachy',
    description:
      'High-performance player data caching mod/plugin. Efficiently store online player metrics with zero lag.',
    tagline: 'A Minecraft plugin for caching player data',
    url: '/cachy/',
    logo: PROJECT_LOGOS.cachy,
    actions: [
      { text: 'Explore Documentation ⚡', href: '/cachy/config/', primary: true },
      { text: 'GitHub Repository', href: 'https://github.com/Topper-MC/Cachy' },
    ],
    features: [
      {
        icon: '⚡',
        title: 'Fast Data Caching',
        description: 'Keep frequent queries and player statistics cached in memory.',
      },
      {
        icon: '📦',
        title: 'Storage Sync',
        description: 'Synchronize cached data to backend databases periodically.',
      },
      {
        icon: '🛡️',
        title: 'Crash Protection',
        description: 'Safeguard against data loss with safe cache persistence.',
      },
      {
        icon: '🧩',
        title: 'Placeholder Support',
        description: 'Expose cached player data via PlaceholderAPI placeholders.',
      },
      {
        icon: '⚙️',
        title: 'Flexible Configuration',
        description: 'Control cache durations, update intervals, and thresholds.',
      },
      {
        icon: '🚀',
        title: 'Zero Impact',
        description: 'Designed specifically to eliminate I/O lag on busy servers.',
      },
    ],
  },
];

export function getProject(id: ProjectKey): ProjectInfo {
  return PROJECTS.find((project) => project.id === id)!;
}

export function resolveProjectLogo(name?: string): string | undefined {
  if (!name) return undefined;
  const key = name.toLowerCase() as ProjectKey;
  return PROJECT_LOGOS[key];
}

export function getProjectFromPathname(pathname: string): ProjectInfo {
  const normalized = (pathname || '').toLowerCase();
  const segments = normalized.split('/').filter(Boolean);

  for (const segment of segments) {
    const project = PROJECTS.find((p) => p.id === segment);
    if (project) return project;
  }

  return PROJECTS[0]!;
}

export function resolveProjectIcon(
  icon?: string,
  className = 'size-full'
): React.JSX.Element | undefined {
  const logo = resolveProjectLogo(icon);
  if (!logo) return undefined;
  return (
    <img
      src={logo}
      alt={`${icon ?? 'Project'} Logo`}
      className={className}
    />
  );
}
