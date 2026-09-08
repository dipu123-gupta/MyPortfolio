import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiStar, FiUsers, FiFolder, FiGitCommit } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

interface GithubApiData {
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  name: string;
  bio: string;
}

export const GitHub: React.FC = () => {
  const { username, pinnedProjects, followers, following, reposCount, starsCount, avatar } = portfolioData.githubStats;
  const [userData, setUserData] = useState<GithubApiData | null>(null);

  useEffect(() => {
    // Attempt live fetch with fallback
    fetch(`https://api.github.com/users/${username}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch from GitHub API');
        return res.json();
      })
      .then((data) => {
        setUserData({
          avatar_url: data.avatar_url,
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
          name: data.name || username,
          bio: data.bio || 'Software Engineer'
        });
      })
      .catch(() => {
        // Graceful fallback to portfolio static data config
        setUserData({
          avatar_url: avatar,
          public_repos: reposCount,
          followers: followers,
          following: following,
          name: 'Dipu Kumar Gupta',
          bio: 'B.Tech Computer Science Engineering'
        });
      });
  }, [username, avatar, followers, following, reposCount]);

  // Generate visual mock contribution squares grid (53 weeks * 7 days)
  // We represent it with an array of random activity weights (0 to 4)
  const contributionGrid = Array.from({ length: 154 }, (_, i) => {
    // Seeded random activity values (making it look like a real active grid)
    const weights = [0, 1, 0, 2, 1, 3, 2, 4, 3, 2, 1, 0, 1, 2, 3, 4, 1, 0, 1, 2];
    return weights[Math.abs(Math.sin(i)) * weights.length | 0];
  });

  const getContributionColor = (val: number) => {
    switch (val) {
      case 1: return 'bg-emerald-950/70 border border-emerald-900/10';
      case 2: return 'bg-emerald-800 border border-emerald-700/20';
      case 3: return 'bg-emerald-500 shadow-[0_0_4px_#10b981]';
      case 4: return 'bg-emerald-400 shadow-[0_0_8px_#34d399]';
      default: return 'bg-slate-900 border border-white/[0.03]';
    }
  };

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-black/40">
      
      {/* Background spotlights */}
      <div className="absolute top-[40%] right-[-100px] w-72 h-72 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-accent mb-2">
            Code Base
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            GitHub Statistics
          </h3>
          <div className="section-divider w-40" />
        </div>

        {/* Profile Card & Stats Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* User profile capsule */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 border border-white/10 flex items-center gap-5 text-left relative overflow-hidden bg-slate-950">
            <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 shrink-0">
              <img 
                src={userData?.avatar_url || avatar} 
                alt="GitHub Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-sans font-bold text-lg text-white">
                {userData?.name || username}
              </h4>
              <p className="text-xs font-mono text-accent mb-2">@{username}</p>
              <a 
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-bold text-white uppercase tracking-wider px-3 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 transition-colors inline-flex items-center gap-1.5"
              >
                <FiGithub size={11} /> Open Profile
              </a>
            </div>
          </div>

          {/* Stats counts cards */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            {/* Repos count */}
            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl text-left flex gap-4 items-center">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary-light shrink-0">
                <FiFolder size={18} />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white font-mono leading-none mb-1">
                  {userData?.public_repos || reposCount}
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Public Repos</span>
              </div>
            </div>

            {/* Followers count */}
            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl text-left flex gap-4 items-center">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent-light shrink-0">
                <FiUsers size={18} />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white font-mono leading-none mb-1">
                  {userData?.followers || followers}
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Followers</span>
              </div>
            </div>

            {/* Following count */}
            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl text-left flex gap-4 items-center">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary-light shrink-0">
                <FiUsers size={18} />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white font-mono leading-none mb-1">
                  {userData?.following || following}
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Following</span>
              </div>
            </div>

            {/* Stars count */}
            <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl text-left flex gap-4 items-center">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent-light shrink-0">
                <FiStar size={18} />
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white font-mono leading-none mb-1">
                  {starsCount}
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Total Stars</span>
              </div>
            </div>

          </div>

        </div>

        {/* Contribution Calendar Graph Layout */}
        <div className="glass-card rounded-2xl p-6 border border-white/10 text-left bg-slate-950 mb-12 relative overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <FiGitCommit className="text-accent" /> Developer Contributions Grid
            </h4>
            <span className="text-xs font-mono text-slate-500">More than 250 commits in the past year</span>
          </div>

          <div className="w-full overflow-x-auto no-scrollbar">
            {/* Grid display */}
            <div 
              className="grid grid-flow-col gap-1 w-max mx-auto pb-2"
              style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))' }}
            >
              {contributionGrid.map((val, idx) => (
                <div 
                  key={idx} 
                  className={`w-3 h-3 rounded-[2px] transition-all hover:scale-110 shrink-0 ${getContributionColor(val)}`}
                  title={`Activity weight: ${val}`}
                />
              ))}
            </div>
          </div>

          {/* Legends */}
          <div className="flex gap-2 justify-end items-center mt-4 text-[10px] font-semibold text-slate-500">
            <span>Less</span>
            <div className="w-3 h-3 rounded-[2px] bg-slate-900 border border-white/[0.03]" />
            <div className="w-3 h-3 rounded-[2px] bg-emerald-950/70" />
            <div className="w-3 h-3 rounded-[2px] bg-emerald-800" />
            <div className="w-3 h-3 rounded-[2px] bg-emerald-500" />
            <div className="w-3 h-3 rounded-[2px] bg-emerald-400" />
            <span>More</span>
          </div>
        </div>

        {/* Pinned Repositories Grid */}
        <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest text-left mb-6">
          Pinned Repositories
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pinnedProjects.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={`https://github.com/${username}/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-slate-800 transition-all text-left flex flex-col relative group"
            >
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-mono text-base font-bold text-white group-hover:text-accent transition-colors">
                  {repo.name}
                </h5>
                <FiGithub size={16} className="text-slate-500 group-hover:text-white" />
              </div>
              <p className="text-xs text-slate-400 font-sans leading-relaxed mb-6">
                {repo.desc}
              </p>
              
              <div className="flex items-center gap-6 mt-auto">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent" /> {repo.language}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                  <FiStar size={12} className="text-amber-500" /> {repo.stars} stars
                </span>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

