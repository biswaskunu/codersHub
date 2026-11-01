/**
 * Curated learning resources, keyed by roadmap step title.
 * Steps without an entry fall back to a web search so every step has a link.
 */
const curated: Record<string, string> = {
  'HTML5 & Semantic Tags': 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  'CSS3 (Flexbox/Grid)': 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'JavaScript ES6+': 'https://javascript.info',
  'React.js or Next.js': 'https://react.dev/learn',
  'Node.js & Express': 'https://nodejs.org/en/learn',
  'MongoDB or PostgreSQL': 'https://www.postgresql.org/docs/',
  'Java Fundamentals': 'https://dev.java/learn/',
  'Spring Boot Core': 'https://spring.io/guides',
  'Python Basics': 'https://docs.python.org/3/tutorial/',
  'Pandas & NumPy': 'https://pandas.pydata.org/docs/user_guide/10min.html',
  'Docker Containerization': 'https://docs.docker.com/get-started/',
  'Kubernetes Orchestration': 'https://kubernetes.io/docs/tutorials/',
  'Flutter Framework': 'https://docs.flutter.dev',
  'OWASP Top 10': 'https://owasp.org/www-project-top-ten/',
  'Vue 3 Basics': 'https://vuejs.org/guide/introduction.html',
  'Go Syntax & Structs': 'https://go.dev/tour/',
  'Cargo & Rust Syntax': 'https://doc.rust-lang.org/book/',
  'Ownership & Borrowing': 'https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html',
  'Prisma ORM': 'https://www.prisma.io/docs',
  'Tailwind CSS Mastery': 'https://tailwindcss.com/docs',
  'Advanced Git Commands': 'https://git-scm.com/book',
  'Playwright Automation': 'https://playwright.dev/docs/intro',
  'Cypress E2E Testing': 'https://docs.cypress.io',
  'Three.js Fundamentals': 'https://threejs.org/manual/',
  'Core Web Vitals Metrics': 'https://web.dev/articles/vitals',
  'GraphQL Schemas & Types': 'https://graphql.org/learn/',
  'Solidity Smart Contracts': 'https://docs.soliditylang.org',
  'Stripe Payment Integration': 'https://docs.stripe.com',
  'Supabase (BaaS)': 'https://supabase.com/docs',
};

export interface StepResource {
  url: string;
  /** true when the link is a hand-picked doc, false when it's a search fallback */
  curated: boolean;
}

export function stepResource(step: string): StepResource {
  const url = curated[step];
  if (url) return { url, curated: true };
  return {
    url: `https://www.google.com/search?q=${encodeURIComponent(`${step} tutorial`)}`,
    curated: false,
  };
}
