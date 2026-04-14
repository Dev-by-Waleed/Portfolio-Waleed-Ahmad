import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// ──────────────────────────────────────────────
// Typing animation hook
// ──────────────────────────────────────────────
function useTypingEffect(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx));
        setCharIdx((c) => c - 1);
      }, speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

// ──────────────────────────────────────────────
// Data
// ──────────────────────────────────────────────
const roles = [
  "React Developer",
  "Tailwind Enthusiast",
  "Supabase Builder",
  "Front-End Engineer",
];

const skillGroups = [
  {
    category: "Core",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    category: "Frameworks & UI",
    skills: ["React.js", "Tailwind CSS", "Bootstrap", "GSAP"],
  },
  {
    category: "Backend & Data",
    skills: ["Supabase (Auth + DB)", "Firebase", "REST APIs", "Fetch API"],
  },
  {
    category: "Tooling & Workflow",
    skills: ["Git / GitHub", "Vite", "Netlify", "AI-Assisted Dev"],
  },
  {
    category: "Currently Learning",
    skills: ["Next.js", "Node.js", "Express", "MongoDB"],
  },
];

// ──────────────────────────────────────────────
// Hero Section
// ──────────────────────────────────────────────
function Hero() {
  const typed = useTypingEffect(roles);

  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="max-w-3xl animate-fade-up">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 bg-surface-2 border border-surface-3 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-slate-400">
              Open to opportunities
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-sora font-extrabold text-5xl md:text-7xl leading-[1.05] mb-4">
            <span className="text-white">Hi, I'm </span>
            <span className="text-cyan-400">Waleed</span>
            <span className="text-white">.</span>
          </h1>

          {/* Typing role */}
          <div className="h-12 flex items-center mb-6">
            <span className="font-sora text-2xl md:text-3xl font-semibold text-slate-300">
              {typed}
              <span className="animate-blink text-cyan-400 ml-0.5">|</span>
            </span>
          </div>

          <p className="font-dm text-lg text-slate-400 max-w-xl leading-relaxed mb-10">
            I'm a front-end developer from{" "}
            <span className="text-white font-medium">Hyderabad, Pakistan</span>,
            trained at{" "}
            <span className="text-white font-medium">SMIT</span>. I build
            fast, clean, and interactive interfaces using React and Tailwind —
            with a strong focus on real-world usability and solid architecture.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="btn-primary">
              View Projects
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link to="/contact" className="btn-outline">
              Get in Touch
            </Link>
            <a
              href="https://github.com/dev-by-waleed"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex flex-col items-start gap-1 animate-fade-in animate-delay-600 opacity-0">
          <span className="font-mono text-xs text-slate-600 tracking-widest">
            SCROLL
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent" />
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// About Section
// ──────────────────────────────────────────────
function About() {
  const stats = [
    { value: "1+", label: "Year of Training" },
    { value: "4+", label: "Projects Shipped" },
    { value: "6wk", label: "Internship" },
    { value: "∞", label: "Lines of CSS" },
  ];

  return (
    <section id="about" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="glow-line mb-16" />

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label">// about me</p>
            <h2 className="section-heading mb-6">
              Building things that
              <br />
              <span className="text-cyan-400">actually work.</span>
            </h2>
            <div className="space-y-4 text-slate-400 font-dm leading-relaxed">
              <p>
                I'm a front-end developer trained at{" "}
                <span className="text-white">SMIT (Saylani Mass IT Training)</span>,
                Hyderabad. My journey started with HTML and CSS — and has
                grown into building full, data-driven interfaces with React
                and Supabase.
              </p>
              <p>
                I did a{" "}
                <span className="text-white">6-week internship at Developers Hub</span>,
                where I built a production e-commerce UI and helped debug React
                components in a live codebase. That real-world exposure taught me
                more about writing maintainable code than any tutorial.
              </p>
              <p>
                I take a practical approach to development — pairing clean
                component architecture with AI tooling to speed up debugging and
                exploration, while keeping full ownership of what I build.
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="card text-center">
                <div className="font-sora font-bold text-4xl text-cyan-400 mb-1">
                  {value}
                </div>
                <div className="font-dm text-sm text-slate-500">{label}</div>
              </div>
            ))}

            {/* Availability card */}
            <div className="card col-span-2 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div>
                <p className="font-sora font-semibold text-white text-sm">
                  Available for Work
                </p>
                <p className="font-dm text-xs text-slate-500 mt-0.5">
                  Open to junior roles, freelance, and collaborative projects
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// Skills Section
// ──────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" className="py-28 bg-surface-1/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">// tech stack</p>
          <h2 className="section-heading">
            What I work with
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map(({ category, skills }) => (
            <div key={category} className="card group">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
                  {category}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// Page Export
// ──────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
    </>
  );
}
