import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Share2 } from 'lucide-react';
import { LINKEDIN_POSTS, PROFILE } from '../data/portfolio';

const INITIAL_VISIBLE = 3;

export function LinkedInPostsSection() {
  const [showAll, setShowAll] = useState(false);

  const visiblePosts = showAll ? LINKEDIN_POSTS : LINKEDIN_POSTS.slice(0, INITIAL_VISIBLE);

  return (
    <section id="linkedin-posts" className="border-t border-slate-200 py-16 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
              <Share2 className="h-3.5 w-3.5" />
              <span>Community &amp; Activity</span>
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Featured LinkedIn Posts
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Highlights from guest lectures, hackathons, open-source milestones, and engineering notes ({LINKEDIN_POSTS.length} posts).
            </p>
          </div>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-400 sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
          >
            <span>Follow on LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, idx) => (
            <article
              key={post.urn}
              className="glass-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 shadow-lg dark:border-slate-800/90"
            >
              <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-2.5 dark:border-slate-800">
                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Post #{String(idx + 1).padStart(2, '0')}
                </span>
                <a
                  href={post.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                >
                  <span>Open</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="overflow-hidden bg-white">
                <iframe
                  src={post.embedUrl}
                  width="100%"
                  loading="lazy"
                  frameBorder="0"
                  allowFullScreen
                  title={`LinkedIn post ${post.urn}`}
                  className="h-[440px] w-full sm:h-[520px]"
                />
              </div>
            </article>
          ))}
        </div>

        {LINKEDIN_POSTS.length > INITIAL_VISIBLE && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {showAll ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  <span>Show Fewer Posts</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  <span>Load All {LINKEDIN_POSTS.length} LinkedIn Posts</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

