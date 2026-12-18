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
  film?: string;
  cover: Photograph; mobileCrop?: string; introduction: string; photographs: Photograph[];
  chapters?: { before: number; title: string; text?: string }[]; closing?: string;
  credits?: string; quotation?: { text: string; attribution: string };
  featured: boolean; status: 'draft' | 'published'; sample: boolean;
  seo: { title: string; description: string };
};
export const stories: Story[] = [
{
  "title": "Ezer & Fallen",
  "slug": "ezer-fallen",
  "category": "Wedding",
  "cover": {
    "file": "ezer-fallen/cover",
    "alt": "Ezer & Fallen wedding cover, with their portrait framed by the garden ceremony flowers",
    "position": "center"
  },
  "introduction": "Ezer & Fallen. A wedding story, told in photographs.",
  "photographs": [
    {
      "file": "ezer-fallen/photo-01",
      "alt": "Fallen and her friends smiling together before the wedding — Ezer & Fallen",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-02",
      "alt": "Fallen celebrating with her friends in the garden — Ezer & Fallen",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-03",
      "alt": "An aerial view of the garden ceremony seating — Ezer & Fallen",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-04",
      "alt": "Fallen holding her bouquet beneath the floral arch — Ezer & Fallen",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-05",
      "alt": "Ezer walking through the garden with his wedding party — Ezer & Fallen",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-06",
      "alt": "A bridal portrait and the lace details of Fallen’s dress — Ezer & Fallen",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-07",
      "alt": "Fallen smiling beside the ivory curtains with her bouquet — Ezer & Fallen",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-08",
      "alt": "Fallen beneath the white floral ceremony arch — Ezer & Fallen",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-09",
      "alt": "Fallen laughing with friends during preparations — Ezer & Fallen",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-10",
      "alt": "Bridal portrait, wedding rings and lace in a wedding collage — Ezer & Fallen",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-11",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 11",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-12",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 12",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-13",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 13",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-14",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 14",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-15",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 15",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-16",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 16",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-17",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 17",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-18",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 18",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-19",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 19",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-20",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 20",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-21",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 21",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-22",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 22",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-23",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 23",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-24",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 24",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-25",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 25",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-26",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 26",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-27",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 27",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-28",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 28",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-29",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 29",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-30",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 30",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-31",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 31",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-32",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 32",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-33",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 33",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-34",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 34",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-35",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 35",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-36",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 36",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-37",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 37",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-38",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 38",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-39",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 39",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-40",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 40",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-41",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 41",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-42",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 42",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-43",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 43",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-44",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 44",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-45",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 45",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-46",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 46",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-47",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 47",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-48",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 48",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-49",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 49",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-50",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 50",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-51",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 51",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-52",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 52",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-53",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 53",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-54",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 54",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-55",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 55",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-56",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 56",
      "layout": "portrait"
    },
    {
      "file": "ezer-fallen/photo-57",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 57",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-58",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 58",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-59",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 59",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-60",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 60",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-61",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 61",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-62",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 62",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-63",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 63",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-64",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 64",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-65",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 65",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-66",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 66",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-67",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 67",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-68",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 68",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-69",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 69",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-70",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 70",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-71",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 71",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-72",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 72",
      "layout": "paired"
    },
    {
      "file": "ezer-fallen/photo-73",
      "alt": "A moment from Ezer & Fallen’s wedding celebration — Ezer & Fallen, photograph 73",
      "layout": "paired"
    }
  ],
  "featured": false,
  "status": "published",
  "sample": false,
  "seo": {
    "title": "Ezer & Fallen",
    "description": "Explore Ezer & Fallen’s wedding photographs in the Storytelling By KlaineDavy journal."
  }
},
  {
    title: 'Gian & Kath',
    slug: 'gian-kath',
    film: 'gian-kath-1080p',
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
{"sample":false,"slug":"abi-riza","film":"abi-riza-1080p","category":"Wedding","photographs":[{"file":"abi-riza/abi-riza-001.svg","alt":"Abi & Riza wedding photograph 1","layout":"wide"},{"file":"abi-riza/abi-riza-002.svg","alt":"Abi & Riza wedding photograph 2","layout":"wide"},{"file":"abi-riza/abi-riza-003.svg","alt":"Abi & Riza wedding photograph 3","layout":"wide"},{"file":"abi-riza/abi-riza-004.svg","alt":"Abi & Riza wedding photograph 4","layout":"wide"},{"file":"abi-riza/abi-riza-005.svg","alt":"Abi & Riza wedding photograph 5","layout":"paired"},{"file":"abi-riza/abi-riza-006.svg","alt":"Abi & Riza wedding photograph 6","layout":"paired"},{"file":"abi-riza/abi-riza-007.svg","alt":"Abi & Riza wedding photograph 7","layout":"wide"},{"file":"abi-riza/abi-riza-008.svg","alt":"Abi & Riza wedding photograph 8","layout":"wide"},{"file":"abi-riza/abi-riza-009.svg","alt":"Abi & Riza wedding photograph 9","layout":"wide"},{"file":"abi-riza/abi-riza-010.svg","alt":"Abi & Riza wedding photograph 10","layout":"wide"},{"file":"abi-riza/abi-riza-011.svg","alt":"Abi & Riza wedding photograph 11","layout":"wide"},{"file":"abi-riza/abi-riza-012.svg","alt":"Abi & Riza wedding photograph 12","layout":"wide"},{"file":"abi-riza/abi-riza-013.svg","alt":"Abi & Riza wedding photograph 13","layout":"wide"},{"file":"abi-riza/abi-riza-014.svg","alt":"Abi & Riza wedding photograph 14","layout":"wide"},{"file":"abi-riza/abi-riza-015.svg","alt":"Abi & Riza wedding photograph 15","layout":"paired"},{"file":"abi-riza/abi-riza-016.svg","alt":"Abi & Riza wedding photograph 16","layout":"wide"},{"file":"abi-riza/abi-riza-017.svg","alt":"Abi & Riza wedding photograph 17","layout":"wide"},{"file":"abi-riza/abi-riza-018.svg","alt":"Abi & Riza wedding photograph 18","layout":"paired"},{"file":"abi-riza/abi-riza-019.svg","alt":"Abi & Riza wedding photograph 19","layout":"wide"},{"file":"abi-riza/abi-riza-020.svg","alt":"Abi & Riza wedding photograph 20","layout":"paired"},{"file":"abi-riza/abi-riza-021.svg","alt":"Abi & Riza wedding photograph 21","layout":"paired"},{"file":"abi-riza/abi-riza-022.svg","alt":"Abi & Riza wedding photograph 22","layout":"wide"},{"file":"abi-riza/abi-riza-023.svg","alt":"Abi & Riza wedding photograph 23","layout":"wide"},{"file":"abi-riza/abi-riza-024.svg","alt":"Abi & Riza wedding photograph 24","layout":"wide"},{"file":"abi-riza/abi-riza-025.svg","alt":"Abi & Riza wedding photograph 25","layout":"wide"},{"file":"abi-riza/abi-riza-026.svg","alt":"Abi & Riza wedding photograph 26","layout":"paired"},{"file":"abi-riza/abi-riza-027.svg","alt":"Abi & Riza wedding photograph 27","layout":"wide"},{"file":"abi-riza/abi-riza-028.svg","alt":"Abi & Riza wedding photograph 28","layout":"paired"},{"file":"abi-riza/abi-riza-029.svg","alt":"Abi & Riza wedding photograph 29","layout":"paired"},{"file":"abi-riza/abi-riza-030.svg","alt":"Abi & Riza wedding photograph 30","layout":"wide"},{"file":"abi-riza/abi-riza-031.svg","alt":"Abi & Riza wedding photograph 31","layout":"wide"},{"file":"abi-riza/abi-riza-032.svg","alt":"Abi & Riza wedding photograph 32","layout":"paired"},{"file":"abi-riza/abi-riza-033.svg","alt":"Abi & Riza wedding photograph 33","layout":"wide"},{"file":"abi-riza/abi-riza-034.svg","alt":"Abi & Riza wedding photograph 34","layout":"paired"},{"file":"abi-riza/abi-riza-035.svg","alt":"Abi & Riza wedding photograph 35","layout":"wide"},{"file":"abi-riza/abi-riza-036.svg","alt":"Abi & Riza wedding photograph 36","layout":"paired"},{"file":"abi-riza/abi-riza-037.svg","alt":"Abi & Riza wedding photograph 37","layout":"wide"},{"file":"abi-riza/abi-riza-038.svg","alt":"Abi & Riza wedding photograph 38","layout":"wide"},{"file":"abi-riza/abi-riza-039.svg","alt":"Abi & Riza wedding photograph 39","layout":"wide"},{"file":"abi-riza/abi-riza-040.svg","alt":"Abi & Riza wedding photograph 40","layout":"wide"},{"file":"abi-riza/abi-riza-041.svg","alt":"Abi & Riza wedding photograph 41","layout":"paired"},{"file":"abi-riza/abi-riza-042.svg","alt":"Abi & Riza wedding photograph 42","layout":"paired"},{"file":"abi-riza/abi-riza-043.svg","alt":"Abi & Riza wedding photograph 43","layout":"wide"},{"file":"abi-riza/abi-riza-044.svg","alt":"Abi & Riza wedding photograph 44","layout":"wide"},{"file":"abi-riza/abi-riza-045.svg","alt":"Abi & Riza wedding photograph 45","layout":"wide"},{"file":"abi-riza/abi-riza-046.svg","alt":"Abi & Riza wedding photograph 46","layout":"paired"},{"file":"abi-riza/abi-riza-047.svg","alt":"Abi & Riza wedding photograph 47","layout":"wide"},{"file":"abi-riza/abi-riza-048.svg","alt":"Abi & Riza wedding photograph 48","layout":"wide"},{"file":"abi-riza/abi-riza-049.svg","alt":"Abi & Riza wedding photograph 49","layout":"wide"},{"file":"abi-riza/abi-riza-050.svg","alt":"Abi & Riza wedding photograph 50","layout":"wide"},{"file":"abi-riza/abi-riza-051.svg","alt":"Abi & Riza wedding photograph 51","layout":"wide"},{"file":"abi-riza/abi-riza-052.svg","alt":"Abi & Riza wedding photograph 52","layout":"wide"},{"file":"abi-riza/abi-riza-053.svg","alt":"Abi & Riza wedding photograph 53","layout":"wide"},{"file":"abi-riza/abi-riza-054.svg","alt":"Abi & Riza wedding photograph 54","layout":"wide"},{"file":"abi-riza/abi-riza-055.svg","alt":"Abi & Riza wedding photograph 55","layout":"paired"},{"file":"abi-riza/abi-riza-056.svg","alt":"Abi & Riza wedding photograph 56","layout":"wide"},{"file":"abi-riza/abi-riza-057.svg","alt":"Abi & Riza wedding photograph 57","layout":"wide"},{"file":"abi-riza/abi-riza-058.svg","alt":"Abi & Riza wedding photograph 58","layout":"paired"}],"status":"published","featured":false,"introduction":"Abi & Riza. Their story, told in photographs.","seo":{"description":"Explore Abi & Riza in the Storytelling By KlaineDavy journal.","title":"Abi & Riza"},"cover":{"layout":"wide","alt":"Abi & Riza wedding photograph","file":"abi-riza.svg"},"title":"Abi & Riza"},
{"sample":false,"slug":"bon-sarah","film":"bon-sarah-1080p","category":"Prenup","photographs":[{"file":"bon-sarah/bon-sarah8.svg","alt":"Invitations, shoes, sunglasses and jewelry — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah12.svg","alt":"Shoes, sunglasses, fragrance, watch and boutonniere — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah18.svg","alt":"Sarah smiling during preparations — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah21.svg","alt":"Sarah posing in soft garden light — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah25.svg","alt":"A close portrait of Sarah wearing an earring — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah24.svg","alt":"Sarah seated with a bouquet — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah23.svg","alt":"Bon seated in a leather chair — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah29.svg","alt":"Bon adjusting his gray suit — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah31.svg","alt":"A thoughtful close portrait of Bon — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah22.svg","alt":"Bon leaning against a garden railing — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah26.svg","alt":"Sarah framed by lush green leaves — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah7.svg","alt":"Sarah holding a white parasol in the garden — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah27.svg","alt":"Sarah with a white parasol beneath flowering branches — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah28.svg","alt":"Sarah holding a flower beside her face — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah32.svg","alt":"Sarah and her friends holding bouquets — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah33.svg","alt":"Sarah laughing with her friends — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah34.svg","alt":"Sarah and her friends outside carved wooden doors — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah35.svg","alt":"Sarah surrounded by friends in the garden — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah36.svg","alt":"Sarah and her friends wearing sunglasses — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah10.svg","alt":"Sarah and her friends laughing together — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah13.svg","alt":"Bon and his friends beside the pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah16.svg","alt":"Bon and his friends celebrating outdoors — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah15.svg","alt":"Bon and his friends framed by white architecture — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah17.svg","alt":"Friends lined up beside the swimming pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah19.svg","alt":"Bon and his friends in the swimming pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah20.svg","alt":"Friends celebrating in the pool — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah37.svg","alt":"Bon and his friends in blue and gray suits — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah38.svg","alt":"Bon adjusting his sunglasses with friends — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah39.svg","alt":"Bon and his friends celebrating outside the venue — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah30.svg","alt":"Bon seated with his hands together — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah40.svg","alt":"Sarah holding her bouquet in a white dress — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah3.svg","alt":"Bon seated in a gray suit — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah4.svg","alt":"A close portrait of Sarah — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah5.svg","alt":"Bon walking outside the venue — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah9.svg","alt":"Bon smiling beside a garden railing — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah14.svg","alt":"Two elephant sculptures facing each other — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah11.svg","alt":"Two photographs of the wedding dress and couple — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah6.svg","alt":"A collage of preparations and celebration moments — Bon & Sarah","layout":"wide"},{"file":"bon-sarah/bon-sarah2.svg","alt":"A collage of Sarah, Bon and their celebration details — Bon & Sarah","layout":"paired"},{"file":"bon-sarah/bon-sarah1.svg","alt":"Sarah standing beneath green foliage — Bon & Sarah","layout":"paired"},{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah.svg"},{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah1.svg"}],"status":"published","featured":false,"introduction":"Bon & Sarah. Their story, told in photographs.","seo":{"description":"Explore Bon & Sarah in the Storytelling By KlaineDavy journal.","title":"Bon & Sarah"},"cover":{"layout":"wide","alt":"Bon & Sarah wedding photograph","file":"bon-sarah.svg"},"title":"Bon & Sarah"},
{"sample":false,"slug":"carlo-roselle","film":"carlo-roselle-1080p","category":"Wedding","photographs":[{"file":"carlo-roselle/carlo-roselle-001.svg","alt":"Carlo & Roselle wedding photograph 1","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-002.svg","alt":"Carlo & Roselle wedding photograph 2","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-003.svg","alt":"Carlo & Roselle wedding photograph 3","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-004.svg","alt":"Carlo & Roselle wedding photograph 4","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-005.svg","alt":"Carlo & Roselle wedding photograph 5","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-006.svg","alt":"Carlo & Roselle wedding photograph 6","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-007.svg","alt":"Carlo & Roselle wedding photograph 7","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-008.svg","alt":"Carlo & Roselle wedding photograph 8","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-009.svg","alt":"Carlo & Roselle wedding photograph 9","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-010.svg","alt":"Carlo & Roselle wedding photograph 10","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-011.svg","alt":"Carlo & Roselle wedding photograph 11","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-012.svg","alt":"Carlo & Roselle wedding photograph 12","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-013.svg","alt":"Carlo & Roselle wedding photograph 13","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-014.svg","alt":"Carlo & Roselle wedding photograph 14","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-015.svg","alt":"Carlo & Roselle wedding photograph 15","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-016.svg","alt":"Carlo & Roselle wedding photograph 16","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-017.svg","alt":"Carlo & Roselle wedding photograph 17","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-018.svg","alt":"Carlo & Roselle wedding photograph 18","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-019.svg","alt":"Carlo & Roselle wedding photograph 19","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-020.svg","alt":"Carlo & Roselle wedding photograph 20","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-021.svg","alt":"Carlo & Roselle wedding photograph 21","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-022.svg","alt":"Carlo & Roselle wedding photograph 22","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-023.svg","alt":"Carlo & Roselle wedding photograph 23","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-024.svg","alt":"Carlo & Roselle wedding photograph 24","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-025.svg","alt":"Carlo & Roselle wedding photograph 25","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-026.svg","alt":"Carlo & Roselle wedding photograph 26","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-027.svg","alt":"Carlo & Roselle wedding photograph 27","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-028.svg","alt":"Carlo & Roselle wedding photograph 28","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-029.svg","alt":"Carlo & Roselle wedding photograph 29","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-030.svg","alt":"Carlo & Roselle wedding photograph 30","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-031.svg","alt":"Carlo & Roselle wedding photograph 31","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-032.svg","alt":"Carlo & Roselle wedding photograph 32","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-033.svg","alt":"Carlo & Roselle wedding photograph 33","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-034.svg","alt":"Carlo & Roselle wedding photograph 34","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-035.svg","alt":"Carlo & Roselle wedding photograph 35","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-036.svg","alt":"Carlo & Roselle wedding photograph 36","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-037.svg","alt":"Carlo & Roselle wedding photograph 37","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-038.svg","alt":"Carlo & Roselle wedding photograph 38","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-039.svg","alt":"Carlo & Roselle wedding photograph 39","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-040.svg","alt":"Carlo & Roselle wedding photograph 40","layout":"paired"},{"file":"carlo-roselle/carlo-roselle-041.svg","alt":"Carlo & Roselle wedding photograph 41","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-042.svg","alt":"Carlo & Roselle wedding photograph 42","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-043.svg","alt":"Carlo & Roselle wedding photograph 43","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-044.svg","alt":"Carlo & Roselle wedding photograph 44","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-045.svg","alt":"Carlo & Roselle wedding photograph 45","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-046.svg","alt":"Carlo & Roselle wedding photograph 46","layout":"wide"},{"file":"carlo-roselle/carlo-roselle-047.svg","alt":"Carlo & Roselle wedding photograph 47","layout":"wide"}],"status":"published","featured":false,"introduction":"Carlo & Roselle. Their story, told in photographs.","seo":{"description":"Explore Carlo & Roselle in the Storytelling By KlaineDavy journal.","title":"Carlo & Roselle"},"cover":{"layout":"wide","alt":"Carlo & Roselle wedding photograph","file":"carlo-roselle.svg"},"title":"Carlo & Roselle"},
{"sample":false,"slug":"dhenize-eejay","category":"Wedding","photographs":[{"file":"dhenize-eejay/dhenize-eejay-001.svg","alt":"Dhenize & Eejay wedding photograph 1","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-002.svg","alt":"Dhenize & Eejay wedding photograph 2","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-003.svg","alt":"Dhenize & Eejay wedding photograph 3","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-004.svg","alt":"Dhenize & Eejay wedding photograph 4","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-005.svg","alt":"Dhenize & Eejay wedding photograph 5","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-006.svg","alt":"Dhenize & Eejay wedding photograph 6","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-007.svg","alt":"Dhenize & Eejay wedding photograph 7","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-008.svg","alt":"Dhenize & Eejay wedding photograph 8","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-009.svg","alt":"Dhenize & Eejay wedding photograph 9","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-010.svg","alt":"Dhenize & Eejay wedding photograph 10","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-011.svg","alt":"Dhenize & Eejay wedding photograph 11","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-012.svg","alt":"Dhenize & Eejay wedding photograph 12","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-013.svg","alt":"Dhenize & Eejay wedding photograph 13","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-014.svg","alt":"Dhenize & Eejay wedding photograph 14","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-015.svg","alt":"Dhenize & Eejay wedding photograph 15","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-016.svg","alt":"Dhenize & Eejay wedding photograph 16","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-017.svg","alt":"Dhenize & Eejay wedding photograph 17","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-018.svg","alt":"Dhenize & Eejay wedding photograph 18","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-019.svg","alt":"Dhenize & Eejay wedding photograph 19","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-020.svg","alt":"Dhenize & Eejay wedding photograph 20","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-021.svg","alt":"Dhenize & Eejay wedding photograph 21","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-022.svg","alt":"Dhenize & Eejay wedding photograph 22","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-023.svg","alt":"Dhenize & Eejay wedding photograph 23","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-024.svg","alt":"Dhenize & Eejay wedding photograph 24","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-025.svg","alt":"Dhenize & Eejay wedding photograph 25","layout":"wide"},{"file":"dhenize-eejay/dhenize-eejay-026.svg","alt":"Dhenize & Eejay wedding photograph 26","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-027.svg","alt":"Dhenize & Eejay wedding photograph 27","layout":"paired"},{"file":"dhenize-eejay/dhenize-eejay-028.svg","alt":"Dhenize & Eejay wedding photograph 28","layout":"paired"}],"status":"published","featured":false,"introduction":"Dhenize & Eejay. Their story, told in photographs.","seo":{"description":"Explore Dhenize & Eejay in the Storytelling By KlaineDavy journal.","title":"Dhenize & Eejay"},"cover":{"layout":"wide","alt":"Dhenize & Eejay wedding photograph","file":"dhenize-eejay.svg"},"title":"Dhenize & Eejay"},
{"sample":false,"slug":"ian-celine","film":"ian-celine-1080p","category":"Prenup","photographs":[{"file":"ian-celine/ian-celine-001.svg","alt":"Ian & Celine story photograph 1","layout":"wide"},{"file":"ian-celine/ian-celine-002.svg","alt":"Ian & Celine story photograph 2","layout":"wide"},{"file":"ian-celine/ian-celine-003.svg","alt":"Ian & Celine story photograph 3","layout":"wide"},{"file":"ian-celine/ian-celine-004.svg","alt":"Ian & Celine story photograph 4","layout":"wide"},{"file":"ian-celine/ian-celine-005.svg","alt":"Ian & Celine story photograph 5","layout":"wide"},{"file":"ian-celine/ian-celine-006.svg","alt":"Ian & Celine story photograph 6","layout":"wide"},{"file":"ian-celine/ian-celine-007.svg","alt":"Ian & Celine story photograph 7","layout":"wide"},{"file":"ian-celine/ian-celine-008.svg","alt":"Ian & Celine story photograph 8","layout":"wide"},{"file":"ian-celine/ian-celine-009.svg","alt":"Ian & Celine story photograph 9","layout":"wide"},{"file":"ian-celine/ian-celine-010.svg","alt":"Ian & Celine story photograph 10","layout":"wide"},{"file":"ian-celine/ian-celine-011.svg","alt":"Ian & Celine story photograph 11","layout":"wide"},{"file":"ian-celine/ian-celine-012.svg","alt":"Ian & Celine story photograph 12","layout":"wide"},{"file":"ian-celine/ian-celine-013.svg","alt":"Ian & Celine story photograph 13","layout":"wide"},{"file":"ian-celine/ian-celine-014.svg","alt":"Ian & Celine story photograph 14","layout":"wide"},{"file":"ian-celine/ian-celine-015.svg","alt":"Ian & Celine story photograph 15","layout":"wide"},{"file":"ian-celine/ian-celine-016.svg","alt":"Ian & Celine story photograph 16","layout":"wide"},{"file":"ian-celine/ian-celine-017.svg","alt":"Ian & Celine story photograph 17","layout":"wide"},{"file":"ian-celine/ian-celine-018.svg","alt":"Ian & Celine story photograph 18","layout":"wide"},{"file":"ian-celine/ian-celine-019.svg","alt":"Ian & Celine story photograph 19","layout":"wide"},{"file":"ian-celine/ian-celine-020.svg","alt":"Ian & Celine story photograph 20","layout":"wide"},{"file":"ian-celine/ian-celine-021.svg","alt":"Ian & Celine story photograph 21","layout":"wide"},{"file":"ian-celine/ian-celine-022.svg","alt":"Ian & Celine story photograph 22","layout":"paired"},{"file":"ian-celine/ian-celine-023.svg","alt":"Ian & Celine story photograph 23","layout":"wide"},{"file":"ian-celine/ian-celine-024.svg","alt":"Ian & Celine story photograph 24","layout":"paired"},{"file":"ian-celine/ian-celine-025.svg","alt":"Ian & Celine story photograph 25","layout":"wide"},{"file":"ian-celine/ian-celine-026.svg","alt":"Ian & Celine story photograph 26","layout":"paired"},{"file":"ian-celine/ian-celine-027.svg","alt":"Ian & Celine story photograph 27","layout":"paired"},{"file":"ian-celine/ian-celine-028.svg","alt":"Ian & Celine story photograph 28","layout":"wide"},{"file":"ian-celine/ian-celine-029.svg","alt":"Ian & Celine story photograph 29","layout":"wide"},{"file":"ian-celine/ian-celine-030.svg","alt":"Ian & Celine story photograph 30","layout":"wide"},{"file":"ian-celine/ian-celine-031.svg","alt":"Ian & Celine story photograph 31","layout":"wide"},{"file":"ian-celine/ian-celine-032.svg","alt":"Ian & Celine story photograph 32","layout":"wide"},{"file":"ian-celine/ian-celine-033.svg","alt":"Ian & Celine story photograph 33","layout":"wide"},{"file":"ian-celine/ian-celine-034.svg","alt":"Ian & Celine story photograph 34","layout":"paired"},{"file":"ian-celine/ian-celine-035.svg","alt":"Ian & Celine story photograph 35","layout":"wide"},{"file":"ian-celine/ian-celine-036.svg","alt":"Ian & Celine story photograph 36","layout":"wide"},{"file":"ian-celine/ian-celine-037.svg","alt":"Ian & Celine story photograph 37","layout":"wide"},{"file":"ian-celine/ian-celine-038.svg","alt":"Ian & Celine story photograph 38","layout":"wide"},{"file":"ian-celine/ian-celine-039.svg","alt":"Ian & Celine story photograph 39","layout":"wide"},{"file":"ian-celine/ian-celine-040.svg","alt":"Ian & Celine story photograph 40","layout":"wide"},{"file":"ian-celine/ian-celine-041.svg","alt":"Ian & Celine story photograph 41","layout":"wide"},{"file":"ian-celine/ian-celine-042.svg","alt":"Ian & Celine story photograph 42","layout":"paired"},{"file":"ian-celine/ian-celine-043.svg","alt":"Ian & Celine story photograph 43","layout":"wide"},{"file":"ian-celine/ian-celine-044.svg","alt":"Ian & Celine story photograph 44","layout":"paired"}],"status":"published","featured":false,"introduction":"Ian & Celine. Their story, told in photographs.","seo":{"description":"Explore Ian & Celine in the Storytelling By KlaineDavy journal.","title":"Ian & Celine"},"cover":{"layout":"wide","alt":"Ian & Celine wedding photograph","file":"ian-celine.svg"},"title":"Ian & Celine"},
{"sample":false,"slug":"marvin-fara-joy","film":"marvin-fara-joy-1080p","category":"Wedding","photographs":[{"file":"marvin-fara-joy/marvin-fara-joy6.svg","alt":"A wedding booklet among green leaves — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy8.svg","alt":"A vintage camera indoors — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy3.svg","alt":"Fara Joy beneath flowering greenery — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy7.svg","alt":"Fara Joy beside a hedge — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy17.svg","alt":"Fara Joy holding her bouquet — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy19.svg","alt":"Fara Joy smiling with her bouquet — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy4.svg","alt":"Marvin on the garden pathway — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy13.svg","alt":"Marvin walking through the garden — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy9.svg","alt":"Marvin beneath palm leaves — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy25.svg","alt":"Marvin posing beneath palm leaves — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy18.svg","alt":"Marvin beside garden steps — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy20.svg","alt":"Fara Joy and friends in pink dresses — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy26.svg","alt":"The couple with a young flower girl — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy21.svg","alt":"Fara Joy surrounded by friends — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy22.svg","alt":"Fara Joy and friends smiling — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy23.svg","alt":"Marvin and friends outdoors — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy24.svg","alt":"Marvin and friends celebrating — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy27.svg","alt":"The couple beside the officiant — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy28.svg","alt":"The couple kissing at the ceremony — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy30.svg","alt":"Marvin leaning close to Fara Joy — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy29.svg","alt":"The couple embracing before blue curtains — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy10.svg","alt":"Fara Joy in the landscaped garden — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy15.svg","alt":"Fara Joy beneath trees — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy1.svg","alt":"A collage of the couple at the garden venue — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy14.svg","alt":"The couple beside a wooden doorway — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy16.svg","alt":"The couple on a covered walkway — Marvin & Fara Joy","layout":"paired"},{"file":"marvin-fara-joy/marvin-fara-joy11.svg","alt":"Two photographs of the couple at the wooden venue — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy5.svg","alt":"The couple sharing cake — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy2.svg","alt":"The couple framed by greenery and wooden architecture — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy12.svg","alt":"The couple in a leafy doorway — Marvin & Fara Joy","layout":"wide"},{"file":"marvin-fara-joy/marvin-fara-joy31.svg","alt":"The couple holding hands in the garden doorway — Marvin & Fara Joy","layout":"wide"},{"layout":"wide","alt":"Marvin & Fara Joy wedding photograph","file":"marvin-fara_joy.svg"}],"status":"published","featured":false,"introduction":"Marvin & Fara Joy. A wedding story, told in photographs.","seo":{"description":"Explore Marvin & Fara Joy in the Storytelling By KlaineDavy journal.","title":"Marvin & Fara Joy"},"cover":{"layout":"wide","alt":"Marvin & Fara Joy wedding photograph","file":"marvin-fara_joy.svg"},"title":"Marvin & Fara Joy"},
{"sample":false,"slug":"mr-mrs-dimaun","film":"mr-abel-mrs-mylene-1080p","category":"Wedding","photographs":[{"file":"mr-mrs-dimaun/mr-mrs-dimaun-001.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 1","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-002.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 2","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-003.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 3","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-004.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 4","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-005.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 5","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-006.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 6","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-007.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 7","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-008.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 8","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-009.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 9","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-010.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 10","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-011.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 11","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-012.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 12","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-013.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 13","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-014.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 14","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-015.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 15","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-016.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 16","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-017.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 17","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-018.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 18","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-019.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 19","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-020.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 20","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-021.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 21","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-022.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 22","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-023.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 23","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-024.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 24","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-025.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 25","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-026.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 26","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-027.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 27","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-028.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 28","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-029.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 29","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-030.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 30","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-031.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 31","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-032.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 32","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-033.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 33","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-034.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 34","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-035.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 35","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-036.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 36","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-037.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 37","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-038.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 38","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-039.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 39","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-040.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 40","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-041.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 41","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-042.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 42","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-043.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 43","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-044.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 44","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-045.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 45","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-046.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 46","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-047.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 47","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-048.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 48","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-049.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 49","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-050.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 50","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-051.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 51","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-052.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 52","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-053.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 53","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-054.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 54","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-055.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 55","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-056.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 56","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-057.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 57","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-058.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 58","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-059.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 59","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-060.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 60","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-061.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 61","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-062.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 62","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-063.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 63","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-064.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 64","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-065.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 65","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-066.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 66","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-067.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 67","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-068.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 68","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-069.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 69","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-070.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 70","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-071.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 71","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-072.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 72","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-073.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 73","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-074.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 74","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-075.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 75","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-076.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 76","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-077.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 77","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-078.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 78","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-079.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 79","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-080.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 80","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-081.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 81","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-082.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 82","layout":"paired"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-083.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 83","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-084.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 84","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-085.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 85","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-086.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 86","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-087.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 87","layout":"wide"},{"file":"mr-mrs-dimaun/mr-mrs-dimaun-088.svg","alt":"Mr. Abel & Mrs. Mylene wedding photograph 88","layout":"wide"}],"status":"published","featured":false,"introduction":"Mr. Abel & Mrs. Mylene. Their story, told in photographs.","seo":{"description":"Explore Mr. Abel & Mrs. Mylene in the Storytelling By KlaineDavy journal.","title":"Mr. Abel & Mrs. Mylene"},"cover":{"layout":"wide","alt":"Mr. & Mrs. Dimaun wedding photograph","file":"mr_mrs_dimaun.svg"},"title":"Mr. Abel & Mrs. Mylene"},
{"sample":false,"slug":"ralph-jayneth","film":"ralph-jayneth-1080p","category":"Wedding","photographs":[{"file":"ralph-jayneth/ralph-jayneth1.svg","alt":"A collage of bridal accessories and the couple — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth5.svg","alt":"Flowers, bridal shoes, rings and heart-shaped sunglasses — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth7.svg","alt":"Shoes, watch, fragrance and boutonniere — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth9.svg","alt":"Jayneth and her friends in colorful robes — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth10.svg","alt":"Jayneth and her friends posing in sunglasses — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth11.svg","alt":"Friends gathered around Jayneth wearing sunglasses — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth12.svg","alt":"Jayneth and her friends smiling together — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth8.svg","alt":"Ralph and his friends before getting dressed — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth13.svg","alt":"Ralph and his friends huddled beside the pool — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth14.svg","alt":"Ralph and his friends standing on a balcony — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth15.svg","alt":"Jayneth and her friends gathered on a balcony — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth17.svg","alt":"Jayneth standing beside a balcony railing — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth18.svg","alt":"Ralph on a wooden staircase — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth16.svg","alt":"Jayneth holding her bouquet by a bright window — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth19.svg","alt":"Ralph and his friends lined up beside the pool — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth20.svg","alt":"Ralph and his friends in coordinated suits — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth21.svg","alt":"Friends exchanging smiles across a balcony — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth22.svg","alt":"The wedding party gathered across two levels — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth23.svg","alt":"The wedding party celebrating beside the pool — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth24.svg","alt":"The couple with family members indoors — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth6.svg","alt":"The couple beneath a stone archway — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth25.svg","alt":"Jayneth with family members and bouquets — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth26.svg","alt":"Ralph kissing Jayneth on the cheek — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth27.svg","alt":"Jayneth looking out from the wedding car — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth28.svg","alt":"Jayneth framed by the open church doors — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth2.svg","alt":"Ralph and Jayneth walking beneath raised hands in the church aisle — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth31.svg","alt":"The couple walking through a joyful church aisle — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth4.svg","alt":"The couple standing together inside the church — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth29.svg","alt":"Jayneth and her veil before the altar — Ralph & Jayneth","layout":"paired"},{"file":"ralph-jayneth/ralph-jayneth30.svg","alt":"Ralph and Jayneth holding her bouquet before the altar — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth3.svg","alt":"Ralph and Jayneth embracing between the church pews — Ralph & Jayneth","layout":"wide"},{"file":"ralph-jayneth/ralph-jayneth32.svg","alt":"The couple celebrating with friends inside the church — Ralph & Jayneth","layout":"wide"},{"layout":"wide","alt":"Ralph & Jayneth wedding photograph","file":"ralph-jayneth.svg"}],"status":"published","featured":false,"introduction":"Ralph & Jayneth. A wedding story, told in photographs.","seo":{"description":"Explore Ralph & Jayneth in the Storytelling By KlaineDavy journal.","title":"Ralph & Jayneth"},"cover":{"layout":"wide","alt":"Ralph & Jayneth wedding photograph","file":"ralph-jayneth.svg"},"title":"Ralph & Jayneth"},
];
export const publishedStories = stories.filter(story => story.status === 'published');

// The story previews are the cover photographs selected in the gallery review.
export const featuredStoryPhoto = (story: Story): Photograph => story.cover;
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









