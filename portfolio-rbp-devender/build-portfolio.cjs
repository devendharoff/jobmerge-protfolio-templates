const fs = require('fs');
const path = require('path');

// 1. Process CSS
console.log('Generating assets/style.css...');
const originalCss = fs.readFileSync('portfolio-rbp-devender/assets/original-style.css', 'utf8');

const cssPrefix = `/* Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Geist+Mono:wght@100..900&family=Geist:wght@100..900&display=swap');

:root {
  --font-geist-sans: 'Geist', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-geist-mono: 'Geist Mono', monospace;
  --font-fraunces: 'Fraunces', Georgia, serif;
  
  --background: #ffffff;
  --foreground: #0a0a0a;
  --muted: #f5f5f5;
  --muted-foreground: #737373;
  --border: #e5e5e5;
  --ring: #0066ff;
  --frame: #ffffff;
}

.dark {
  --background: #0a0a0a;
  --foreground: #fafafa;
  --muted: #171717;
  --muted-foreground: #a3a3a3;
  --border: #262626;
  --ring: #3b82f6;
  --frame: #0a0a0a;
}

body {
  isolation: isolate;
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Fallback & Enhancement utilities */
.text-foreground { color: var(--foreground) !important; }
.text-background { color: var(--background) !important; }
.bg-background { background-color: var(--background) !important; }
.bg-foreground { background-color: var(--foreground) !important; }

.bg-background\\/95 {
  background-color: color-mix(in srgb, var(--background) 95%, transparent) !important;
}

.border-foreground\\/8 {
  border-color: rgba(10, 10, 10, 0.08);
}
.dark .border-foreground\\/8 {
  border-color: rgba(250, 250, 250, 0.08);
}

.border-foreground\\/15 {
  border-color: rgba(10, 10, 10, 0.15);
}
.dark .border-foreground\\/15 {
  border-color: rgba(250, 250, 250, 0.15);
}

.text-foreground\\/65 {
  color: color-mix(in srgb, var(--foreground) 65%, transparent) !important;
}
.text-foreground\\/60 {
  color: color-mix(in srgb, var(--foreground) 60%, transparent) !important;
}
.text-foreground\\/50 {
  color: color-mix(in srgb, var(--foreground) 50%, transparent) !important;
}
.text-foreground\\/70 {
  color: color-mix(in srgb, var(--foreground) 70%, transparent) !important;
}
.text-foreground\\/45 {
  color: color-mix(in srgb, var(--foreground) 45%, transparent) !important;
}

/* Ensure no elements are ever invisible */
[style*="opacity:0"], [style*="opacity: 0"] {
  opacity: 1 !important;
  transform: none !important;
  filter: none !important;
}

`;

fs.writeFileSync('portfolio-rbp-devender/assets/style.css', cssPrefix + originalCss);
const pubAssets = 'portfolio-rbp-devender/public/assets';
if (!fs.existsSync(pubAssets)) fs.mkdirSync(pubAssets, { recursive: true });
fs.writeFileSync(path.join(pubAssets, 'style.css'), cssPrefix + originalCss);

// Helper to clean and transform Next.js HTML to clean static template
function transformHtml(sourceHtml, activePage) {
  // Extract main
  const mainStart = sourceHtml.indexOf('<main');
  const mainEnd = sourceHtml.indexOf('</main>') + 7;
  let mainContent = sourceHtml.slice(mainStart, mainEnd);

  // Clean inline opacity styles
  mainContent = mainContent.replace(/style="[^"]*opacity\s*:\s*0[^"]*"/gi, '');
  mainContent = mainContent.replace(/style="[^"]*filter\s*:\s*blur[^"]*"/gi, '');

  // Strip srcSet, sizes, and lazy decoding so images load immediately
  mainContent = mainContent.replace(/\s*srcSet="[^"]*"/gi, '');
  mainContent = mainContent.replace(/\s*sizes="[^"]*"/gi, '');
  mainContent = mainContent.replace(/\s*data-nimg="[^"]*"/gi, '');
  mainContent = mainContent.replace(/\s*loading="lazy"/gi, ' loading="eager"');
  mainContent = mainContent.replace(/\s*decoding="async"/gi, '');

  // Replace Next.js image components with standard images
  // Loom
  mainContent = mainContent.replace(/src="[^"]*46128964[^"]*"/g, 'src="assets/loom.jpg"');
  // Atlas
  mainContent = mainContent.replace(/src="[^"]*24599416[^"]*"/g, 'src="assets/atlas.png"');
  // Rhythm
  mainContent = mainContent.replace(/src="[^"]*47357856[^"]*"/g, 'src="assets/rhythm.png"');
  // Groove
  mainContent = mainContent.replace(/src="[^"]*43955214[^"]*"/g, 'src="assets/groove.png"');
  // Fieldnote
  mainContent = mainContent.replace(/src="[^"]*30310902[^"]*"/g, 'src="assets/fieldnote.png"');
  // Scribe
  mainContent = mainContent.replace(/src="[^"]*16560717[^"]*"/g, 'src="assets/scribe.png"');
  
  // Portrait & Icons
  mainContent = mainContent.replace(/src="\/josh\.webp"/g, 'src="assets/devender.jpg"');
  mainContent = mainContent.replace(/src="[^"]*linkedin\.svg[^"]*"/g, 'src="assets/linkedin.svg"');
  mainContent = mainContent.replace(/src="[^"]*x\.svg[^"]*"/g, 'src="assets/x.svg"');

  // Internal Links
  mainContent = mainContent.replace(/href="\/"/g, 'href="index.html"');
  mainContent = mainContent.replace(/href="\/projects"/g, 'href="projects.html"');
  mainContent = mainContent.replace(/href="\/about"/g, 'href="about.html"');

  // Personalization
  mainContent = mainContent.replace(/Hey<span aria-hidden="true" class="mx-0\.5">👋<\/span>, I’m Josh/g, 'Hey<span aria-hidden="true" class="mx-0.5">👋</span>, I’m Devender');
  mainContent = mainContent.replace(/Josh portrait/g, 'Devender portrait');
  mainContent = mainContent.replace(/alt="Josh"/g, 'alt="Devender"');
  mainContent = mainContent.replace(/Josh’s portrait/g, 'Devender’s portrait');
  mainContent = mainContent.replace(/I’m Josh/g, 'I’m Devender');
  mainContent = mainContent.replace(/Josh/g, 'Devender');

  const navHtml = `
  <nav aria-label="Primary" class="fixed left-1/2 top-6 z-50 -translate-x-1/2">
    <div class="flex items-center gap-1 rounded-full bg-background/95 backdrop-blur-md p-1.5 shadow-md border border-foreground/15">
      <ul class="relative flex items-center gap-1">
        <li class="relative">
          <a class="focus-ring relative inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${activePage === 'home' ? 'bg-foreground/10 text-foreground font-semibold shadow-xs' : 'text-foreground/60 hover:text-foreground'}" href="index.html">
            <span class="relative z-10">Home</span>
          </a>
        </li>
        <li class="relative">
          <a class="focus-ring relative inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${activePage === 'projects' ? 'bg-foreground/10 text-foreground font-semibold shadow-xs' : 'text-foreground/60 hover:text-foreground'}" href="projects.html">
            <span class="relative z-10">Projects</span>
          </a>
        </li>
        <li class="relative">
          <a class="focus-ring relative inline-flex cursor-pointer items-center justify-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${activePage === 'about' ? 'bg-foreground/10 text-foreground font-semibold shadow-xs' : 'text-foreground/60 hover:text-foreground'}" href="about.html">
            <span class="relative z-10">About</span>
          </a>
        </li>
      </ul>
      <button type="button" aria-label="Toggle theme" class="focus-ring relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-background ring-1 ring-foreground/8 transition-colors">
        <span aria-hidden="true" class="relative h-4 w-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 -rotate-90 scale-0 opacity-0" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 rotate-0 scale-100 opacity-100" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path></svg>
        </span>
      </button>
    </div>
  </nav>
  `;

  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5"/>
  <title>Devender — Design Engineer & AI Enthusiast</title>
  <meta name="description" content="Devender — Design engineer & AI enthusiast. Independent engineer focused on interfaces that feel calm, considered, and quietly fast."/>
  
  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%233b82f6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z'/></svg>"/>

  <link rel="stylesheet" href="assets/style.css"/>
  
  <style>
    html {
      scroll-behavior: smooth;
    }
    ::selection {
      background: rgba(59, 130, 246, 0.3);
    }
    ::view-transition-old(root),
    ::view-transition-new(root) {
      animation: none;
      mix-blend-mode: normal;
    }
    ::view-transition-new(root) {
      clip-path: circle(0px at var(--theme-cx, 50%) var(--theme-cy, 50%));
    }
    [data-theme-anim="1"]::view-transition-new(root) {
      animation: theme-reveal 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes theme-reveal {
      to {
        clip-path: circle(var(--theme-r, 150vw) at var(--theme-cx, 50%) var(--theme-cy, 50%));
      }
    }
  </style>
</head>
<body class="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-foreground/10">
  <div class="site-frame site-frame--top" aria-hidden="true"></div>
  <div class="site-frame site-frame--left" aria-hidden="true"></div>
  <div class="site-frame site-frame--right" aria-hidden="true"></div>
  <svg class="site-corner site-corner--top-left" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor"></path></svg>
  <svg class="site-corner site-corner--top-right" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z" fill="currentColor"></path></svg>
  <a href="#main-content" class="skip-to-content">Skip to main content</a>
  
  <!-- WebGL Fluid Wave Shader (only on Home) -->
  ${activePage === 'home' ? `
  <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden">
    <div class="absolute inset-0 opacity-50 md:opacity-100">
      <div id="shader-flow-bg" aria-hidden="true" class="absolute inset-0 h-full w-full grayscale"></div>
    </div>
  </div>` : ''}

  ${navHtml}

  ${mainContent}

  <script type="module" src="assets/app.js"></script>
</body>
</html>`;
}

// Generate index.html
const indexSource = fs.readFileSync('live-index.html', 'utf8');
const indexRendered = transformHtml(indexSource, 'home');
fs.writeFileSync('portfolio-rbp-devender/index.html', indexRendered);

// Generate projects.html
const projectsSource = fs.readFileSync('live-projects.html', 'utf8');
const projectsRendered = transformHtml(projectsSource, 'projects');
fs.writeFileSync('portfolio-rbp-devender/projects.html', projectsRendered);

// Generate about.html
const aboutSource = fs.readFileSync('live-about.html', 'utf8');
const aboutRendered = transformHtml(aboutSource, 'about');
fs.writeFileSync('portfolio-rbp-devender/about.html', aboutRendered);

console.log('Build completed with clean images!');
