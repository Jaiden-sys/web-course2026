import { getRepository } from '../../../lib/db';
import { respond } from '../../../lib/route-response';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export function GET() {
  return respond(() => getRepository().categories());
}
export function POST(request) {
  return respond(async () => getRepository().addCategory(await request.json()), 201);
}
