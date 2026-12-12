import media from './media.json';

export interface MediaImage {
  src: string;
  thumb?: string;
  w: number;
  h: number;
}

export interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export interface Project {
  slug: string;
  name: string;
  status: 'ongoing' | 'completed';
  statusLabel: string;
  category: string;
  tagline: string;
  locality: string;
  address: string[];
  mapQuery: string;
  phones: string[];
  intro: string;
  description: string[];
  facts: { label: string; value: string }[];
  stats: Stat[];
  configurations?: { name: string; size: string }[];
  manifesto?: { letter: string; word: string }[];
  amenities?: { group: string; items: string[] }[];
  planLabels: string[];
  hero: MediaImage;
  gallery: MediaImage[];
  plans: MediaImage[];
  brochure: string | null;
  rera: string | null;
}

type ProjectInput = Omit<Project, 'hero' | 'gallery' | 'plans' | 'brochure' | 'rera'>;

const raw: ProjectInput[] = [
  {
    slug: 'times-trinity',
    name: 'Times Trinity',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    category: 'Residential',
    tagline: '4 BHK Spacious Homes',
    locality: 'Thaltej – Shilaj Main Road',
    address: ['Thaltej – Shilaj Main Road', 'Thaltej, Ahmedabad – 380059'],
    mapQuery: 'Times Trinity Thaltej Shilaj Road Ahmedabad',
    phones: ['+91 99982 34522'],
    intro:
      'A 32-storey residential landmark on Thaltej – Shilaj Main Road with only 116 exclusive residences — expansive 4 BHK homes crowned by 5 BHK penthouses.',
    description: [
      'Every residence at Times Trinity offers a generous 5,226 sq.ft. of super built-up area, planned with a private foyer, personal lift access, open terraces and light-filled living spaces.',
      'An entire floor of indoor amenities, landscaped outdoor amenities at ground level and a grand arrival lobby make Trinity a complete address for families who want more space, more privacy and more of the sky.',
    ],
    facts: [
      { label: 'Configuration', value: '4 BHK & 5 BHK Penthouses' },
      { label: 'Storeys', value: '32' },
      { label: 'Exclusive Units', value: '116' },
      { label: 'Super Built-up', value: '5,226 sq.ft.' },
    ],
    stats: [
      { value: 32, label: 'Storeys' },
      { value: 116, label: 'Exclusive Units' },
      { value: 25, suffix: '+', label: 'Amenities' },
      { value: 5226, label: 'Sq.ft. Super Built-up' },
    ],
    configurations: [
      { name: '4 BHK Residence', size: '5,226 sq.ft. S.B.A.' },
      { name: '5 BHK Penthouse', size: '8,025 sq.ft. S.B.A. + 1,150 sq.ft. terrace' },
    ],
    planLabels: [
      'Ground Floor',
      'Typical Floor (3rd – 26th)',
      '1st Floor · Indoor Amenities',
      '2nd Floor',
      '4 BHK Unit · 2nd Floor',
      '4 BHK Unit · 3rd – 26th Floor',
      '5 BHK Penthouse · Upper',
      '5 BHK Penthouse · Lower',
    ],
  },
  {
    slug: 'times-marvel',
    name: 'Times Marvel',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    category: 'Commercial',
    tagline: 'Exclusive Corporate Offices',
    locality: 'Zydus Road, Thaltej',
    address: ['Zydus Road, Thaltej', 'Ahmedabad – 380059'],
    mapQuery: 'Times Marvel Zydus Road Thaltej Ahmedabad',
    phones: ['+91 99982 34522'],
    intro:
      'An icon that reshapes the skyline and redefines the rules of business. Rising 35 storeys high and housing 191 elite corporate offices, this commercial landmark stands as a bold declaration of ambition, accomplishment and authority.',
    description: [
      'Times Marvel brings a glass-clad corporate tower to Zydus Road, Thaltej — one of Ahmedabad’s most sought-after business corridors — with sky terraces, a commanding arrival and floor plates designed for growing enterprises.',
    ],
    facts: [
      { label: 'Type', value: 'Corporate Offices' },
      { label: 'Storeys', value: '35' },
      { label: 'Offices', value: '191' },
      { label: 'Location', value: 'Zydus Road, Thaltej' },
    ],
    stats: [
      { value: 35, label: 'Storeys' },
      { value: 191, label: 'Corporate Offices' },
    ],
    manifesto: [
      { letter: 'M', word: 'Magnetic' },
      { letter: 'A', word: 'Achievements' },
      { letter: 'R', word: 'Revolutionary' },
      { letter: 'V', word: 'Vision' },
      { letter: 'E', word: 'Excellence' },
      { letter: 'L', word: 'Leadership' },
    ],
    planLabels: [
      'Ground Floor',
      '1st Floor',
      '2nd – 18th Floor',
      '20th Floor',
      '21st – 26th Floor',
      '27th Floor',
      '28th – 32nd Floor',
      '33rd Floor',
      '34th – 35th Floor',
    ],
  },
  {
    slug: 'blue-haven',
    name: 'Times Blue Haven',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    category: 'Luxury Villas',
    tagline: 'Where peace resides in every corner',
    locality: 'Pipan, Sanand',
    address: ['Sanand – Bavla Main Road, Pipan', 'Sanand, Ahmedabad, Gujarat – 382170'],
    mapQuery: '22.94836804676515,72.37699679377658',
    phones: ['+91 98240 43223', '+91 98240 55956'],
    intro:
      'Our villas are a harmonious blend of modern architecture and natural elegance, offering a luxurious living experience amidst the serene blue landscape.',
    description: [
      'Set on Sanand – Bavla Main Road, Times Blue Haven is a gated villa community planned around six circular gardens and a natural lake, with an elite clubhouse overlooking the water.',
      'Lush green landscape across the entire site, wide roads, dedicated access for each plotting cluster and forest development with local trees make it a sustainable, low-density address — the true villa experience.',
    ],
    facts: [
      { label: 'Type', value: 'Luxury Villas' },
      { label: 'Villa Sizes', value: '1,478 – 2,470 sq.yd.' },
      { label: 'Amenities', value: '18+' },
      { label: 'Location', value: 'Pipan, Sanand' },
    ],
    stats: [
      { value: 718, label: 'Villa Plots' },
      { value: 6, label: 'Circular Gardens' },
      { value: 22, label: 'Vigha Natural Lake' },
      { value: 18, suffix: '+', label: 'Amenities' },
    ],
    configurations: [
      { name: 'Solitaire Bungalow', size: '2,470 sq.yd.' },
      { name: 'Premium Villa', size: '2,359 sq.yd.' },
      { name: 'Large Villa', size: '1,800 – 2,100 sq.yd.' },
      { name: 'Compact Villa', size: '1,500 – 1,700 sq.yd.' },
      { name: 'Mid Villa', size: '1,478 sq.yd.' },
    ],
    amenities: [
      {
        group: 'Elite Clubhouse',
        items: [
          'Club House', 'Gym', 'Card Room', 'Billiards', 'Steam + Sauna + Spa', 'Swimming Pool',
          'Pool Side Restaurant', 'Lake Side Restaurant', 'Reception', 'Meeting Point', 'Library',
          'Lounge', 'Multi Purpose Party Hall', 'Banquet Hall', 'Catering Kitchen',
          'Wheelchair Accessible', 'Small Department Stores', 'Alfresco Coffee Shop',
        ],
      },
      {
        group: 'Sports & Activities',
        items: [
          'Lawn Tennis', 'Table Tennis', 'Badminton Court', 'Cricket Pitch', 'Cycling Track',
          'Bicycle Rent', 'Golf Cart', 'Children Play Area',
        ],
      },
      {
        group: 'General Amenities',
        items: [
          'Site Office', 'Walking & Cycling Tracks', 'Wide Roads', 'Gated Community',
          'Lush Green Landscape', '24x7 Security & CCTV', 'Common Gardens in Each Zone',
          'Dedicated Road Access',
        ],
      },
      {
        group: 'In-house Services',
        items: ['Electrician', 'Plumber', 'Carpenter', 'Cleaners', 'Laundry Service'],
      },
    ],
    planLabels: [
      'Amenities Overview',
      'Master Layout',
      'Premium Villa · 2,359 sq.yd.',
      'Mid Villa & Large Villa',
      'Compact Villa · 1,500 – 1,700 sq.yd.',
      'Solitaire Bungalow · 2,470 sq.yd.',
      'Services & Location Map',
    ],
  },
  {
    slug: 'times-104',
    name: 'Times 104',
    status: 'completed',
    statusLabel: 'BU Received · Ready to Move',
    category: 'Residential',
    tagline: 'Live in the Sky',
    locality: 'Rajpath – Rangoli Road, Bodakdev',
    address: ['Rajpath – Rangoli Road, Opp. Kensville Golf Club', 'Bodakdev, Ahmedabad – 380054'],
    mapQuery: 'Times 104 Rajpath Rangoli Road Bodakdev Ahmedabad',
    phones: ['+91 97129 53000'],
    intro:
      'An iconic experience — every apartment has an iconic height. This is not just 29 storeys; it is a reflection of 29 stories.',
    description: [
      'Come home to the ultimate escape. Times 104 brings iconic 4 BHK residences to Rajpath – Rangoli Road, opposite Kensville Golf Club, with BU permission received and homes ready to move in.',
      'Exclusive amenities include a banquet hall, swimming and splash pool, gymnasium, mini theatre, jacuzzi, spa, guest rooms, gazebo, café area and many more.',
    ],
    facts: [
      { label: 'Configuration', value: '4 BHK & Penthouses' },
      { label: 'Storeys', value: '29' },
      { label: 'Status', value: 'Ready to Move' },
      { label: 'Location', value: 'Bodakdev' },
    ],
    stats: [
      { value: 29, label: 'Storeys' },
      { value: 4, suffix: ' BHK', label: 'Iconic Apartments' },
    ],
    amenities: [
      {
        group: 'Lifestyle Amenities',
        items: [
          'Banquet Hall', 'Swimming Pool', 'Splash Pool', 'Gymnasium', 'Mini Theatre', 'Jacuzzi',
          'Spa', 'Guest Rooms', 'Gazebo', 'Café Area',
        ],
      },
    ],
    planLabels: [
      'Ground Floor',
      'First Floor',
      'Typical Layout',
      '4 BHK Unit Plan',
      'Second Floor Layout',
      'Penthouse · Lower',
      'Penthouse · Upper',
    ],
  },
  {
    slug: 'times-40',
    name: 'Times 40',
    status: 'completed',
    statusLabel: 'BU Received · Few Units Left',
    category: 'Residential',
    tagline: '5 BHK Skyvillas & 6 BHK Penthouses',
    locality: 'Rajpath – Rangoli Road',
    address: ['Rajpath – Rangoli Road', 'Bodakdev, Ahmedabad'],
    mapQuery: 'Times 40 Rajpath Rangoli Road Ahmedabad',
    phones: ['+91 90999 98057'],
    intro:
      'A perfect blend of fine living, sought-after comforts, high-street delights and green open spaces.',
    description: [
      'Times 40 offers expansive 5 BHK skyvillas and 6 BHK penthouses on Rajpath – Rangoli Road — a lifestyle that goes beyond the ordinary, for families who have always wished for more.',
      'BU permission has been received and possession is due shortly. Only a few units remain.',
    ],
    facts: [
      { label: 'Configuration', value: '5 BHK Skyvillas' },
      { label: 'Penthouses', value: '6 BHK' },
      { label: 'Status', value: 'Few Units Left' },
      { label: 'Location', value: 'Rajpath – Rangoli Road' },
    ],
    stats: [
      { value: 5, suffix: ' BHK', label: 'Skyvillas' },
      { value: 6, suffix: ' BHK', label: 'Penthouses' },
    ],
    planLabels: [
      'Upper Ground Floor',
      'Lower Ground Floor',
      'Typical Floor Layout',
      'Typical Unit Plan',
      'Penthouse · Upper',
      'Penthouse · Lower',
    ],
  },
  {
    slug: 'times-corporate-park',
    name: 'Times Corporate Park',
    status: 'completed',
    statusLabel: 'Completed',
    category: 'Commercial',
    tagline: 'Paths are made by walking on uncharted directions',
    locality: 'Thaltej – Shilaj Road',
    address: ['Opp. Copper Stone, Near Dev Vihar – 2', 'Thaltej – Shilaj Road, Thaltej, Ahmedabad'],
    mapQuery: 'Times Corporate Park Thaltej Shilaj Road Ahmedabad',
    phones: ['+91 97129 54000'],
    intro:
      'Create a space that defines your business. Times Corporate Park is a campus of only 20 standalone corporate houses — each one entirely yours.',
    description: [
      'Businesses are no longer limited to traditional norms. They are built on creativity, innovation and breaking the status quo — and today’s workspaces say a lot about the character and philosophy of a business.',
      'Each unit is a standalone space in itself: a ground + 5 format plus a personal two-level basement allocation for parking gives you complete freedom of your space. Column-less floor plates make it easy to shape the space the way your business needs it.',
    ],
    facts: [
      { label: 'Type', value: 'Corporate Houses' },
      { label: 'Units', value: 'Only 20' },
      { label: 'Format', value: 'Ground + 5' },
      { label: 'Parking', value: 'Private 2-level basement' },
    ],
    stats: [
      { value: 20, label: 'Standalone Units' },
      { value: 6, label: 'Levels per Unit' },
      { value: 2, label: 'Private Basement Levels' },
    ],
    planLabels: ['Ground Floor', 'Basement Floor', 'Basement 1 & 2', 'Unit Plan'],
  },
  {
    slug: 'times-square-grand',
    name: 'Times Square Grand',
    status: 'completed',
    statusLabel: 'Completed',
    category: 'Commercial & Retail',
    tagline: 'Ahmedabad’s New Urban District',
    locality: 'Sindhu Bhavan Main Road',
    address: ['Nr. Sattva Vikas School, Sindhu Bhavan Main Road', 'Thaltej, Ahmedabad – 380059'],
    mapQuery: 'Times Square Grand Sindhu Bhavan Road Ahmedabad',
    phones: ['+91 97129 54000'],
    intro:
      'Spearheading Ahmedabad’s dramatic transformation on Sindhu Bhavan Road — the city’s hottest new destination district.',
    description: [
      'Pulling together S.G. Highway and S.P. Ring Road with a central neighbourhood that’s undeniably magnetic, energetic and contemporary, this is the social core that will define the future of city life in Ahmedabad.',
    ],
    facts: [
      { label: 'Type', value: 'Retail & Offices' },
      { label: 'Location', value: 'Sindhu Bhavan Road' },
      { label: 'Status', value: 'Completed' },
    ],
    stats: [],
    planLabels: ['Ground Floor', '1st Floor', '2nd – 4th Floor', '5th – 7th Floor'],
  },
  {
    slug: 'times-square-arcade',
    name: 'Times Square Arcade',
    status: 'completed',
    statusLabel: 'Completed',
    category: 'Commercial',
    tagline: 'Perfected by Experience',
    locality: 'Thaltej – Shilaj Road',
    address: ['Opp. Rambaug, Nr. Ravija Plaza, Thaltej – Shilaj Road', 'Thaltej, Ahmedabad'],
    mapQuery: 'Times Square Arcade Thaltej Shilaj Road Ahmedabad',
    phones: ['+91 97129 54000'],
    intro:
      'A seamless blend of retail and corporate space on Thaltej – Shilaj Road — a one-stop landmark for luxurious corporate offices and showrooms.',
    description: [
      'Designed for the few who are looking for something unique and contemporary for their business, Times Square Arcade has all the elements to help you grow, rise and succeed at the same address.',
      'An excellent opportunity for growing businesses to establish themselves in an up-market area.',
    ],
    facts: [
      { label: 'Type', value: 'Offices & Showrooms' },
      { label: 'Location', value: 'Thaltej – Shilaj Road' },
      { label: 'Status', value: 'Completed' },
    ],
    stats: [],
    planLabels: [],
  },
  {
    slug: 'times-square-arcade-ii',
    name: 'Times Square Arcade II',
    status: 'completed',
    statusLabel: 'Completed',
    category: 'Commercial',
    tagline: 'Benchmark Your Business',
    locality: 'Bodakdev',
    address: ['Near Avalon Hotel, Opp. Mann Party Plot', 'Bodakdev, Ahmedabad'],
    mapQuery: 'Times Square Arcade 2 Bodakdev Ahmedabad',
    phones: ['+91 97129 54000'],
    intro:
      'An excellent opportunity to establish your brand in an up-market area — a ten-storey, new-age corporate centre near Avalon Hotel, Bodakdev.',
    description: [
      'The address of your business speaks volumes about you as an entrepreneur. With corporate offices and showrooms, Times Square Arcade II is the perfect choice for every high-end need — a key location, meritorious amenities and a customer-friendly environment.',
    ],
    facts: [
      { label: 'Type', value: 'Offices & Showrooms' },
      { label: 'Storeys', value: '10' },
      { label: 'Location', value: 'Bodakdev' },
    ],
    stats: [{ value: 10, label: 'Storeys' }],
    planLabels: [],
  },
];

type MediaEntry = {
  hero: MediaImage;
  gallery: MediaImage[];
  plans: MediaImage[];
  brochure: string | null;
  rera: string | null;
};

const mediaMap = media.projects as Record<string, MediaEntry>;

export const projects: Project[] = raw.map((p) => {
  const m = mediaMap[p.slug];
  return { ...p, ...m };
});

export const extraMedia = media.extra as Record<string, MediaImage>;

export const ongoingProjects = projects.filter((p) => p.status === 'ongoing');
export const completedProjects = projects.filter((p) => p.status === 'completed');

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
