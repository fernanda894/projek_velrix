import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, AlertCircle, RefreshCw } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { fetchGitHubProfileData } from '../services/github';

/**
 * Reusable Public GitHub Profile & Recent Public Events Heatmap Component.
 * Hanya dirender jika `username` dikonfigurasi. Tidak menggunakan token privat
 * dan selalu memberi label jelas atas keterbatasan jendela data public events API.
 */
export default function GitHubStats({ username }) {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: null,
  });
  const [retryCount, setRetryCount] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!username) return undefined;

    const controller = new AbortController();
    setState({ loading: true, error: null, data: null });

    fetchGitHubProfileData(username, controller.signal)
      .then((data) => {
        setState({ loading: false, error: null, data });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({
          loading: false,
          error: err.message || 'Unable to load GitHub statistics.',
          data: null,
        });
      });

    return () => controller.abort();
  }, [username, retryCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const dailyMap = state.data?.activity?.dailyMap;
    if (!canvas || !dailyMap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const weeks = 12;
    const daysPerWeek = 7;
    const cellSize = 12;
    const gap = 4;
    const dpr = window.devicePixelRatio || 1;
    const width = weeks * (cellSize + gap) - gap;
    const height = daysPerWeek * (cellSize + gap) - gap;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const today = new Date();
    const totalDays = weeks * daysPerWeek;

    for (let i = 0; i < totalDays; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - (totalDays - 1 - i));
      const key = date.toISOString().slice(0, 10);
      const count = dailyMap[key] || 0;

      const col = Math.floor(i / daysPerWeek);
      const row = i % daysPerWeek;
      const x = col * (cellSize + gap);
      const y = row * (cellSize + gap);

      let fill = 'rgba(242, 239, 233, 0.06)';
      if (count >= 5) fill = '#E0522D';
      else if (count >= 3) fill = 'rgba(224, 82, 45, 0.72)';
      else if (count >= 2) fill = 'rgba(214, 199, 178, 0.55)';
      else if (count >= 1) fill = 'rgba(214, 199, 178, 0.28)';

      ctx.fillStyle = fill;
      ctx.fillRect(x, y, cellSize, cellSize);
    }
  }, [state.data]);

  if (!username) return null;

  return (
    <div className="border-t border-b border-[#F2EFE9]/10 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <SiGithub className="w-4 h-4 text-[#F2EFE9]" />
          <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#635F57]">
            GitHub Public Overview
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C7B2]">
          @{username}
        </span>
      </div>

      {/* Loading Skeleton */}
      {state.loading && (
        <div className="space-y-5 animate-pulse" aria-busy="true">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-[#F2EFE9]/10" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-32 bg-[#F2EFE9]/10" />
              <div className="h-3 w-44 bg-[#F2EFE9]/5" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-12 bg-[#F2EFE9]/5" />
            ))}
          </div>
        </div>
      )}

      {/* Error / Rate Limit State */}
      {!state.loading && state.error && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-sm text-[#9B968D]">
            <AlertCircle className="w-4 h-4 text-[#D6C7B2] shrink-0 mt-0.5" />
            <p>{state.error}</p>
          </div>
          <button
            type="button"
            onClick={() => setRetryCount((c) => c + 1)}
            className="inline-flex items-center gap-2 pb-1 border-b border-[#F2EFE9]/25 hover:border-[#E0522D] font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9] shrink-0"
          >
            <RefreshCw className="w-3 h-3" />
            Retry
          </button>
        </div>
      )}

      {/* Loaded GitHub Data */}
      {!state.loading && state.data && (
        <div className="space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={state.data.profile.avatarUrl}
                alt={`${state.data.profile.name} GitHub avatar`}
                loading="lazy"
                className="w-11 h-11 object-cover bg-[#1A1917] grayscale hover:grayscale-0 transition-all"
              />
              <div>
                <p className="font-display text-base font-medium text-[#F2EFE9]">
                  {state.data.profile.name}
                </p>
                <p className="font-mono text-[11px] text-[#635F57]">
                  github.com/{state.data.profile.login}
                </p>
              </div>
            </div>

            <a
              href={state.data.profile.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D8D3C8] hover:text-[#F2EFE9]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Hairline Metrics Strip */}
          <dl className="grid grid-cols-3 gap-6 py-5 border-y border-[#F2EFE9]/10">
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9] tabular-nums m-0">
                {state.data.profile.publicRepos}
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#635F57] mt-1">
                Public Repos
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9] tabular-nums m-0">
                {state.data.profile.followers}
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#635F57] mt-1">
                Followers
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9] tabular-nums m-0">
                {state.data.profile.following}
              </dd>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#635F57] mt-1">
                Following
              </dt>
            </div>
          </dl>

          {/* Canvas 2D Recent Public Events Activity Heatmap */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9B968D]">
                Recent Public Events — Last 12 Weeks
              </span>
              <span className="font-mono text-[10px] text-[#635F57]">
                {state.data.activity.totalPublicEvents} public events returned
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <canvas
                ref={canvasRef}
                aria-label="Recent public GitHub events activity heatmap over the last 12 weeks"
                className="block"
              />
            </div>

            <p className="mt-3 font-mono text-[10px] leading-relaxed text-[#635F57]">
              Source: GitHub unauthenticated REST API (`/events/public`, capped at recent public events only — not a full private/annual contribution graph).
              {state.data.fromCache ? ' Cached locally.' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
