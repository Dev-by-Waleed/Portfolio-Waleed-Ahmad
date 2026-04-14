const projects = [
  {
    title: "Supabase Auth Dashboard",
    description:
      "A full authentication flow built with React and Supabase — includes user registration, login, protected routes, and a profile dashboard that fetches live session data from Supabase. Demonstrates real-world BaaS integration with row-level security policies.",
    tech: ["React", "Supabase", "Tailwind CSS", "React Router"],
    category: "Full-Stack",
    featured: true,
    liveUrl: "https://react-supabase-auth.netlify.app/",
    githubUrl: "https://github.com/Dev-by-Waleed/react-supabase-auth-dashboard",
    highlight: "Supabase Auth + RLS",
  },
  {
    title: "React To-Do List",
    description:
      "A dynamic task management tool featuring full CRUD capabilities. Built with React hooks, it supports real-time task editing, deletion, and manual reordering, showcasing efficient state management and interactive UI patterns.",
    tech: ["React", "useState Hooks", "CSS3", "JavaScript"],
    category: "Frontend Development",
    featured: false,
    liveUrl: "https://symphonious-kelpie-0864a0.netlify.app/",
    githubUrl: "https://github.com/Dev-by-Waleed/Todo-React",
    highlight: "React State + CRUD",
},
  {
    title: "AI Summarizer App",
    description:
      "A clean, async-first tool that takes any paragraph and summarizes it to your preferred format using the Groq API. Handles API key input, dynamic UI updates, and clean fetch patterns — built to explore real-world API integration in vanilla JS.",
    tech: ["Vanilla JS", "Groq API", "Async/Await", "Fetch API"],
    category: "API Integration",
    featured: false,
    liveUrl: "https://tl-dr-igniter.netlify.app/",
    githubUrl: "https://github.com/Dev-by-Waleed/TL-DR-Igniter",
    highlight: "Groq AI + Async",
  },
  {
    title: "E-Commerce UI",
    description:
      "A fully responsive e-commerce frontend built as an internship deliverable at Developers Hub. Focused on mobile-first layouts, component organization with Bootstrap, and clean vanilla JS interactivity.",
    tech: ["Bootstrap", "Vanilla JS", "Responsive Design"],
    category: "UI Development",
    featured: false,
    liveUrl: "https://ecommerce-dev-by-waleed.netlify.app/",
    githubUrl: "https://github.com/Dev-by-Waleed/ecommerce-frontend-design",
    highlight: "Internship Project",
  },
  {
    title: "Tic-Tac-Toe Game",
    description:
      "A browser-based Tic-Tac-Toe game that sharpened my understanding of DOM manipulation, game state management, and turn-based logic cycles — all without a framework.",
    tech: ["Vanilla JS", "DOM Manipulation", "CSS"],
    category: "Logic / Games",
    featured: false,
    liveUrl: "https://dev-by-waleed.github.io/Tic-Tac-Toe-Game/",
    githubUrl: "https://github.com/dev-by-waleed/Tic-Tac-Toe-Game",
    highlight: "Game Logic",
  },
  
];

function ExternalIcon() {
  return (
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ProjectCard({ project, index }) {
  const isFeatured = project.featured;

  return (
    <div
      className={`card group relative overflow-hidden ${
        isFeatured ? "border-cyan-500/20" : ""
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Featured glow */}
      {isFeatured && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />
      )}

      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest border border-surface-3 px-2 py-0.5 rounded">
              {project.category}
            </span>
            {isFeatured && (
              <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 rounded">
                Featured
              </span>
            )}
          </div>
          <h3 className="font-sora font-bold text-xl text-white group-hover:text-cyan-400 transition-colors duration-200">
            {project.title}
          </h3>
        </div>

        {/* Highlight badge */}
        <span className="flex-shrink-0 font-mono text-[10px] text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-1 rounded text-right leading-tight">
          {project.highlight}
        </span>
      </div>

      {/* Description */}
      <p className="font-dm text-sm text-slate-400 leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Tech pills */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tech.map((t) => (
          <span key={t} className="skill-pill text-xs py-1 px-2.5">
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3">
        {project.liveUrl && project.liveUrl !== "ADD_URL_HERE" ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm py-2 px-4"
          >
            Live Demo
            <ExternalIcon />
          </a>
        ) : project.liveUrl === "ADD_URL_HERE" ? (
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 font-mono border border-dashed border-surface-3 px-3 py-2 rounded-lg">
            🔗 URL pending
          </span>
        ) : null}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline text-sm py-2 px-4"
        >
          <GitHubIcon />
          Code
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">// projects</p>
          <h1 className="section-heading mb-4">
            Things I've built
          </h1>
          <p className="font-dm text-slate-400 max-w-xl">
            A mix of real-world tools, internship work, and weekend experiments.
            Each one taught me something new about building for the web.
          </p>
        </div>

        {/* Featured */}
        <div className="mb-6">
          <h2 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-6">
            — Featured
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>

        {/* Other projects */}
        <div className="mt-16">
          <h2 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-6">
            — Other projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {others.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 card text-center">
          <p className="font-sora font-semibold text-white mb-2">
            More on GitHub
          </p>
          <p className="font-dm text-sm text-slate-500 mb-4">
            I push code regularly — check the full activity there.
          </p>
          <a
            href="https://github.com/dev-by-waleed"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mx-auto"
          >
            <GitHubIcon />
            github.com/dev-by-waleed
          </a>
        </div>
      </div>
    </div>
  );
}
