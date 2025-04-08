// frontend/src/app/api/auth/route.js
export async function POST(req) {
    const { publicKey, signature, message } = await req.json();
  
    if (!publicKey || !signature || !message) {
      return new Response(JSON.stringify({ error: 'Missing required parameters' }), {
        status: 400, // Bad Request
        headers: { 'Content-Type': 'application/json' },
      });
    }
  
    try {
      const response = await fetch(`${process.env.BACKEND_API_URL}/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ publicKey, signature, message }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        return new Response(JSON.stringify({ token: data.token }), { status: 200 });
      } else {
        console.error('Authentication failed:', data);
        return new Response(JSON.stringify({ error: 'Authentication failed' }), { status: response.status });
      }
    } catch (error) {
      console.error('Error communicating with the authentication server:', error);
      return new Response(
        JSON.stringify({ error: 'Error communicating with the authentication server' }),
        { status: 500 }
      );
    }
  }