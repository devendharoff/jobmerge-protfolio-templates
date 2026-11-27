import './style.css';
import { initShaderFlow } from './shader-flow.js';

function bootstrap() {
  // 1. Initialize ShaderFlow WebGL Background in Hero
  const shaderContainer = document.getElementById('shader-flow-bg');
  if (shaderContainer) {
    initShaderFlow(shaderContainer);
  }

  // 2. Theme Toggle with View Transition
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.classList.toggle('dark', savedTheme === 'dark');

  function updateThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('.lucide-sun').forEach(sun => {
      sun.setAttribute('class', `lucide lucide-sun absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
        isDark ? '-rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
      }`);
    });

    document.querySelectorAll('.lucide-moon').forEach(moon => {
      moon.setAttribute('class', `lucide lucide-moon absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
        isDark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
      }`);
    });
  }

  updateThemeIcons();

  document.querySelectorAll('button[aria-label*="theme"], button[aria-label="Toggle theme"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const isCurrentlyDark = document.documentElement.classList.contains('dark');
      const targetTheme = isCurrentlyDark ? 'light' : 'dark';

      const performToggle = () => {
        document.documentElement.classList.toggle('dark', targetTheme === 'dark');
        localStorage.setItem('theme', targetTheme);
        updateThemeIcons();
      };

      if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        performToggle();
        return;
      }

      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const r = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      );

      const root = document.documentElement;
      root.style.setProperty('--theme-cx', `${cx}px`);
      root.style.setProperty('--theme-cy', `${cy}px`);
      root.style.setProperty('--theme-r', `${r}px`);
      root.dataset.themeAnim = '1';

      const transition = document.startViewTransition(performToggle);
      transition.finished.finally(() => {
        delete root.dataset.themeAnim;
      });
    });
  });

  // 3. Contact Email Button Morphing Interaction
  const email = 'hi@devender.design';
  const mailIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail h-4 w-4 shrink-0"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>`;
  const copyIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy h-4 w-4 shrink-0"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>`;
  const checkIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4 shrink-0 text-emerald-400"><path d="M20 6 9 17l-5-5"></path></svg>`;

  document.querySelectorAll('button[aria-label="Show email"]').forEach(btn => {
    btn.style.transition = 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
    const contentSpan = btn.querySelector('span.inline-flex');

    let isCopied = false;
    let isHovered = false;

    function renderContent() {
      if (!contentSpan) return;
      if (isCopied) {
        contentSpan.innerHTML = `${checkIconSvg}<span class="text-emerald-400 font-medium">Email copied!</span>`;
      } else if (isHovered) {
        contentSpan.innerHTML = `${copyIconSvg}<span class="tracking-tight">Copy ${email}</span>`;
      } else {
        contentSpan.innerHTML = `${mailIconSvg}<span>Contact</span>`;
      }
    }

    btn.addEventListener('mouseenter', () => {
      if (isCopied) return;
      isHovered = true;
      renderContent();
    });

    btn.addEventListener('mouseleave', () => {
      if (isCopied) return;
      isHovered = false;
      renderContent();
    });

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      isCopied = true;
      renderContent();
      setTimeout(() => {
        isCopied = false;
        renderContent();
      }, 1600);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
