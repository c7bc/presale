import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        // Extrair dados do corpo da requisição
        const body = await request.json();
        const { 
            txId, 
            transactionSignature, 
            paymentTxId, 
            phaseId,
            tokenAmount,  // Novo parâmetro
            paymentAmount, // Novo parâmetro 
            paymentCurrency // Novo parâmetro
        } = body;
        
        // Extrair o token de autenticação do cabeçalho Authorization
        const authHeader = request.headers.get('Authorization');
        const headerToken = authHeader ? authHeader.split(' ')[1] : null;
        
        // Usar o token do corpo OU o token do cabeçalho (priorizar cabeçalho)
        const token = headerToken || body.token;
        
        const finalTxId = txId || transactionSignature || paymentTxId;

        if (!token) {
            return NextResponse.json({
                error: 'Authentication token is required'
            }, {
                status: 401
            });
        }

        if (!finalTxId) {
            return NextResponse.json({
                error: 'Transaction ID is required'
            }, {
                status: 400
            });
        }
        
        console.log(`[API] Confirming transaction with ID: ${finalTxId}`);

        // Adicionar parâmetros de query com valores esperados
        const queryParams = new URLSearchParams();
        if (tokenAmount) queryParams.append('tokenAmount', tokenAmount);
        if (paymentAmount) queryParams.append('paymentAmount', paymentAmount);
        if (paymentCurrency) queryParams.append('paymentCurrency', paymentCurrency);
        
        const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';
        
        const backendUrl = process.env.BACKEND_API_URL;
        const confirmResponse = await fetch(`${backendUrl}/presale/verify/${finalTxId}${queryString}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!confirmResponse.ok) {
            let errorMessage = 'Failed to confirm transaction';
            try {
                const errorData = await confirmResponse.json();
                errorMessage = errorData.error || errorMessage;
            } catch (e) {
                console.error('[API] Error parsing error response:', e);
            }
            
            console.error(`[API] Transaction confirmation failed: ${errorMessage}`);
            return NextResponse.json({ error: errorMessage }, { status: confirmResponse.status });
        }

        const responseData = await confirmResponse.json();
        console.log(`[API] Transaction verification successful: ${responseData.success ? 'COMPLETED' : 'FAILED'}`);

        // Verificar se temos uma transação de token para enviar
        if (responseData.success && responseData.tokenTransaction) {
            console.log('[API] Token reward transaction available, returning to client');
        }

        return NextResponse.json({
            success: true,
            transaction: responseData.transaction,
            status: responseData.success ? 'completed' : 'failed',
            message: responseData.message || (responseData.success ? 'Transaction verified successfully' : 'Transaction verification failed'),
            shouldIssueNFT: responseData.shouldIssueNFT,
            nft: responseData.nft,
            // Incluir a transação de recompensa se disponível
            tokenTransaction: responseData.tokenTransaction || null
        }, { status: 200 });
    } catch (error) {
        console.error("[API] Error confirming presale transaction:", error);
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
        }, { status: 500 });
    }
}