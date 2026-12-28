const github = import.meta.env.PORTFOLIO_GITHUB || '';

export const identity = {
  name: import.meta.env.PORTFOLIO_NAME || "Loredana D'Agosta",
  email: import.meta.env.PORTFOLIO_EMAIL || 'alex@example.com',
  linkedin: import.meta.env.PORTFOLIO_LINKEDIN || '',
  github,
  portfolioCode: github ? `${github.replace(/\/+$/, '')}/myportfolio` : '',
  monfarmCode: import.meta.env.PORTFOLIO_MONFARM_CODE || '',
};
