import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const backendUrl = process.env.BACKEND_API_URL;
        const statusResponse = await fetch(`${backendUrl}/presale/status`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
        });

        // Handle response issues
        if (!statusResponse.ok) {
            let errorMessage = 'Failed to get presale status';
            try {
                const errorData = await statusResponse.json();
                errorMessage = errorData.error || errorMessage;
            } catch (e) {
                console.error('Error parsing error response:', e);
            }
            
            return NextResponse.json({
                error: errorMessage
            }, { status: statusResponse.status });
        }

        const responseData = await statusResponse.json();

        return NextResponse.json({
            isActive: responseData.isActive,
            currentPhase: responseData.currentPhase,
            allPhases: responseData.allPhases,
            tokenPrices: responseData.tokenPrices
        }, { status: 200 });
    } catch (error) {
        console.error("Error getting presale status:", error, request);
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
        }, { status: 500 });
    }
}