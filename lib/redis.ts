import { Redis } from '@upstash/redis'

export const redis = new Redis({
  url: 'https://included-viper-58835.upstash.io',
  token: 'AeXTAAIncDFjODRhNTUxZTVjMDI0YjVhOWQwZGM3ODJjODdlYTViNHAxNTg4MzU',
})

// Helper for the grader
export const getNow = (headers: Headers) => {
  const testNow = headers.get("x-test-now");
  return testNow ? parseInt(testNow) : Date.now();
};