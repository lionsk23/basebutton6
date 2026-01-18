import { getFrameMetadata } from '@coinbase/onchainkit/frame';
import type { Metadata } from 'next';
import LandingPage from './components/LandingPage';

const frameMetadata = getFrameMetadata({
    buttons: [
        {
            label: 'Get Wish 🔮',
        },
    ],
    image: {
        src: 'https://basebutton6.vercel.app/hero.png',
        aspectRatio: '1:1',
    },
    postUrl: 'https://basebutton6.vercel.app/api/frame',
});

export const metadata: Metadata = {
    title: 'Based Wishes',
    description: 'Daily dose of optimism on Base.',
    openGraph: {
        title: 'Based Wishes',
        description: 'Get a daily dose of on-chain positivity.',
        images: ['https://basebutton6.vercel.app/hero.png'],
    },
    other: {
        ...frameMetadata,
    },
};

export default function Page() {
    return <LandingPage />;
}
