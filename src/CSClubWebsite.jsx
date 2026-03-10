import { useState } from "react";

const NAV_ITEMS = ["Home", "About", "Events", "Resources", "Links", "Contact"];

const FEATURES = [
  {
    icon: "⌨️",
    title: "Coding Workshops",
    desc: "Learn new programming languages and frameworks through hands-on workshops.",
    color: "#3B82F6",
    bg: "#EFF6FF",
  },
  {
    icon: "🤝",
    title: "Team Projects",
    desc: "Collaborate with peers on exciting projects and build your portfolio.",
    color: "#10B981",
    bg: "#ECFDF5",
  },
  {
    icon: "💡",
    title: "Hackathons",
    desc: "Participate in hackathons and showcase your creativity and problem-solving skills.",
    color: "#8B5CF6",
    bg: "#F5F3FF",
  },
  {
    icon: "🏆",
    title: "Competitions",
    desc: "Compete in coding challenges and programming contests to test your skills.",
    color: "#F59E0B",
    bg: "#FFFBEB",
  },
];

const EVENTS = [
  {
    title: "Introduction to Machine Learning",
    desc: "Learn the fundamentals of ML and build your first model",
    date: "Friday, March 14",
    time: "4:00 PM · Room 301",
    tag: "Next Meeting",
  },
  {
    title: "Web Dev with React",
    desc: "Build a full-stack app using React + Node.js",
    date: "Friday, March 21",
    time: "4:00 PM · Room 301",
    tag: "Upcoming",
  },
  {
    title: "Spring Hackathon 2026",
    desc: "48-hour team hackathon — form teams & register now",
    date: "April 4–5",
    time: "All Day · Cafeteria",
    tag: "Special",
  },
];

const OFFICERS = [
  { name: "Alex Chen", role: "President", emoji: "👩‍💻" },
  { name: "Marcus Rivera", role: "Vice President", emoji: "👨‍💻" },
  { name: "Priya Patel", role: "Treasurer", emoji: "👩‍💼" },
  { name: "Jordan Kim", role: "Secretary", emoji: "🧑‍💻" },
];

export default function CSClubWebsite() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const [email, setEmail] = useState("");

  const pages = {
    Home: <HomePage onJoin={() => setActive("Contact")} />,
    About: <AboutPage />,
    Events: <EventsPage />,
    Resources: <ResourcesPage />,
    Links: <LinksPage />,
    Contact: (
      <ContactPage
        joined={joined}
        setJoined={setJoined}
        email={email}
        setEmail={setEmail}
      />
    ),
  };

  return (
    <div
      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
      className="min-h-screen bg-gray-950 text-gray-100 flex"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #111827; }
        ::-webkit-scrollbar-thumb { background: #3B82F6; border-radius: 3px; }
        .glow { box-shadow: 0 0 20px rgba(59,130,246,0.4); }
        .card-hover { transition: transform 0.2s, box-shadow 0.2s; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(59,130,246,0.2); }
        .nav-item { transition: background 0.15s, color 0.15s; }
        .btn-primary { transition: transform 0.15s, box-shadow 0.15s; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(59,130,246,0.5); }
        .tag { font-size: 0.65rem; letter-spacing: 0.1em; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeInUp 0.5s ease forwards; }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        .cursor { animation: blink 1s infinite; display: inline-block; }
      `}</style>

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-gray-900 border-r border-gray-800 min-h-screen sticky top-0 h-screen">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-lg glow"
              style={{ background: "#1D4ED8" }}
            >
              {"</>"}
            </div>
            <div>
              <div className="font-bold text-white text-sm">CS Club</div>
              <div className="text-xs text-gray-400">Gavilan College</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`nav-item w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-3 ${
                active === item
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
              }`}
            >
              <span className="text-xs opacity-60">
                {active === item ? "▶" : "·"}
              </span>
              {item}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800">
          <div className="text-xs text-gray-500 text-center">
            © 2026 Gavilan CS Club
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-gray-900 border-b border-gray-800 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center text-xs font-bold">
            CS
          </div>
          <span className="font-bold text-sm">CS Club</span>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gray-400 text-xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
        {menuOpen && (
          <div className="absolute top-full left-0 right-0 bg-gray-900 border-b border-gray-800 py-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActive(item);
                  setMenuOpen(false);
                }}
                className={`w-full text-left px-6 py-3 text-sm ${
                  active === item ? "text-blue-400" : "text-gray-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 min-h-screen md:pt-0 pt-14">
        <div className="fade-in">{pages[active]}</div>
      </main>
    </div>
  );
}

function HomePage({ onJoin }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden px-8 py-24 text-center border-b border-gray-800">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, #3B82F6 0%, transparent 50%), radial-gradient(circle at 70% 80%, #8B5CF6 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div
            className="inline-block tag bg-blue-900 text-blue-300 px-3 py-1 rounded-full mb-6 uppercase tracking-widest"
          >
            ✦ Spring 2026 · Now Recruiting
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Gavilan{" "}
            <span className="text-blue-400">
              CS<span className="cursor text-blue-300">_</span>
            </span>
            <br />
            Club
          </h1>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Join our community of passionate programmers, innovators, and tech
            enthusiasts. Learn, build, and grow together.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={onJoin}
              className="btn-primary bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-lg text-sm"
            >
              Join Us →
            </button>
            <button
              onClick={onJoin}
              className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-medium px-8 py-3 rounded-lg text-sm transition-colors"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="card-hover bg-gray-900 border border-gray-800 rounded-xl p-6"
            >
              <div
                className="text-2xl w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ background: f.bg + "22", border: `1px solid ${f.color}33` }}
              >
                {f.icon}
              </div>
              <h3 className="font-bold text-white mb-2 text-sm">{f.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Meeting Banner */}
      <section className="px-8 pb-16 max-w-5xl mx-auto">
        <div
          className="rounded-2xl p-8 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1D4ED8 0%, #7C3AED 100%)",
          }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 bg-white -translate-y-1/2 translate-x-1/2" />
          <div className="tag text-blue-200 uppercase tracking-widest mb-3">
            ▶ Next Meeting
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">
                Introduction to Machine Learning
              </h3>
              <p className="text-blue-200 text-sm">
                Learn the fundamentals of ML and build your first model
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-white font-bold">Friday, March 14</div>
              <div className="text-blue-200 text-sm">4:00 PM · Room 301</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="px-8 py-16 max-w-3xl mx-auto">
      <SectionHeader tag="About Us" title="Who We Are" />
      <p className="text-gray-400 leading-relaxed mb-8">
        The Gavilan CS Club is a student-run organization dedicated to fostering a
        passion for computer science and technology. Whether you're a total beginner
        or an experienced coder, you belong here.
      </p>
      <div className="grid grid-cols-3 gap-4 mb-12">
        {[["50+", "Members"], ["12", "Events/Year"], ["3", "Years Active"]].map(
          ([num, label]) => (
            <div
              key={label}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center"
            >
              <div className="text-3xl font-bold text-blue-400 mb-1">{num}</div>
              <div className="text-xs text-gray-500">{label}</div>
            </div>
          )
        )}
      </div>
      <h3 className="text-lg font-bold text-white mb-6">Meet the Officers</h3>
      <div className="grid grid-cols-2 gap-4">
        {OFFICERS.map((o) => (
          <div
            key={o.name}
            className="card-hover bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4"
          >
            <div className="text-3xl">{o.emoji}</div>
            <div>
              <div className="font-bold text-white text-sm">{o.name}</div>
              <div className="text-xs text-blue-400">{o.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsPage() {
  return (
    <div className="px-8 py-16 max-w-3xl mx-auto">
      <SectionHeader tag="Calendar" title="Upcoming Events" />
      <div className="space-y-4">
        {EVENTS.map((e) => (
          <div
            key={e.title}
            className="card-hover bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center gap-4 justify-between"
          >
            <div>
              <span
                className={`tag inline-block px-2 py-0.5 rounded text-xs mb-2 font-bold ${
                  e.tag === "Next Meeting"
                    ? "bg-blue-900 text-blue-300"
                    : e.tag === "Special"
                    ? "bg-purple-900 text-purple-300"
                    : "bg-gray-800 text-gray-400"
                }`}
              >
                {e.tag}
              </span>
              <h3 className="font-bold text-white">{e.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{e.desc}</p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-white font-medium text-sm">{e.date}</div>
              <div className="text-gray-500 text-xs">{e.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResourcesPage() {
  const resources = [
    { emoji: "📘", title: "freeCodeCamp", desc: "Free coding curriculum", href: "https://freecodecamp.org" },
    { emoji: "🎯", title: "LeetCode", desc: "Practice coding interviews", href: "https://leetcode.com" },
    { emoji: "🚀", title: "The Odin Project", desc: "Full-stack web dev path", href: "https://theodinproject.com" },
    { emoji: "🧠", title: "CS50 by Harvard", desc: "Free intro CS course", href: "https://cs50.harvard.edu" },
    { emoji: "🐙", title: "GitHub", desc: "Host and share your code", href: "https://github.com" },
    { emoji: "📺", title: "Fireship", desc: "Fast-paced coding videos", href: "https://fireship.io" },
  ];
  return (
    <div className="px-8 py-16 max-w-3xl mx-auto">
      <SectionHeader tag="Resources" title="Learning Materials" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {resources.map((r) => (
          <a
            key={r.title}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4 no-underline"
          >
            <span className="text-2xl">{r.emoji}</span>
            <div>
              <div className="font-bold text-white text-sm">{r.title}</div>
              <div className="text-gray-500 text-xs">{r.desc}</div>
            </div>
            <span className="ml-auto text-gray-600 text-xs">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function LinksPage() {
  const links = [
    { emoji: "💬", label: "Discord Server", sub: "Chat with members", color: "#5865F2" },
    { emoji: "📸", label: "Instagram", sub: "@gavilancscclub", color: "#E1306C" },
    { emoji: "🐙", label: "GitHub Org", sub: "github.com/gavilan-cs", color: "#f0f6fc" },
    { emoji: "📧", label: "Email List", sub: "Stay in the loop", color: "#3B82F6" },
  ];
  return (
    <div className="px-8 py-16 max-w-2xl mx-auto">
      <SectionHeader tag="Connect" title="Find Us Online" />
      <div className="space-y-3">
        {links.map((l) => (
          <div
            key={l.label}
            className="card-hover bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4 cursor-pointer"
          >
            <span className="text-2xl">{l.emoji}</span>
            <div className="flex-1">
              <div className="font-bold text-white text-sm">{l.label}</div>
              <div className="text-gray-500 text-xs">{l.sub}</div>
            </div>
            <span className="text-xs text-gray-600">→</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactPage({ joined, setJoined, email, setEmail }) {
  return (
    <div className="px-8 py-16 max-w-xl mx-auto">
      <SectionHeader tag="Contact" title="Get In Touch" />
      {joined ? (
        <div className="bg-green-900 border border-green-700 rounded-xl p-8 text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h3 className="font-bold text-white text-lg mb-2">You're in!</h3>
          <p className="text-green-300 text-sm">
            Welcome to the Gavilan CS Club. Check your email for next steps.
          </p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 space-y-5">
          <p className="text-gray-400 text-sm">
            Interested in joining or have a question? Drop your info below.
          </p>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Full Name</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="you@school.edu"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Message (optional)</label>
            <textarea
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="Any questions or comments?"
            />
          </div>
          <button
            onClick={() => setJoined(true)}
            className="btn-primary w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg text-sm"
          >
            Join the Club →
          </button>
        </div>
      )}
    </div>
  );
}

function SectionHeader({ tag, title }) {
  return (
    <div className="mb-10">
      <div className="tag inline-block text-blue-400 uppercase tracking-widest text-xs mb-2">
        // {tag}
      </div>
      <h2
        className="text-3xl font-bold text-white"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>
    </div>
  );
}
