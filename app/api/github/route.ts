import { NextResponse } from 'next/server';

const USERNAME = 'mithun2003';
const GH_TOKEN  = process.env.GITHUB_TOKEN;
const GH_HEADERS: Record<string, string> = {
  'User-Agent': 'mithun-portfolio',
  Accept: 'application/vnd.github+json',
  ...(GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {}),
};

interface GitHubEvent {
  type: string;
  repo: { name: string };
  created_at: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isGitHubEvent(value: unknown): value is GitHubEvent {
  if (!isRecord(value) || !isRecord(value.repo)) return false;

  return (
    typeof value.type === 'string' &&
    typeof value.repo.name === 'string' &&
    typeof value.created_at === 'string'
  );
}

function isContributionDay(value: unknown): value is ContributionDay {
  return (
    isRecord(value) &&
    typeof value.date === 'string' &&
    typeof value.count === 'number' &&
    typeof value.level === 'number'
  );
}

function timeAgo(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60)    return 'just now';
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function labelEvent(type: string): string {
  switch (type) {
    case 'PushEvent':        return 'pushed to';
    case 'CreateEvent':      return 'created';
    case 'PullRequestEvent': return 'opened PR on';
    case 'ForkEvent':        return 'forked';
    case 'WatchEvent':       return 'starred';
    case 'IssuesEvent':      return 'opened issue on';
    default:                 return 'activity on';
  }
}

export async function GET() {
  try {
    const [profileRes, eventsRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`,
        { headers: GH_HEADERS, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${USERNAME}/events?per_page=30`,
        { headers: GH_HEADERS, next: { revalidate: 3600 } }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
        { next: { revalidate: 3600 } }),
    ]);

    const profileData: unknown = await profileRes.json();
    const eventsData: unknown = await eventsRes.json();
    const contributionsData: unknown = await contribRes.json();
    const profile = isRecord(profileData) ? profileData : {};
    const contributionsPayload = isRecord(contributionsData) ? contributionsData : {};
    const contributionTotals = isRecord(contributionsPayload.total)
      ? contributionsPayload.total
      : {};

    const seen = new Set<string>();
    const filtered = (Array.isArray(eventsData) ? eventsData.filter(isGitHubEvent) : [])
      .filter((event) => {
        const key = `${event.type}-${event.repo.name}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 5)
      .map((event) => ({
        action: labelEvent(event.type),
        repo: event.repo.name.replace(`${USERNAME}/`, ''),
        time: timeAgo(event.created_at),
      }));

    const contributions = Array.isArray(contributionsPayload.contributions)
      ? contributionsPayload.contributions.filter(isContributionDay)
      : [];

    return NextResponse.json({
      login: typeof profile.login === 'string' ? profile.login : USERNAME,
      repos: typeof profile.public_repos === 'number' ? profile.public_repos : 0,
      followers: typeof profile.followers === 'number' ? profile.followers : 0,
      lastActive: filtered[0]?.time ?? 'recently',
      totalLastYear:
        typeof contributionTotals.lastYear === 'number' ? contributionTotals.lastYear : 0,
      contributions,
      events: filtered,
    });
  } catch (error) {
    console.error('GitHub API Error:', error);
    return NextResponse.json({ error: true }, { status: 500 });
  }
}
