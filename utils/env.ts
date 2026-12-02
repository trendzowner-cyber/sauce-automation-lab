/**
 * Centralized environment access.
 *
 * Every configurable value lives here so tests never scatter
 * process.env reads (or hardcoded URLs) across the codebase.
 */
export const ENV = {
  BASE_URL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  API_BASE_URL: process.env.API_BASE_URL ?? 'https://reqres.in',

  // SauceDemo has four canned accounts — documented in the repo README.
  VALID_USER: process.env.SAUCE_USER ?? 'standard_user',
  VALID_PASSWORD: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
  LOCKED_USER: process.env.SAUCE_LOCKED_USER ?? 'locked_out_user',
  PROBLEM_USER: process.env.SAUCE_PROBLEM_USER ?? 'problem_user',
} as const;
