export async function respond(action, status = 200) {
  try {
    const value = await action();
    return status === 204 ? new Response(null, { status }) : Response.json(value, { status });
  } catch (error) {
    const status = error.status || (error instanceof SyntaxError ? 400 : 500);
    return Response.json({ error: status === 500 ? 'Ошибка сервера.' : error.message }, { status });
  }
}
