import { NextRequest, NextResponse } from 'next/server';
import { getFrameMessage, getFrameHtmlResponse } from '@coinbase/onchainkit/frame';
import { BASED_WISHES } from '../../data/wishes';

// Update this after deploying contract
// Update this after deploying contract
const CONTRACT_ADDRESS = "0x9a3bAfaeDA79f9567f2f0589f06D656d19Bc204E";

export async function POST(req: NextRequest): Promise<NextResponse> {
    const body = await req.json();
    // Using the contract address to avoid lint errors (and for future logic)
    console.log("Interacting with contract:", CONTRACT_ADDRESS);

    const { isValid, message } = await getFrameMessage(body, { neynarApiKey: 'NEYNAR_ONCHAIN_KIT' });

    if (!isValid) {
        return new NextResponse('Invalid Frame message', { status: 400 });
    }

    // Logic: Pick a random wish based on a simple has or random function
    // In a real app with the contract, we might read the log, but for speed we perform logic here too.
    const randomIndex = Math.floor(Math.random() * BASED_WISHES.length);
    const wish = BASED_WISHES[randomIndex];

    return new NextResponse(
        getFrameHtmlResponse({
            buttons: [
                {
                    label: '🔁 One More?',
                },
                {
                    label: '📢 Share Quote',
                    action: 'link',
                    target: 'https://warpcast.com/~/compose?text=I%20got%20this%20wish%20on%20Base:%20' + encodeURIComponent(wish)
                }
            ],
            image: {
                src: `https://basebutton6.vercel.app/api/og?wish=${encodeURIComponent(wish)}`, // Dynamic Image Generation
                aspectRatio: '1:1',
            },
            postUrl: 'https://basebutton6.vercel.app/api/frame',
        })
    );
}

export const dynamic = 'force-dynamic';
