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

        const backendUrl = process.env.BACKEND_API_URL;
        const verificationResponse = await fetch(`${backendUrl}/presale/whitelist/verification`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        // Handle response issues
        if (!verificationResponse.ok) {
            let errorMessage = 'Failed to verify whitelist status';
            try {
                const errorData = await verificationResponse.json();
                errorMessage = errorData.error || errorMessage;
            } catch (e) {
                console.error('Error parsing error response:', e);
            }
            
            return NextResponse.json({
                error: errorMessage
            }, { status: verificationResponse.status });
        }

        const responseData = await verificationResponse.json();

        return NextResponse.json({
            verified: responseData.verified,
            message: responseData.message
        }, { status: 200 });
    } catch (error) {
        console.error("Error checking whitelist verification:", error);
        return NextResponse.json({
            error: error.message || 'Internal Server Error',
        }, { status: 500 });
    }
}