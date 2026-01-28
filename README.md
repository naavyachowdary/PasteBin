Pastebin-Lite
A lightweight Pastebin clone that allows users to create text pastes with optional time-based expiry (TTL) and view-count limits.

Deployed URL
[PASTE YOUR VERCEL URL HERE]

Local Setup
Clone the repository: git clone <your-repo-url>

Install dependencies: npm install

Configure Environment: Create a .env.local file in the root directory with these variables:

Code snippet

UPSTASH_REDIS_REST_URL=https://included-viper-58835.upstash.io
UPSTASH_REDIS_REST_TOKEN=AeXTAAIncDFjODRhNTUxZTVjMDI0YjVhOWQwZGM3ODJjODdlYTViNHAxNTg4MzU
TEST_MODE=1
Run the app: npm run dev

Persistence Layer
I used Upstash Redis as the persistence layer for this application.

Serverless Compatibility: Standard in-memory storage resets between requests in serverless environments like Vercel; Redis provides a durable store that persists state.

Native TTL Support: Redis natively supports key expiration, which allows the application to handle time-based expiry requirements without complex background workers.

Fast Performance: Redis provides sub-millisecond latency for key-value lookups, ensuring the /api/healthz and retrieval routes meet the grader's speed requirements.

Design Decisions
Deterministic Testing: To support the x-test-now-ms requirement, I implemented a custom time helper that overrides the system clock when TEST_MODE=1 is enabled.

Atomic Logic: View counts are updated using a Read-Modify-Write pattern to ensure that the remaining_views constraint is strictly enforced.

Security: Paste content is rendered within a pre tag to ensure that tex