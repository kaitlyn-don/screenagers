// Mock data — nothing here is real. It just makes the demo feel alive.
const now = Date.now();
const minsAgo = (m: number) => now - m * 60 * 1000;

export type Member = {
  id: string;
  name: string;
  handle: string;
  hue: string; // buddy color
  startedAt: number | null; // null = not touching grass right now
  weekHours: number;
  streak: number;
};

export const members: Member[] = [
  { id: 'maya', name: 'Maya', handle: '@mayabee', hue: '#9BD46A', startedAt: minsAgo(312), weekHours: 31.5, streak: 12 },
  { id: 'jordan', name: 'Jordan', handle: '@jdawg', hue: '#6FBF8E', startedAt: minsAgo(227), weekHours: 24.2, streak: 5 },
  { id: 'alex', name: 'Alex', handle: '@alexxx', hue: '#B5D96B', startedAt: minsAgo(75), weekHours: 18.9, streak: 3 },
  { id: 'sam', name: 'Sam', handle: '@samwich', hue: '#7FC9A8', startedAt: minsAgo(23), weekHours: 15.1, streak: 8 },
  { id: 'priya', name: 'Priya', handle: '@priyaaa', hue: '#C4E07A', startedAt: minsAgo(4), weekHours: 12.4, streak: 2 },
  { id: 'chris', name: 'Chris', handle: '@chrispy', hue: '#8CC77A', startedAt: null, weekHours: 20.7, streak: 0 },
  { id: 'noor', name: 'Noor', handle: '@noorish', hue: '#A6D88F', startedAt: null, weekHours: 9.3, streak: 1 },
  { id: 'eli', name: 'Eli', handle: '@eli.out', hue: '#79B57C', startedAt: null, weekHours: 6.8, streak: 0 },
];

export const me = {
  id: 'me',
  name: 'You',
  handle: '@you',
  hue: '#DDF57E',
  weekHours: 21.3,
  streak: 6,
  bestStreak: 14,
  totalHours: 142,
  longest: 7 * 3600 + 42 * 60,
  week: [2.1, 3.4, 1.2, 4.8, 3.9, 5.1, 0.8], // Mon..Sun hours
};

export const recentlyInside = [
  { name: 'Chris', duration: 4 * 3600 + 31 * 60, emergency: true, ago: '12m ago' },
  { name: 'Noor', duration: 1 * 3600 + 5 * 60, emergency: false, ago: '40m ago' },
];

export const records = [
  { label: 'Today', name: 'Maya', value: '5h 12m' },
  { label: 'This week', name: 'Jordan', value: '9h 40m' },
  { label: 'All time', name: 'Maya', value: '14h 03m' },
];

export type Group = {
  id: string;
  name: string;
  emoji: string;
  code: string;
  memberIds: string[];
  goalHours: number;
  doneHours: number;
};

export const groups: Group[] = [
  { id: 'study', name: 'Study Squad', emoji: '📚', code: 'MOSS-42', memberIds: ['maya', 'jordan', 'alex', 'sam', 'priya', 'chris', 'noor', 'eli'], goalHours: 120, doneHours: 86 },
  { id: 'fam', name: 'Family', emoji: '🏡', code: 'FERN-07', memberIds: ['maya', 'sam', 'noor'], goalHours: 40, doneHours: 33 },
  { id: 'gym', name: 'Morning Run Club', emoji: '🏃', code: 'DEW-311', memberIds: ['jordan', 'alex', 'eli', 'chris'], goalHours: 60, doneHours: 21 },
];

export const feed = [
  { who: 'Maya', text: 'has been touching grass for 5h 🔥', ago: 'now' },
  { who: 'Chris', text: 'ran back inside after 4h 31m 🏃', ago: '12m' },
  { who: 'Sam', text: 'hit a 8-day grass stain streak 🌱', ago: '1h' },
  { who: 'Jordan', text: 'started a lawn party · 3 joined', ago: '2h' },
];

export const badges = [
  { emoji: '🌱', name: 'First sprout', got: true },
  { emoji: '🌿', name: '7-day stain', got: true },
  { emoji: '🌙', name: 'Night owl off', got: true },
  { emoji: '🧺', name: 'Lawn party', got: true },
  { emoji: '🌳', name: '24h legend', got: false },
  { emoji: '🍄', name: 'Weekend wild', got: false },
];

export const history = [
  { day: 'Today', time: '9:14 AM', duration: 2 * 3600 + 3 * 60, emergency: false },
  { day: 'Yesterday', time: '8:02 PM', duration: 3 * 3600 + 22 * 60, emergency: false },
  { day: 'Yesterday', time: '1:30 PM', duration: 1 * 3600 + 41 * 60, emergency: false },
  { day: 'Sat', time: '11:00 AM', duration: 7 * 3600 + 42 * 60, emergency: false },
  { day: 'Fri', time: '10:15 PM', duration: 48 * 60, emergency: true },
];

export const appCategories = [
  { id: 'social', name: 'Social', emoji: '💬', apps: ['Instagram', 'TikTok', 'Snapchat', 'X'] },
  { id: 'video', name: 'Video', emoji: '🎬', apps: ['YouTube', 'Netflix', 'Twitch'] },
  { id: 'games', name: 'Games', emoji: '🎮', apps: ['Roblox', 'Clash Royale', 'Candy Crush'] },
  { id: 'shopping', name: 'Shopping', emoji: '🛍️', apps: ['Amazon', 'Shein', 'Depop'] },
  { id: 'news', name: 'News', emoji: '📰', apps: ['Reddit', 'Apple News'] },
];
