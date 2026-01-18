import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const wish = searchParams.get('wish') || 'Stay Based. Stay Optimistic.';

    return new ImageResponse(
        (
            <div
                style={{
                    display: 'flex',
                    height: '100%',
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    backgroundImage: 'linear-gradient(to bottom, #0052FF, #0033CC)',
                    color: 'white',
                    fontFamily: 'sans-serif',
                    textAlign: 'center',
                    padding: '40px',
                }}
            >
                <div style={{ fontSize: 60, fontWeight: 'bold', marginBottom: 20 }}>🔵 BASED WISH</div>
                <div style={{ fontSize: 40, fontStyle: 'italic' }}>"{wish}"</div>
                <div style={{ fontSize: 20, marginTop: 40, opacity: 0.8 }}>Based Wishes</div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        },
    );
}
