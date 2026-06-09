import type { Theme } from '@themes/index';

export function themeToCSS(t: Theme): string {
  return `
:root {
  --bg-primary:   ${t.colors.bg.primary};
  --bg-secondary: ${t.colors.bg.secondary};
  --bg-surface:   ${t.colors.bg.surface};
  --bg-border:    ${t.colors.bg.border};

  --text-primary:   ${t.colors.text.primary};
  --text-secondary: ${t.colors.text.secondary};
  --text-muted:     ${t.colors.text.muted};

  --accent:         ${t.colors.accent.base};
  --accent-hover:   ${t.colors.accent.hover};
  --accent-muted:   ${t.colors.accent.muted};
  --accent-2:       ${t.colors.accent['2']};
  --accent-2-muted: ${t.colors.accent['2-muted']};

  --accent-glow:   ${t.colors.glow.accent};
  --accent-glow-2: ${t.colors.glow['accent-2']};
  --accent-glow-3: ${t.colors.glow['accent-3']};

  --success: ${t.colors.success};

  --gradient-brand: linear-gradient(135deg, ${t.colors.accent.base} 0%, ${t.colors.accent['2']} 100%);
  --gradient-hero:  linear-gradient(135deg, ${t.colors.bg.primary} 0%, ${t.colors.bg.secondary} 50%, ${t.colors.accent.muted} 100%);
  --gradient-card:  linear-gradient(180deg, ${t.colors.bg.surface} 0%, ${t.colors.bg.secondary} 100%);

  --glow-accent: 0 0 40px ${t.colors.glow.accent};

  --font-display: ${t.fonts.display};
  --font-body:    ${t.fonts.body};
  --font-mono:    ${t.fonts.mono};

  --radius-sm: ${t.radius.sm};
  --radius-md: ${t.radius.md};
  --radius-lg: ${t.radius.lg};
  --radius-xl: ${t.radius.xl};
}`;
}
