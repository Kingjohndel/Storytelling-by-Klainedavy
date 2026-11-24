// Editable brand copy. Preview studies are NOT client projects.
export const business = {
  name: 'Storytelling By KlaineDavy', url: 'https://storytelling-by-klainedavy-journal.aivoremail.chatgpt.site',
  facebook: 'https://www.facebook.com/StorytellingByKlaineDavy',
  location: '', email: '', phone: '', serviceAreas: [] as string[],
  biography: '', photographerName: '', journey: '', portrait: '', previewMode: true,
  approach: 'Pay attention to the people, the surroundings, and the unscripted details. Give the wide view and the smallest gesture their own space. Let a sequence of photographs hold the feeling of a story.',
  expectations: 'Begin with a conversation about what matters to you. Talk through the setting, the pace, and the kind of photographs you hope to keep. The session details and the finished collection are agreed together before a booking is confirmed.',
};
export type Photograph = { file: string; alt: string; caption?: string; position?: string; layout?: 'wide' | 'portrait' | 'detail' | 'paired' };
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
    category: 'Wedding',
    cover: { file: 'gian-kath.svg', alt: 'Gian and Kath holding hands beneath a white archway on their wedding day', position: 'center' },
    introduction: 'Gian & Kath. A wedding story, told in photographs.',
    photographs: [
      {
            "file": "gian-kath/gian-kath10.svg",
            "alt": "Wedding accessories, flowers, rings and a card bearing Gian and Kath’s names",
            "layout": "detail"
      },
      {
            "file": "gian-kath/gian-kath15.svg",
            "alt": "Kath smiling during her wedding preparations",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath16.svg",
            "alt": "Kath smiling in a white robe in the garden",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath13.svg",
            "alt": "Gian in his blue suit on a garden bridge",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath14.svg",
            "alt": "Kath seated in a white chair holding her bouquet",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath20.svg",
            "alt": "Gian adjusting his blue suit beside a brick wall",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath17.svg",
            "alt": "Kath standing on a bridge surrounded by greenery",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath11.svg",
            "alt": "Gian standing with his wedding party in the garden",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath12.svg",
            "alt": "Kath laughing with her wedding party in pink floral dresses",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath18.svg",
            "alt": "Kath and her wedding party in pink floral dresses",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath19.svg",
            "alt": "Kath smiling with her wedding party outside the building",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath21.svg",
            "alt": "Gian laughing with his wedding party beneath the trees",
            "layout": "wide"
      },
      {
            "file": "gian-kath/gian-kath22.svg",
            "alt": "Gian and Kath with their wedding party in the garden",
            "layout": "wide"
      },
      {
            "file": "gian-kath/gian-kath2.svg",
            "alt": "Gian and Kath looking back along the garden path",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath9.svg",
            "alt": "Gian and Kath standing together outside a green doorway",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath6.svg",
            "alt": "Gian and Kath beneath a tall white architectural arch",
            "layout": "wide"
      },
      {
            "file": "gian-kath/gian-kath3.svg",
            "alt": "Gian and Kath walking across the garden lawn",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath4.svg",
            "alt": "Gian and Kath beside the white arches and manicured hedge",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath5.svg",
            "alt": "Gian and Kath together in a landscaped garden",
            "layout": "wide"
      },
      {
            "file": "gian-kath/gian-kath7.svg",
            "alt": "A two-photograph composition of Gian and Kath around the white archway",
            "layout": "wide"
      },
      {
            "file": "gian-kath/gian-kath8.svg",
            "alt": "A wedding portrait and a playful close-up of Gian and Kath",
            "layout": "wide"
      },
      {
            "file": "gian-kath/gian-kath1.svg",
            "alt": "Gian and Kath raising their hands together beneath a blue sky",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath26.svg",
            "alt": "Gian holding Kath’s hand close to his face",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath24.svg",
            "alt": "A black-and-white portrait of Gian and Kath kissing under an umbrella",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath25.svg",
            "alt": "Gian and Kath smiling together under an umbrella",
            "layout": "portrait"
      },
      {
            "file": "gian-kath/gian-kath23.svg",
            "alt": "Kath beneath a translucent umbrella with pink details",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath27.svg",
            "alt": "Gian and Kath sharing a kiss in the garden",
            "layout": "paired"
      },
      {
            "file": "gian-kath/gian-kath28.svg",
            "alt": "Gian and Kath beneath an umbrella beside the white church and tall spire",
            "layout": "portrait"
      },
      {
            "file": "gian-kath.svg",
            "alt": "Gian and Kath holding hands beneath a white wedding archway",
            "layout": "portrait"
      }
],
    featured: true,
    status: 'published',
    sample: false,
    seo: {
      title: 'Gian & Kath',
      description: 'Explore Gian & Kath in the Storytelling By KlaineDavy journal.',
    },
  },
{"sample":false,"slug":"abi-riza","category":"Wedding","photographs":[{"layout":"wide","alt":"Abi & Riza wedding photograph","file":"abi-riza.svg"}],"status":"published","featured":false,"introduction":"Abi & Riza. More photographs and story details will be added soon.","seo":{"description":"Explore Abi & Riza in the Storytelling By KlaineDavy journal.","title":"Abi & Riza"},"cover":{"layout":"wide","alt":"Abi & Riza wedding photograph","file":"abi-riza.svg"},"title":"Abi & Riza"},
{"sample":false,"slug":"bon-sarah","category":"Prenup","photographs":[{"file":"bon-sarah/bon-sarah8.svg","alt":"Invitations, shoes, sunglasses and jewelry — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah12.svg","alt":"Shoes, sunglasses, fragrance, watch and boutonniere — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah18.svg","alt":"Sarah smiling during preparations — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah21.svg","alt":"Sarah posing in soft garden light — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah25.svg","alt":"A close portrait of Sarah wearing an earring — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah24.svg","alt":"Sarah seated with a bouquet — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah23.svg","alt":"Bon seated in a leather chair — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah29.svg","alt":"Bon adjusting his gray suit — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah31.svg","alt":"A thoughtful close portrait of Bon — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah22.svg","alt":"Bon leaning against a garden railing — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah26.svg","alt":"Sarah framed by lush green leaves — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah7.svg","alt":"Sarah holding a white parasol in the garden — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah27.svg","alt":"Sarah with a white parasol beneath flowering branches — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah28.svg","alt":"Sarah holding a flower beside her face — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah32.svg","alt":"Sarah and her friends holding bouquets — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah33.svg","alt":"Sarah laughing with her friends — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah34.svg","alt":"Sarah and her friends outside carved wooden doors — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah35.svg","alt":"Sarah surrounded by friends in the garden — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah36.svg","alt":"Sarah and her friends wearing sunglasses — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah10.svg","alt":"Sarah and her friends laughing together — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah13.svg","alt":"Bon and his friends beside the pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah16.svg","alt":"Bon and his friends celebrating outdoors — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah15.svg","alt":"Bon and his friends framed by white architecture — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah17.svg","alt":"Friends lined up beside the swimming pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah19.svg","alt":"Bon and his friends in the swimming pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah20.svg","alt":"Friends celebrating in the pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah37.svg","alt":"Bon and his friends in blue and gray suits — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah38.svg","alt":"Bon adjusting his sunglasses with friends — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah39.svg","alt":"Bon and his friends celebrating outside the venue — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah30.svg","alt":"Bon seated with his hands together — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah40.svg","alt":"Sarah holding her bouquet in a white dress — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah3.svg","alt":"Bon seated in a gray suit — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah4.svg","alt":"A close portrait of Sarah — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah5.svg","alt":"Bon walking outside the venue — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah9.svg","alt":"Bon smiling beside a garden railing — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah14.svg","alt":"Two elephant sculptures facing each other — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah11.svg","alt":"Two photographs of the wedding dress and couple — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah6.svg","alt":"A collage of preparations and celebration moments — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah2.svg","alt":"A collage of Sarah, Bon and their celebration details — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah1.svg","alt":"Sarah standing beneath green foliage — Bon & Sarah","layout":"paired"},{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah.svg"},{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah1.svg"}],"status":"published","featured":false,"introduction":"Bon & Sarah. Their story, told in photographs.","seo":{"description":"Explore Bon & Sarah in the Storytelling By KlaineDavy journal.","title":"Bon & Sarah"},"cover":{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah.svg"},"title":"Bon & Sarah"},
{"sample":false,"slug":"carlo-roselle","category":"Wedding","photographs":[{"layout":"wide","alt":"Carlo & Roselle wedding photograph","file":"carlo-roselle.svg"}],"status":"published","featured":false,"introduction":"Carlo & Roselle. More photographs and story details will be added soon.","seo":{"description":"Explore Carlo & Roselle in the Storytelling By KlaineDavy journal.","title":"Carlo & Roselle"},"cover":{"layout":"wide","alt":"Carlo & Roselle wedding photograph","file":"carlo-roselle.svg"},"title":"Carlo & Roselle"},
{"sample":false,"slug":"dhenize-eejay","category":"Wedding","photographs":[{"layout":"wide","alt":"Dhenize & Eejay wedding photograph","file":"dhenize-eejay.svg"}],"status":"published","featured":false,"introduction":"Dhenize & Eejay. More photographs and story details will be added soon.","seo":{"description":"Explore Dhenize & Eejay in the Storytelling By KlaineDavy journal.","title":"Dhenize & Eejay"},"cover":{"layout":"wide","alt":"Dhenize & Eejay wedding photograph","file":"dhenize-eejay.svg"},"title":"Dhenize & Eejay"},
{"sample":false,"slug":"ian-celine","category":"Prenup","photographs":[{"layout":"wide","alt":"Ian & Celine wedding photograph","file":"ian-celine.svg"}],"status":"published","featured":false,"introduction":"Ian & Celine. More photographs and story details will be added soon.","seo":{"description":"Explore Ian & Celine in the Storytelling By KlaineDavy journal.","title":"Ian & Celine"},"cover":{"layout":"wide","alt":"Ian & Celine wedding photograph","file":"ian-celine.svg"},"title":"Ian & Celine"},
{"sample":false,"slug":"marvin-fara-joy","category":"Wedding","photographs":[{"file":"marvin-fara-joy/marvin-fara-joy6.svg","alt":"A wedding booklet among green leaves — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy8.svg","alt":"A vintage camera indoors — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy3.svg","alt":"Fara Joy beneath flowering greenery — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy7.svg","alt":"Fara Joy beside a hedge — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy17.svg","alt":"Fara Joy holding her bouquet — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy19.svg","alt":"Fara Joy smiling with her bouquet — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy4.svg","alt":"Marvin on the garden pathway — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy13.svg","alt":"Marvin walking through the garden — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy9.svg","alt":"Marvin beneath palm leaves — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy25.svg","alt":"Marvin posing beneath palm leaves — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy18.svg","alt":"Marvin beside garden steps — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy20.svg","alt":"Fara Joy and friends in pink dresses — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy26.svg","alt":"The couple with a young flower girl — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy21.svg","alt":"Fara Joy surrounded by friends — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy22.svg","alt":"Fara Joy and friends smiling — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy23.svg","alt":"Marvin and friends outdoors — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy24.svg","alt":"Marvin and friends celebrating — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy27.svg","alt":"The couple beside the officiant — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy28.svg","alt":"The couple kissing at the ceremony — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy30.svg","alt":"Marvin leaning close to Fara Joy — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy29.svg","alt":"The couple embracing before blue curtains — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy10.svg","alt":"Fara Joy in the landscaped garden — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy15.svg","alt":"Fara Joy beneath trees — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy1.svg","alt":"A collage of the couple at the garden venue — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy14.svg","alt":"The couple beside a wooden doorway — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy16.svg","alt":"The couple on a covered walkway — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy11.svg","alt":"Two photographs of the couple at the wooden venue — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy5.svg","alt":"The couple sharing cake — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy2.svg","alt":"The couple framed by greenery and wooden architecture — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy12.svg","alt":"The couple in a leafy doorway — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy31.svg","alt":"The couple holding hands in the garden doorway — Marvin & Fara Joy","layout":"wide"},{"layout":"wide","alt":"Marvin & Fara Joy wedding photograph","file":"marvin-fara_joy.svg"}],"status":"published","featured":false,"introduction":"Marvin & Fara Joy. A wedding story, told in photographs.","seo":{"description":"Explore Marvin & Fara Joy in the Storytelling By KlaineDavy journal.","title":"Marvin & Fara Joy"},"cover":{"layout":"wide","alt":"Marvin & Fara Joy wedding photograph","file":"marvin-fara_joy.svg"},"title":"Marvin & Fara Joy"},
{"sample":false,"slug":"mr-mrs-dimaun","category":"Wedding","photographs":[{"layout":"wide","alt":"Mr. & Mrs. Dimaun wedding photograph","file":"mr_mrs_dimaun.svg"}],"status":"published","featured":false,"introduction":"Mr. & Mrs. Dimaun. More photographs and story details will be added soon.","seo":{"description":"Explore Mr. & Mrs. Dimaun in the Storytelling By KlaineDavy journal.","title":"Mr. & Mrs. Dimaun"},"cover":{"layout":"wide","alt":"Mr. & Mrs. Dimaun wedding photograph","file":"mr_mrs_dimaun.svg"},"title":"Mr. & Mrs. Dimaun"},
{"sample":false,"slug":"ralph-jayneth","category":"Wedding","photographs":[{"file":"ralph-jayneth/ralph-jayneth1.svg","alt":"A collage of bridal accessories and the couple — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth5.svg","alt":"Flowers, bridal shoes, rings and heart-shaped sunglasses — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth7.svg","alt":"Shoes, watch, fragrance and boutonniere — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth9.svg","alt":"Jayneth and her friends in colorful robes — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth10.svg","alt":"Jayneth and her friends posing in sunglasses — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth11.svg","alt":"Friends gathered around Jayneth wearing sunglasses — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth12.svg","alt":"Jayneth and her friends smiling together — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth8.svg","alt":"Ralph and his friends before getting dressed — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth13.svg","alt":"Ralph and his friends huddled beside the pool — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth14.svg","alt":"Ralph and his friends standing on a balcony — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth15.svg","alt":"Jayneth and her friends gathered on a balcony — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth17.svg","alt":"Jayneth standing beside a balcony railing — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth18.svg","alt":"Ralph on a wooden staircase — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth16.svg","alt":"Jayneth holding her bouquet by a bright window — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth19.svg","alt":"Ralph and his friends lined up beside the pool — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth20.svg","alt":"Ralph and his friends in coordinated suits — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth21.svg","alt":"Friends exchanging smiles across a balcony — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth22.svg","alt":"The wedding party gathered across two levels — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth23.svg","alt":"The wedding party celebrating beside the pool — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth24.svg","alt":"The couple with family members indoors — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth6.svg","alt":"The couple beneath a stone archway — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth25.svg","alt":"Jayneth with family members and bouquets — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth26.svg","alt":"Ralph kissing Jayneth on the cheek — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth27.svg","alt":"Jayneth looking out from the wedding car — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth28.svg","alt":"Jayneth framed by the open church doors — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth2.svg","alt":"Ralph and Jayneth walking beneath raised hands in the church aisle — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth31.svg","alt":"The couple walking through a joyful church aisle — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth4.svg","alt":"The couple standing together inside the church — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth29.svg","alt":"Jayneth and her veil before the altar — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth30.svg","alt":"Ralph and Jayneth holding her bouquet before the altar — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth3.svg","alt":"Ralph and Jayneth embracing between the church pews — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth32.svg","alt":"The couple celebrating with friends inside the church — Ralph & Jayneth","layout":"wide"},{"layout":"wide","alt":"Ralph & Jayneth wedding photograph","file":"ralph-jayneth.svg"}],"status":"published","featured":false,"introduction":"Ralph & Jayneth. A wedding story, told in photographs.","seo":{"description":"Explore Ralph & Jayneth in the Storytelling By KlaineDavy journal.","title":"Ralph & Jayneth"},"cover":{"layout":"wide","alt":"Ralph & Jayneth wedding photograph","file":"ralph-jayneth.svg"},"title":"Ralph & Jayneth"},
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
    { title: 'It begins with listening.', label: '01 / A human connection', text: 'What matters to you? Who do you want close? The approach begins with a conversation about the people, places, and little things you hope to remember.', image: { file: 'marvin-fara-joy/marvin-fara-joy30.svg', alt: 'Marvin leaning close to Fara Joy', caption: 'Marvin & Fara Joy' } },
    { title: 'Room for the unscripted.', label: '02 / A thoughtful eye', text: 'A familiar hand. An unexpected laugh. A moment of stillness. Make room for the small gestures that give a photographic story its own rhythm.', image: { file: 'bon-sarah/bon-sarah33.svg', alt: 'Sarah laughing with her friends', caption: 'Bon & Sarah' } },
    { title: 'The whole feeling.', label: '03 / A way of seeing', text: 'Move between the wide view and the quiet detail. Let a sequence of photographs hold the atmosphere, the surroundings, and the feeling of being there.', image: { file: 'marvin-fara-joy/marvin-fara-joy31.svg', alt: 'Marvin and Fara Joy holding hands in the garden doorway', caption: 'Marvin & Fara Joy' } },
  ],
};









