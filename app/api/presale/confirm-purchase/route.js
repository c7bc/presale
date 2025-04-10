import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { token, txId } = await request.json();

        if (!token) {
            return NextResponse.json({
                error: 'Authentication token is required'
            }, {
                status: 401
            });
        }

        if (!txId) {
            return NextResponse.json({
                error: 'Transaction ID is required'
            }, {
                status: 400
            });
        }

        const backendUrl = process.env.BACKEND_API_URL;
        const confirmResponse = await fetch(`${backendUrl}/presale/verify/${txId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        // Handle response issues
        if (!confirmResponse.ok) {
            let errorMessage = 'Failed to confirm transaction';
            try {
                const errorData = await confirmResponse.json();
                errorMessage = errorData.error || errorMessage;
            } catch (e) {
                console.error('Error parsing error response:', e);
            }
            
            return NextResponse.json({
                error: errorMessage
            }, { status: confirmResponse.status });
        }

        const responseData = await confirmResponse.json();

        return NextResponse.json({
            success: true,
            transaction: responseData.transaction,
            status: responseData.success ? 'completed' : 'failed',
            message: responseData.message
        }, { status: 200 });
    } catch (error) {
        console.error("Error confirming presale transaction:", error);
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
        }, { status: 500 });
    }
}