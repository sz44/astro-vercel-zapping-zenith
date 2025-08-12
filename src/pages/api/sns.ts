import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  console.log('Received SNS notification:', JSON.stringify(body, null, 2));

  if (body.Type === "SubscriptionConfirmation" && body.SubscribeURL) {
    console.log("Confirming SNS subscription...");
    await fetch(body.SubscribeURL);
    return new Response(JSON.stringify({ success: true, message: "Subscription confirmed" }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ success: false, message: "This route for sns confirmation" }), {
    headers: { 'Content-Type': 'application/json' },
  });
}