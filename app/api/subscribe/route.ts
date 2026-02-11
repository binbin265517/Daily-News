export async function POST(req: Request) {
  const {email} = await req.json();
  console.log(email);
  return new Response('OK', {
    status: 200,
    // headers: {'Content-Type': 'application/json'},
  });
}