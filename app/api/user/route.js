export async function POST(req) {
    const IP_API_URL = 'https://api.ipify.org?format=json';
    const IP_HEADER = 'X-Client-IP';
  
    try {
      const { token } = await req.json();
  
      if (!token) {
        return new Response(JSON.stringify({ error: 'Token is required.' }), { status: 400 });
      }
  
      // Captura o IP do cliente
      let clientIp = null;
      try {
        const ipResponse = await fetch(IP_API_URL);
        const ipData = await ipResponse.json();
        clientIp = ipData.ip;
      } catch (error) {
        console.error('Error fetching IP:', error);
        // Lidar com o erro ao obter o IP (pode ser um erro de rede, por exemplo)
        // Você pode decidir continuar sem o IP ou retornar um erro
      }
  
      const response = await fetch(`${process.env.BACKEND_API_URL}/users/check-or-create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          [IP_HEADER]: clientIp || 'unknown', // Envia o IP no header
        },
        body: JSON.stringify({ token, clientIp }), // Envia o IP no body também
      });
  
      const data = await response.json();
  
      if (response.ok) {
        return new Response(JSON.stringify({ user: data }), { status: 200 });
      } else {
        console.error('Error from backend:', data);
        return new Response(JSON.stringify({ error: 'Error fetching user.' }), { status: 500 });
      }
    } catch (error) {
      console.error('Error in POST:', error);
      return new Response(JSON.stringify({ error: 'Internal server error.' }), { status: 500 });
    }
  }