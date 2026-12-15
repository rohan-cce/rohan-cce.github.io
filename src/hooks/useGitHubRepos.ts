import { useEffect, useState } from 'react';

export interface GitHubRepoItem {
  name: string;
  description: string;
  language: string | null;
  stars: number;
  url: string;
  updatedAt: string;
}

const FALLBACK_REPOS: GitHubRepoItem[] = [
  {
    name: 'productivity-hub',
    description: 'Daily learning & problem-solving progress log (1,388+ consecutive days).',
    language: 'Markdown',
    stars: 0,
    url: 'https://github.com/rohan-cce/productivity-hub',
    updatedAt: '2026-12-14',
  },
  {
    name: 'google-cloud-adk-sap-hackathon-project',
    description: 'Agentic AI prototype built with Google Cloud ADK for SAP workflows.',
    language: 'Python',
    stars: 0,
    url: 'https://github.com/rohan-cce/google-cloud-adk-sap-hackathon-project',
    updatedAt: '2026-10-01',
  },
  {
    name: 'sql-builder-demo',
    description: 'Demo showcasing org.tamilnadujug:sql-builder zero-dependency Java 17+ SQL client.',
    language: 'Java',
    stars: 0,
    url: 'https://github.com/rohan-cce/sql-builder-demo',
    updatedAt: '2026-09-16',
  },
  {
    name: 'Rohan-PSNA-OSL',
    description: 'Open Source Lab Java & OOP architecture session materials.',
    language: 'Java',
    stars: 0,
    url: 'https://github.com/rohan-cce/Rohan-PSNA-OSL',
    updatedAt: '2026-08-19',
  },
  {
    name: 'springboot-training-sece',
    description: 'Spring Boot backend engineering training modules for SECE.',
    language: 'Java',
    stars: 0,
    url: 'https://github.com/rohan-cce/springboot-training-sece',
    updatedAt: '2026-06-01',
  },
  {
    name: 'project-leap-2025',
    description: 'Java engineering project & experimentation repository.',
    language: 'Java',
    stars: 0,
    url: 'https://github.com/rohan-cce/project-leap-2025',
    updatedAt: '2025-11-01',
  },
];

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>(FALLBACK_REPOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        const res = await fetch(
          'https://api.github.com/users/rohan-cce/repos?sort=updated&per_page=10',
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as GitHubApiRepo[];
        if (!Array.isArray(data)) return;

        const filtered = data
          .filter((r) => !r.fork && !r.archived && r.name !== 'rohan-cce')
          .slice(0, 6)
          .map((r) => ({
            name: r.name,
            description: r.description || 'Engineering repository on GitHub.',
            language: r.language,
            stars: r.stargazers_count,
            url: r.html_url,
            updatedAt: r.updated_at.slice(0, 10),
          }));

        if (filtered.length > 0) {
          setRepos(filtered);
          setIsLive(true);
        }
      } catch {
        // Keep static fallback if rate-limited or offline
      }
    }

    fetchRepos();
    return () => controller.abort();
  }, []);

  return { repos, isLive };
}
