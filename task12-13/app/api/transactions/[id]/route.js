import { getRepository } from '../../../../lib/db';
import { respond } from '../../../../lib/route-response';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request, { params }) {
  return respond(async () => getRepository().getTransaction((await params).id));
}
export async function PUT(request, { params }) {
  return respond(async () =>
    getRepository().updateTransaction((await params).id, await request.json()),
  );
}
export async function DELETE(request, { params }) {
  return respond(async () => getRepository().deleteTransaction((await params).id), 204);
}
