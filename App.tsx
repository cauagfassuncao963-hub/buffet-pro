@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@400;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;
  
  --color-brand-primary: #8B0000; /* Dark Red */
  --color-brand-secondary: #CC5500; /* Burnt Orange */
  --color-brand-dark: #1A1A1A;
  --color-brand-warm: #FFFBF5;
}

@layer base {
  body {
    @apply bg-brand-warm text-brand-dark font-sans;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-display font-bold tracking-tight;
  }
}

.glass-card {
  @apply bg-white/80 backdrop-blur-md border border-white/20 shadow-xl;
}

.step-transition {
  @apply transition-all duration-300 ease-in-out;
}
