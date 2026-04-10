import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart upload ',
        desc: 'Dreag and drop your media, or connect your cloud storage for seamless access to your assets.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant creation',
        desc: 'Optimized models deliver output in seconds, ready for social formats and designed to perform.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video synthesis',
        desc: 'Generate new videos from your media, or create variations to keep your content fresh and engaging.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '$10',
        desc: 'try the plateform at no cost',
        credits: 25,
        features: [
            '25 credits per month',
            'Access to basic models',
            'Standard video quality ',
            'no watermark',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'pro',
        price: '$49',
        desc: 'For creators looking to level up their content.',
        credits: 90,
        features: [
            '90 credits per month',
            'Access to advanced models',
            'High video quality ',
            'no watermark',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'ultra',
        price: '$99',
        desc: 'For power users and teams with high-volume needs.',
        credits: 300,
        features: [
            '300 credits per month',
            'FHD quality output',
            'Access to all models',
            'Marketing & growth support',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'How does the AI generation works?',
        answer: 'Our platform uses advanced machine learning models trained on a vast dataset of videos and images. When you upload your media, our AI analyzes the content and generates new videos based on your input, optimized for social formats.'
    },
    {
        question: 'Do you work with startups or only large companies?',
        answer: 'We work with startups, growing businesses and established brands. Our process is flexible and tailored to match your goals and scale.'
    },
    {
        question: 'Do i own the generated images and videos ?',
        answer: 'Yes. You retain full ownership and rights to all content generated through our platform. We do not claim any ownership over your media.'
    },
    {
        question: 'Do you offer ongoing support after launch?',
        answer: 'Yes. We offer maintenance, optimization and growth support packages to ensure your product continues to perform and evolve.'
    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "#" },
            { name: "GitHub", url: "#" }
        ]
    }
];