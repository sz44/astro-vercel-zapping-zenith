export const prerender = false;

import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request }) => {
  console.log('=== DEBUG START ===');
  console.log('URL:', request.url);
  console.log('Origin header:', request.headers.get('origin'));
  console.log('Host header:', request.headers.get('host'));
  console.log('Method:', request.method);
  console.log('Content-Type:', request.headers.get('content-type'));
  console.log('User-Agent:', request.headers.get('user-agent'));
  console.log('=== DEBUG END ===');
  const body = await request.json();
  // const rawBody = await request.text(); // ✅ Works for text/plain
  // let body: any;
  // try {
  //   body = JSON.parse(rawBody);
  // } catch (e) {
  //   console.error("Failed to parse SNS body:", rawBody);
  //   return new Response("Invalid SNS message", { status: 400 });
  // }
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