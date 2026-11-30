// Static (language-independent) data for the CV page. All wording lives in lang/*.js.

export const EMAIL = 'bentanpro@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/bentanpro/';

// The timeline spans four calendar years, starting in January of the first one.
export const TIMELINE_START_YEAR = 2023;
export const TIMELINE_YEARS = [2023, 2024, 2025, 2026];
export const TIMELINE_MONTHS = TIMELINE_YEARS.length * 12;

export const SECTIONS = ['profile', 'focus', 'missions', 'skills', 'education', 'contact'];

export const groups = [
  { id: 'cyber', color: '#6cb6ff' },
  { id: 'cloud', color: '#5fd4c0' },
  { id: 'trans', color: '#f0b46a' }
];

export const tags = [
  { id: 'cyber', group: 'cyber' },
  { id: 'risk', group: 'cyber' },
  { id: 'aware', group: 'cyber' },
  { id: 'cloud', group: 'cloud' },
  { id: 'bid', group: 'cloud' },
  { id: 'gov', group: 'trans' },
  { id: 'change', group: 'trans' },
  { id: 'ai', group: 'trans' }
];

// Segments are [start, end] months; `end: null` means "still running".
export const missions = [
  {
    id: 'utility',
    group: 'trans',
    segments: [{ start: '2025-05', end: '2026-02' }, { start: '2026-06', end: null }],
    tags: ['change', 'ai', 'cloud'],
    hasNote: true
  },
  {
    id: 'defence',
    group: 'cloud',
    segments: [{ start: '2025-02', end: '2025-05' }, { start: '2026-02', end: '2026-05' }],
    tags: ['bid', 'cloud', 'change']
  },
  {
    id: 'agency',
    group: 'cyber',
    segments: [{ start: '2025-01', end: '2025-02' }],
    tags: ['aware', 'cyber']
  },
  {
    id: 'gcs',
    group: 'cyber',
    segments: [{ start: '2024-11', end: '2024-12' }],
    tags: ['aware', 'cyber']
  },
  {
    id: 'partnership',
    group: 'trans',
    segments: [{ start: '2024-06', end: '2024-10' }],
    tags: ['gov']
  },
  {
    id: 'concessions',
    group: 'cyber',
    segments: [{ start: '2024-01', end: '2024-05' }],
    tags: ['aware', 'cyber', 'gov']
  },
  {
    id: 'publicfin',
    group: 'trans',
    segments: [{ start: '2023-06', end: '2023-07' }],
    tags: ['gov', 'change', 'cloud']
  },
  {
    id: 'luxury',
    group: 'cyber',
    segments: [{ start: '2023-04', end: '2023-06' }],
    tags: ['risk', 'cyber', 'aware']
  },
  {
    id: 'bank',
    group: 'cloud',
    segments: [{ start: '2023-01', end: '2023-04' }],
    tags: ['cloud', 'gov']
  }
];

const groupColors = groups.reduce((map, group) => {
  map[group.id] = group.color;
  return map;
}, {});

const tagGroups = tags.reduce((map, tag) => {
  map[tag.id] = tag.group;
  return map;
}, {});

const DEFAULT_COLOR = groups[0].color;

export const groupColor = groupId => groupColors[groupId] || DEFAULT_COLOR;
export const tagColor = tagId => groupColor(tagGroups[tagId]);
export const tagCount = tagId => missions.filter(mission => mission.tags.includes(tagId)).length;
export const missionMatches = (mission, filter) => filter === 'all' || mission.tags.includes(filter);
