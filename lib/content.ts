// Editable brand copy. Preview studies are NOT client projects.
export const business = {
  name: 'Storytelling By KlaineDavy', url: 'https://storytelling-by-klainedavy-journal.aivoremail.chatgpt.site',
  facebook: 'https://www.facebook.com/StorytellingByKlaineDavy',
  location: '', email: '', phone: '', serviceAreas: [] as string[],
  biography: '', photographerName: '', journey: '', portrait: '', previewMode: true,
  approach: 'Pay attention to the people, the surroundings, and the unscripted details. Give the wide view and the smallest gesture their own space. Let a sequence of photographs hold the feeling of a story.',
  expectations: 'Begin with a conversation about what matters to you. Talk through the setting, the pace, and the kind of photographs you hope to keep. The session details and the finished collection are agreed together before a booking is confirmed.',
};
export type Photograph = { file: string; alt: string; caption?: string; position?: string; layout?: 'wide' | 'portrait' | 'detail' };
export type Story = {
  title: string; slug: string; category: string; location?: string; date?: string;
  cover: Photograph; mobileCrop?: string; introduction: string; photographs: Photograph[];
  chapters?: { before: number; title: string; text?: string }[]; closing?: string;
  credits?: string; quotation?: { text: string; attribution: string };
  featured: boolean; status: 'draft' | 'published'; sample: boolean;
  seo: { title: string; description: string };
};
export const stories: Story[] = [
  {
    title: 'Gian & Kath',
    slug: 'gian-kath',
    category: 'Stories',
    cover: { file: 'gian-kath.svg', alt: 'Gian and Kath holding hands beneath a white archway on their wedding day', position: 'center' },
    introduction: 'Gian & Kath. More photographs and story details will be added soon.',
    photographs: [{ file: 'gian-kath.svg', alt: 'Gian and Kath in wedding attire beneath a white archway', layout: 'portrait' }],
    featured: true,
    status: 'published',
    sample: false,
    seo: {
      title: 'Gian & Kath',
      description: 'Explore Gian & Kath in the Storytelling By KlaineDavy journal.',
    },
  },
{"sample":false,"slug":"abi-riza","category":"Stories","photographs":[{"layout":"wide","alt":"Abi & Riza wedding photograph","file":"abi-riza.svg"}],"status":"published","featured":false,"introduction":"Abi & Riza. More photographs and story details will be added soon.","seo":{"description":"Explore Abi & Riza in the Storytelling By KlaineDavy journal.","title":"Abi & Riza"},"cover":{"layout":"wide","alt":"Abi & Riza wedding photograph","file":"abi-riza.svg"},"title":"Abi & Riza"},
{"sample":false,"slug":"bon-sarah","category":"Stories","photographs":[{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah.svg"},{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah1.svg"}],"status":"published","featured":false,"introduction":"Bon & Sarah. More photographs and story details will be added soon.","seo":{"description":"Explore Bon & Sarah in the Storytelling By KlaineDavy journal.","title":"Bon & Sarah"},"cover":{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah.svg"},"title":"Bon & Sarah"},
{"sample":false,"slug":"carlo-roselle","category":"Stories","photographs":[{"layout":"wide","alt":"Carlo & Roselle wedding photograph","file":"carlo-roselle.svg"}],"status":"published","featured":false,"introduction":"Carlo & Roselle. More photographs and story details will be added soon.","seo":{"description":"Explore Carlo & Roselle in the Storytelling By KlaineDavy journal.","title":"Carlo & Roselle"},"cover":{"layout":"wide","alt":"Carlo & Roselle wedding photograph","file":"carlo-roselle.svg"},"title":"Carlo & Roselle"},
{"sample":false,"slug":"dhenize-eejay","category":"Stories","photographs":[{"layout":"wide","alt":"Dhenize & Eejay wedding photograph","file":"dhenize-eejay.svg"}],"status":"published","featured":false,"introduction":"Dhenize & Eejay. More photographs and story details will be added soon.","seo":{"description":"Explore Dhenize & Eejay in the Storytelling By KlaineDavy journal.","title":"Dhenize & Eejay"},"cover":{"layout":"wide","alt":"Dhenize & Eejay wedding photograph","file":"dhenize-eejay.svg"},"title":"Dhenize & Eejay"},
{"sample":false,"slug":"ian-celine","category":"Stories","photographs":[{"layout":"wide","alt":"Ian & Celine wedding photograph","file":"ian-celine.svg"}],"status":"published","featured":false,"introduction":"Ian & Celine. More photographs and story details will be added soon.","seo":{"description":"Explore Ian & Celine in the Storytelling By KlaineDavy journal.","title":"Ian & Celine"},"cover":{"layout":"wide","alt":"Ian & Celine wedding photograph","file":"ian-celine.svg"},"title":"Ian & Celine"},
{"sample":false,"slug":"marvin-fara-joy","category":"Stories","photographs":[{"layout":"wide","alt":"Marvin & Fara Joy wedding photograph","file":"marvin-fara_joy.svg"}],"status":"published","featured":false,"introduction":"Marvin & Fara Joy. More photographs and story details will be added soon.","seo":{"description":"Explore Marvin & Fara Joy in the Storytelling By KlaineDavy journal.","title":"Marvin & Fara Joy"},"cover":{"layout":"wide","alt":"Marvin & Fara Joy wedding photograph","file":"marvin-fara_joy.svg"},"title":"Marvin & Fara Joy"},
{"sample":false,"slug":"mr-mrs-dimaun","category":"Stories","photographs":[{"layout":"wide","alt":"Mr. & Mrs. Dimaun wedding photograph","file":"mr_mrs_dimaun.svg"}],"status":"published","featured":false,"introduction":"Mr. & Mrs. Dimaun. More photographs and story details will be added soon.","seo":{"description":"Explore Mr. & Mrs. Dimaun in the Storytelling By KlaineDavy journal.","title":"Mr. & Mrs. Dimaun"},"cover":{"layout":"wide","alt":"Mr. & Mrs. Dimaun wedding photograph","file":"mr_mrs_dimaun.svg"},"title":"Mr. & Mrs. Dimaun"},
{"sample":false,"slug":"ralph-jayneth","category":"Stories","photographs":[{"layout":"wide","alt":"Ralph & Jayneth wedding photograph","file":"ralph-jayneth.svg"}],"status":"published","featured":false,"introduction":"Ralph & Jayneth. More photographs and story details will be added soon.","seo":{"description":"Explore Ralph & Jayneth in the Storytelling By KlaineDavy journal.","title":"Ralph & Jayneth"},"cover":{"layout":"wide","alt":"Ralph & Jayneth wedding photograph","file":"ralph-jayneth.svg"},"title":"Ralph & Jayneth"},
];
export const publishedStories = stories.filter(story => story.status === 'published');
export const imagePath = (file: string, size: 'small' | 'large' = 'large') => file.endsWith('.svg') ? `/images/${file}` : `/images/${file}${size === 'small' ? '-640' : ''}.webp`;

// Homepage full-width journal feature. Use an authorized MP4 path to enable the video player.
// Leave videoSrc empty to show the photograph. Keep a descriptive alt and subject crop.
export const journalFeature = {
  image: { file: 'landscape', alt: 'A couple surrounded by tall forest trees', position: '64% 50%' },
  videoSrc: '/media/journal-romance.mp4',
};

// Replace preview images and approach notes with authorized profiles when supplied.
export const behindLens = {
  videoSrc: '', // Optional local MP4 path; the visitor starts playback using the video controls.
  slides: [
    { title: 'It begins with listening.', label: '01 / A human connection', text: 'What matters to you? Who do you want close? The approach begins with a conversation about the people, places, and little things you hope to remember.', image: { file: 'couple', alt: 'A couple facing each other beneath a veil', position: '60% 50%' } },
    { title: 'Room for the unscripted.', label: '02 / A thoughtful eye', text: 'A familiar hand. An unexpected laugh. A moment of stillness. Make room for the small gestures that give a photographic story its own rhythm.', image: { file: 'hands', alt: 'A hand brushing through tall grass', position: '50% 50%' } },
    { title: 'The whole feeling.', label: '03 / A way of seeing', text: 'Move between the wide view and the quiet detail. Let a sequence of photographs hold the atmosphere, the surroundings, and the feeling of being there.', image: { file: 'landscape', alt: 'A couple surrounded by tall forest trees', position: '65% 50%' } },
  ],
};









