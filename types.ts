@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Playfair Display", serif;
}

@layer base {
  h1, h2, h3, h4, h5, h6 {
    @apply font-sans tracking-tight;
  }
}

.prose {
  @apply max-w-none;
}

.prose h1, .prose h2, .prose h3 {
  @apply font-sans font-bold text-slate-900;
}

.prose p {
  @apply text-slate-700 leading-relaxed;
}
