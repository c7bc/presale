import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        // Extrair dados do corpo da requisição
        const { phaseId, paymentCurrency, paymentAmount, paymentTxId, amount } = await request.json();

        // Extrair o token de autenticação do cabeçalho Authorization
        const authHeader = request.headers.get('Authorization');
        const token = authHeader ? authHeader.split(' ')[1] : null;

        if (!token) {
            return NextResponse.json({
                error: 'Authentication token is required'
            }, {
                status: 401
            });
        }

        if (!phaseId || !paymentCurrency || !paymentAmount) {
            return NextResponse.json({
                error: 'Missing required purchase parameters'
            }, {
                status: 400
            });
        }

        // Garantir que temos um paymentTxId válido (mesmo que seja "pending")
        const finalPaymentTxId = paymentTxId || "pending";
        
        console.log(`[API] Initiating presale purchase: ${paymentAmount} ${paymentCurrency}, txId: ${finalPaymentTxId}`);

        const backendUrl = process.env.BACKEND_API_URL;
        const purchaseResponse = await fetch(`${backendUrl}/presale/purchase`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`, 
            },
            body: JSON.stringify({ 
                phaseId, 
                paymentCurrency, 
                paymentAmount, 
                paymentTxId: finalPaymentTxId,
                amount: amount || paymentAmount * 10000 // Compatibilidade
            }),
        });

        if (!purchaseResponse.ok) {
            let errorMessage = 'Failed to purchase tokens'; // Default message
            try {
                const errorData = await purchaseResponse.json();
                // Try to extract a specific error message from .error or .message
                const backendApiError = errorData.error || errorData.message;
                if (backendApiError && typeof backendApiError === 'string' && backendApiError.trim() !== '') {
                    errorMessage = backendApiError.trim();
                }
                // If backendApiError is not a non-empty string, errorMessage remains the default.
            } catch (e) {
                console.error('[API] Error parsing error response:', e);
                // If parsing fails, errorMessage remains the default.
            }
            
            console.error(`[API] Purchase failed: ${errorMessage}`);
            return NextResponse.json({ error: errorMessage }, { status: purchaseResponse.status });
        }

        const responseData = await purchaseResponse.json();
        console.log(`[API] Purchase request successful, returning transaction data`);

        return NextResponse.json({
            success: true,
            purchase: responseData.purchase,
            serializedTransaction: responseData.serializedTransaction,
            lastValidBlockHeight: responseData.lastValidBlockHeight,
            isPending: responseData.isPending || true,
            isPaymentTransaction: responseData.isPaymentTransaction,
            isRewardTransaction: responseData.isRewardTransaction
        }, { status: 200 });
    } catch (error) {
        console.error("[API] Error purchasing tokens:", error);
        // Ensure a clean error response for unexpected errors
        let responseErrorMessage = 'Internal Server Error';
        if (error && typeof error.message === 'string' && error.message.trim() !== '') {
            responseErrorMessage = error.message.trim();
        }
        return NextResponse.json({
            error: responseErrorMessage,
        }, { status: 500 });
    }
}