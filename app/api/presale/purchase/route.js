import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { token, phaseId, paymentCurrency, paymentAmount, paymentTxId } = await request.json();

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

        if (!paymentTxId) {
            return NextResponse.json({
                error: 'Payment transaction ID is required'
            }, {
                status: 400
            });
        }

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
                paymentTxId 
            }),
        });

        // Handle response issues
        if (!purchaseResponse.ok) {
            let errorMessage = 'Failed to purchase tokens';
            try {
                const errorData = await purchaseResponse.json();
                errorMessage = errorData.error || errorMessage;
            } catch (e) {
                console.error('Error parsing error response:', e);
            }
            
            return NextResponse.json({
                error: errorMessage
            }, { status: purchaseResponse.status });
        }

        const responseData = await purchaseResponse.json();

        return NextResponse.json({
            success: true,
            purchase: responseData.purchase,
            serializedTransaction: responseData.serializedTransaction,
            lastValidBlockHeight: responseData.lastValidBlockHeight,
            shouldIssueNFT: responseData.shouldIssueNFT,
            nftTier: responseData.nftTier,
            nft: responseData.nft
        }, { status: 200 });
    } catch (error) {
        console.error("Error purchasing tokens:", error);
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
        }, { status: 500 });
    }
}