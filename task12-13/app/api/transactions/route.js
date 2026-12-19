import { getRepository } from '../../../lib/db';
import { respond } from '../../../lib/route-response';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export function GET(request) {
  return respond(() =>
    getRepository().transactions(Object.fromEntries(new URL(request.url).searchParams)),
  );
}
export function POST(request) {
  return respond(async () => getRepository().addTransaction(await request.json()), 201);
}
