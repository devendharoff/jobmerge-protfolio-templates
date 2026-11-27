import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Layout,
  Server,
  Layers,
  Sparkles,
  Cpu,
  Check,
  Download
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const targetTitle = "About Devender";
  const [typedTitle, setTypedTitle] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    let charIdx = 0;
    let interval: NodeJS.Timeout;
    const startTyping = () => {
      setTypedTitle("");
      interval = setInterval(() => {
        charIdx++;
        setTypedTitle(targetTitle.slice(0, charIdx));
        if (charIdx === targetTitle.length) {
          clearInterval(interval);
          setTimeout(() => {
            charIdx = 0;
            startTyping();
          }, 5000);
        }
      }, 120);
    };
    startTyping();
    return () => clearInterval(interval);
  }, []);

  const handleDownloadResume = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setCountdown(3);
    let timeLeft = 3;

    const timer = setInterval(() => {
      timeLeft--;
      setCountdown(timeLeft);
      if (timeLeft <= 0) {
        clearInterval(timer);
        const resumeHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Devender - Full-Stack & UI/UX Product Builder Resume</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #0a0a0c; color: #e2e8f0; padding: 30px; }
        .container { max-width: 900px; margin: 0 auto; background: #121216; border: 1px solid #27272a; border-radius: 16px; padding: 40px; }
        .header { text-align: center; border-bottom: 1px solid #27272a; padding-bottom: 25px; margin-bottom: 30px; }
        .name { font-size: 36px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px; }
        .title { font-size: 16px; color: #a1a1aa; margin-top: 5px; font-weight: 500; }
        .contact-row { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-top: 15px; font-size: 13px; color: #38bdf8; }
        .contact-row a { color: #38bdf8; text-decoration: none; }
        .section { margin-bottom: 30px; }
        .section-title { font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #f4f4f5; border-bottom: 2px solid #3f3f46; padding-bottom: 8px; margin-bottom: 16px; }
        .bio { line-height: 1.7; font-size: 14px; color: #d4d4d8; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .skill-box { background: #18181b; border: 1px solid #27272a; border-radius: 10px; padding: 18px; }
        .skill-box h4 { font-size: 14px; color: #38bdf8; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 1px; }
        .tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .tag { background: #27272a; color: #e4e4e7; padding: 4px 10px; border-radius: 6px; font-size: 12px; }
        .project-card { background: #18181b; border: 1px solid #27272a; padding: 16px; border-radius: 10px; margin-bottom: 12px; }
        .project-card h4 { font-size: 15px; color: #ffffff; margin-bottom: 4px; }
        .project-card p { font-size: 13px; color: #a1a1aa; line-height: 1.5; }
        .list-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 13px; color: #d4d4d8; }
        .list-item { background: #18181b; padding: 10px 14px; border-radius: 8px; border: 1px solid #27272a; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="name">DEVENDER</div>
            <div class="title">Full-Stack Web Developer & UI/UX-focused Product Builder</div>
            <div class="contact-row">
                <span>🌐 <a href="https://devendhargopagoni.netlify.app/">devendhargopagoni.netlify.app</a></span>
                <span>📧 <a href="mailto:devendhargopagoni@gmail.com">Send Email</a></span>
                <span>💬 <a href="https://wa.me/917569949639">WhatsApp Direct</a></span>
                <span>💻 <a href="https://github.com/devendharoff">GitHub</a></span>
                <span>💼 <a href="https://www.linkedin.com/in/devender-goud-033875338/">LinkedIn</a></span>
            </div>
        </div>

        <div class="section">
            <div class="section-title">About Me</div>
            <div class="bio">
                Hi, I'm Devender, a Full-Stack Web Developer and UI/UX-focused Product Builder. I specialize in designing and developing premium websites, SaaS platforms, AI-powered applications, dashboards, and modern digital experiences. My approach combines clean design, scalable architecture, and high performance to create products that not only look great but also solve real business problems. I work with startups, founders, agencies, and businesses to transform ideas into production-ready applications.
            </div>
        </div>

        <div class="section">
            <div class="section-title">Core Expertise</div>
            <div class="grid-2">
                <div class="skill-box">
                    <h4>Frontend</h4>
                    <div class="tags">
                        <span class="tag">React.js</span><span class="tag">Next.js</span><span class="tag">TypeScript</span><span class="tag">JavaScript (ES6+)</span><span class="tag">HTML5</span><span class="tag">CSS3</span><span class="tag">Tailwind CSS</span>
                    </div>
                </div>
                <div class="skill-box">
                    <h4>Backend</h4>
                    <div class="tags">
                        <span class="tag">Node.js</span><span class="tag">Express.js</span><span class="tag">REST APIs</span><span class="tag">Supabase</span><span class="tag">PostgreSQL</span>
                    </div>
                </div>
                <div class="skill-box" style="margin-top: 15px;">
                    <h4>AI & Automation</h4>
                    <div class="tags">
                        <span class="tag">OpenAI Integration</span><span class="tag">AI Chatbots</span><span class="tag">WhatsApp Automation</span><span class="tag">AI Agents</span><span class="tag">AI Workflows</span><span class="tag">CRM Automation</span>
                    </div>
                </div>
                <div class="skill-box" style="margin-top: 15px;">
                    <h4>CMS & Other Skills</h4>
                    <div class="tags">
                        <span class="tag">WordPress</span><span class="tag">Shopify</span><span class="tag">UI/UX Design</span><span class="tag">SEO</span><span class="tag">Performance</span><span class="tag">Auth Systems</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="section">
            <div class="section-title">Featured Projects</div>
            <div class="project-card">
                <h4>1. Personal Portfolio (Live: devendhargopagoni.netlify.app)</h4>
                <p>Modern portfolio website showcasing work, skills, and services with premium UI/UX and smooth animations. (Tech: React, Next.js, TypeScript)</p>
            </div>
            <div class="project-card">
                <h4>2. NoMoreDMS (Live: nomoredms.vercel.app)</h4>
                <p>Platform to eliminate unnecessary DMs by letting creators & businesses share links, resources & digital products in one place. (Tech: React, Next.js, Node.js, Supabase)</p>
            </div>
            <div class="project-card">
                <h4>3. EduCalc (Live: educalc-expert0509.vercel.app)</h4>
                <p>Educational platform helping students access academic tools through a clean, fast interface. (Tech: React, Next.js, TypeScript)</p>
            </div>
            <div class="project-card">
                <h4>4. PostLearn (Live: postlearn-lake.vercel.app)</h4>
                <p>Modern learning platform delivering educational content through an intuitive UI. (Tech: React, Next.js)</p>
            </div>
            <div class="project-card">
                <h4>5. Maatoori Akshith Portfolio (Live: maatoori-akshith.netlify.app)</h4>
                <p>Personal portfolio website built for a client to establish a strong digital presence. (Tech: React, Next.js, Tailwind)</p>
            </div>
            <div class="project-card">
                <h4>6. TeamZ (Live: teamz09.netlify.app)</h4>
                <p>Corporate/business website designed to present company services professionally. (Tech: React, HTML/CSS)</p>
            </div>
        </div>

        <div class="section">
            <div class="section-title">Why Clients Choose Me</div>
            <div class="list-grid">
                <div class="list-item">✓ Premium UI/UX Design</div>
                <div class="list-item">✓ Fast Communication</div>
                <div class="list-item">✓ Clean & Maintainable Code</div>
                <div class="list-item">✓ Mobile-First Development</div>
                <div class="list-item">✓ SEO-Friendly Architecture</div>
                <div class="list-item">✓ High-Performance Websites</div>
                <div class="list-item">✓ AI Integration Expertise</div>
                <div class="list-item">✓ Scalable Solutions</div>
            </div>
        </div>
    </div>
</body>
</html>
        `;
        const blob = new Blob([resumeHtml], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Devender_Resume.html";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.open(url, "_blank");
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        setIsDownloading(false);
        setCountdown(null);
      }
    }, 1000);
  };

  const expertise = [
    {
      category: "Frontend",
      icon: Layout,
      skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      category: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "REST APIs", "Supabase", "PostgreSQL"]
    },
    {
      category: "CMS & Platforms",
      icon: Layers,
      skills: ["WordPress", "Shopify"]
    },
    {
      category: "AI & Automation",
      icon: Cpu,
      skills: ["OpenAI Integration", "AI Chatbots", "WhatsApp Automation", "AI Agents", "AI Workflow Automation", "CRM Automation"]
    },
    {
      category: "Other Skills",
      icon: Sparkles,
      skills: ["Responsive UI/UX", "SEO Optimization", "Performance Optimization", "Authentication Systems", "Dashboard Development", "API Integrations", "Deployment & Hosting"]
    }
  ];

  const whatIBuild = [
    "Corporate Websites",
    "Business Websites",
    "Portfolio Websites",
    "Landing Pages",
    "SaaS Applications",
    "Dashboards",
    "AI Applications",
    "Admin Panels",
    "CRM Systems",
    "Booking Platforms",
    "E-commerce Websites",
    "Shopify Stores",
    "WordPress Websites",
    "Automation Platforms"
  ];

  const whyChooseMe = [
    "Premium UI/UX",
    "Fast communication",
    "Clean, maintainable code",
    "Mobile-first development",
    "SEO-friendly architecture",
    "High-performance websites",
    "AI integration expertise",
    "Scalable solutions",
    "On-time delivery",
    "Long-term support"
  ];

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden text-white px-4 sm:px-6 py-10 select-none">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onClick={() => navigate(-1)}
        className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl hover:bg-white/20 hover:border-white/30 transition-all duration-300 shadow-lg cursor-pointer"
      >
        <ArrowLeft size={18} />
        <span className="hidden sm:inline font-medium text-xs tracking-wider uppercase">
          Back
        </span>
      </motion.button>

      {/* Page Content */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-5xl mx-auto pt-12 gap-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs text-white/70 font-mono uppercase tracking-[0.25em]">
            ✦ Product Builder & Full-Stack Engineer
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
            {typedTitle}
            <span className="animate-pulse ml-2 text-white/50">|</span>
          </h1>
          <p className="text-sm sm:text-base text-white/60 max-w-2xl mx-auto leading-relaxed">
            Full-Stack Web Developer and UI/UX-focused Product Builder. I design and build modern web apps, SaaS platforms, AI automations, and custom web experiences for founders, agencies, and businesses to transform ideas into production-ready applications.
          </p>
        </motion.div>

        {/* Core Expertise Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full space-y-6"
        >
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Server className="text-white/80" size={24} />
            <h2 className="text-2xl font-bold tracking-wide">Core Expertise</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {expertise.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/15 bg-zinc-900/50 backdrop-blur-xl p-6 space-y-4 hover:border-white/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                      <Icon size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-white">{exp.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 font-mono"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* What I Build Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full space-y-6"
        >
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Layout className="text-white/80" size={24} />
            <h2 className="text-2xl font-bold tracking-wide">What I Build</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {whatIBuild.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg flex items-center gap-2.5 hover:border-white/30 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-2 h-2 rounded-full bg-white/70" />
                <span className="text-xs sm:text-sm font-medium text-white/90">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why Clients Choose Me */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full space-y-6"
        >
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Sparkles className="text-white/80" size={24} />
            <h2 className="text-2xl font-bold tracking-wide">Why Clients Choose Me</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {whyChooseMe.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-white/15 bg-zinc-900/60 backdrop-blur-xl flex items-center gap-3 hover:border-white/30 transition-all duration-300"
              >
                <Check size={18} className="text-green-400 shrink-0" />
                <span className="text-sm font-semibold text-white">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Resume Download CTA */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          onClick={handleDownloadResume}
          disabled={isDownloading}
          className="group relative overflow-hidden flex items-center justify-center gap-3 px-10 py-4 mt-4 rounded-2xl border border-white/20 bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-zinc-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-2xl cursor-pointer"
        >
          <div className="relative z-10 flex items-center gap-3">
            <Download size={20} className="group-hover:scale-110 transition-transform duration-300" />
            <span>
              {isDownloading ? `Downloading in ${countdown}s...` : "Download Resume"}
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  );
};
