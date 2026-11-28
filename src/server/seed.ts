import { ensureSeedUser } from './auth';

async function main() {
  await ensureSeedUser();
  process.exit(0);
}

main().catch((err) => {
  console.error('[Seed] Failed:', err);
  process.exit(1);
});
