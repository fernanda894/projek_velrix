const CACHE_TTL_MS = 15 * 60 * 1000;

function readCache(username) {
  try {
    const raw = window.localStorage.getItem(`veltrix_gh_cache_${username.toLowerCase()}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.timestamp || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(username, data) {
  try {
    window.localStorage.setItem(
      `veltrix_gh_cache_${username.toLowerCase()}`,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Ignore storage quota issues
  }
}

export async function fetchGitHubProfileData(username, signal) {
  const cleanUser = String(username || '').trim();
  if (!cleanUser) {
    throw new Error('GitHub username is not configured.');
  }

  const cached = readCache(cleanUser);
  if (cached) {
    return { ...cached, fromCache: true };
  }

  const headers = { Accept: 'application/vnd.github+json' };
  const [profileRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`, {
      headers,
      signal,
    }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUser)}/events/public?per_page=100`,
      { headers, signal }
    ),
  ]);

  if (profileRes.status === 403 || profileRes.status === 429) {
    throw new Error('GitHub public API rate limit reached. Please try again in a few minutes.');
  }
  if (!profileRes.ok) {
    throw new Error(`Unable to load GitHub profile (@${cleanUser}).`);
  }

  const profileJson = await profileRes.json();
  const eventsJson = eventsRes.ok ? await eventsRes.json() : [];

  const dailyMap = {};
  if (Array.isArray(eventsJson)) {
    for (const ev of eventsJson) {
      if (!ev?.created_at) continue;
      const dayKey = String(ev.created_at).slice(0, 10);
      dailyMap[dayKey] = (dailyMap[dayKey] || 0) + 1;
    }
  }

  const payload = {
    profile: {
      login: profileJson.login,
      name: profileJson.name || profileJson.login,
      avatarUrl: profileJson.avatar_url,
      htmlUrl: profileJson.html_url,
      publicRepos: profileJson.public_repos ?? 0,
      followers: profileJson.followers ?? 0,
      following: profileJson.following ?? 0,
    },
    activity: {
      dailyMap,
      totalPublicEvents: Array.isArray(eventsJson) ? eventsJson.length : 0,
    },
    fromCache: false,
  };

  writeCache(cleanUser, payload);
  return payload;
}
