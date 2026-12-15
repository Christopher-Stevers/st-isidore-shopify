import {
  DEFAULT_MARKETING_CONFIG,
  type MarketingConfig,
} from './marketingConfig';

export const FARM_FRESH_CUTS = [
  'Ribeye steaks (2 × approx. 8 oz)',
  'Round steaks (2 × approx. 16 oz)',
  'Beef burgers: 2 lb',
  'Stew beef: 2 lb',
  'Beef roast: 2 lb',
  'Pork sausage: 3 lb',
  'Smoked pork chops (3 × approx. 0.75 lb)',
  'Pork shoulder roast: 3 lb',
  'Bacon: 1 lb',
  'Shank bones: 0.5 lb',
];

export function farmFreshOfferConfig(
  handle: string,
): MarketingConfig | undefined {
  if (handle !== 'farm-fresh-sampler') return undefined;
  return {
    ...DEFAULT_MARKETING_CONFIG,
    sections: ['hero', 'cuts', 'delivery', 'howItWorks', 'faq', 'story'].map(
      (id, position) => ({id, position, enabled: true}),
    ),
    hero: {
      title: 'Farm Fresh Sampler',
      subtitle:
        'Try our beef and pork in one box. 18 lbs of steaks, roasts, smoked chops, sausage, burgers and bacon for $199. Raised here at St. Isidore Ranch.',
      ctaText: 'Get your sampler',
      bullets: [
        '18 lb of beef and pork',
        'Raised on our ranch',
        'Vacuum-sealed and frozen',
      ],
    },
    cuts: {
      title: 'Your sampler includes',
      items: FARM_FRESH_CUTS,
      showImages: true,
    },
    delivery: {
      title: 'How delivery works',
      content:
        'Your meat comes vacuum-sealed and frozen. Indie Food delivers on Thursdays or Fridays, depending on where you live. They’ll send you an ETA on Wednesday before your delivery.',
    },
    howItWorks: {
      title: 'How ordering works',
      steps: [
        {
          icon: 'shopping-cart',
          title: 'Place your order',
          description: 'Order your sampler for $199 CAD.',
        },
        {
          icon: 'package',
          title: 'Watch for your ETA',
          description:
            'Indie Food sends your estimated arrival time on Wednesday before delivery.',
        },
        {
          icon: 'truck',
          title: 'Get your delivery',
          description:
            'Your box arrives on Thursday or Friday, depending on where you live.',
        },
      ],
    },
    faq: {
      enabled: true,
      title: 'Questions about your sampler',
      items: [
        {
          question: 'How much is in the box?',
          answer: 'About 18.75 lbs in total. The cut weights are approximate.',
        },
        {
          question: 'Are the pork chops smoked?',
          answer: 'Yes. This sampler includes smoked pork chops.',
        },
        {
          question: 'How should I store my order?',
          answer:
            'The cuts are vacuum-sealed and frozen. Transfer them to your freezer when they arrive and thaw what you need in the refrigerator.',
        },
        {
          question: 'When will it arrive?',
          answer:
            'Indie Food delivers on Thursday or Friday, depending on your location, and sends your estimated arrival time on Wednesday before delivery.',
        },
      ],
    },
    story: {
      enabled: true,
      title: 'Try our beef and pork',
      content:
        '<p>We have pork available again, alongside our grass-fed beef. This box is a good way to try both without buying a half pig or a side of beef.</p><p>Our cattle live on pasture, and the pork comes from our certified organic pigs.</p>',
    },
    claims: {enabled: false},
    testimonials: {enabled: false},
    whyChooseUs: {enabled: false},
  };
}
