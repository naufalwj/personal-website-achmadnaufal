import { existsSync } from 'node:fs';
import { join } from 'node:path';
import credits from '../../public/assets/img/credits.json';

/** Stand-in photographs actually in public/assets/img, with their licences. */
export function usedCredits() {
  // Resolved from the project root: import.meta.url points into the build output.
  const dir = join(process.cwd(), 'public/assets/img');
  return credits.photos.filter((p) => (p.files ?? [p.file]).some((f) => existsSync(join(dir, f))));
}
