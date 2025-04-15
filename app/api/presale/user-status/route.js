import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        // Get the Authorization header
        const authHeader = request.headers.get('Authorization');
        const token = authHeader ? authHeader.split(' ')[1] : null;

        if (!token) {
            return NextResponse.json({
                error: 'Authentication token is required'
            }, {
                status: 401
            });
        }

        const backendUrl = process.env.BACKEND_API_URL || 'https://api.loanshark.io'; // Adicionar URL padrão
        const statsResponse = await fetch(`${backendUrl}/presale/user-stats`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        // Handle response issues
        if (!statsResponse.ok) {
            let errorMessage = 'Failed to get user stats';
            try {
                const errorData = await statsResponse.json();
                errorMessage = errorData.error || errorMessage;
            } catch (e) {
                console.error('Error parsing error response:', e);
            }
            
            return NextResponse.json({
                error: errorMessage
            }, { status: statsResponse.status });
        }

        const responseData = await statsResponse.json();

        // Garantir que totalTokens sempre seja um número (mesmo que 0)
        const totalTokens = responseData.totalTokens !== undefined ? responseData.totalTokens : 0;

        return NextResponse.json({
            totalPurchases: responseData.totalPurchases || 0,
            totalTokens: totalTokens,
            purchases: responseData.purchases || [],
            purchasesByPhase: responseData.purchasesByPhase || {},
            presaleNfts: responseData.presaleNfts || []
        }, { status: 200 });
    } catch (error) {
        console.error("Error getting user presale stats:", error);
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
            totalTokens: 0 // Sempre retornar totalTokens, mesmo em caso de erro
        }, { status: 500 });
    }
}