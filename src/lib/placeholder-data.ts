
import type { Event, PastEvent, TeamMember, EventImage } from './types';
import imageData from './placeholder-images.json';

const getImage = (id: string) => {
  const image = imageData.placeholderImages.find(img => img.id === id);
  if (!image) {
    // Fallback or error handling
    return {
      imageUrl: `https://picsum.photos/seed/${id}/1920/1280`,
      imageHint: 'placeholder',
    };
  }
  return {
    imageUrl: image.imageUrl,
    imageHint: image.imageHint,
  };
}

const getEventImage = (id: string, alt: string): EventImage => {
  const image = getImage(id);
  return {
    url: image.imageUrl,
    alt: alt,
    hint: image.imageHint,
  };
}


export const UPCOMING_EVENTS: Event[] = [
  {
    id: 'carthage-code-fest-2024',
    title: 'Carthage Code Fest 2024',
    date: 'October 26-28, 2024',
    location: 'Laico Tunis Hotel, Tunis',
    description: 'A three-day conference for the brightest minds in tech and design in the heart of Tunisia.',
    longDescription: 'Join us for Carthage Code Fest 2024, a landmark event that brings together visionaries, developers, and designers from across North Africa. Over three days, you will experience inspiring keynotes from industry titans, deep-dive into specialized tracks on AI, fintech, and product design, and take part in unparalleled networking opportunities. Discover the latest trends shaping our digital future, get hands-on with cutting-edge technology in our interactive labs, and collaborate with peers to solve real-world challenges. This is more than a conference; it’s a catalyst for innovation.',
    imageUrl: getImage('event-1').imageUrl,
    imageHint: getImage('event-1').imageHint,
    category: 'Conference',
    schedule: [
      { time: '9:00 AM', title: 'Registration & Morning Coffee', description: 'Kickstart your day with freshly brewed coffee, pastries, and networking with fellow attendees.' },
      { time: '10:00 AM', title: 'Keynote: The Future of Fintech in Africa', description: 'by Amira Chebbi, CEO of TunisPay. A look into the future of digital finance.' },
      { time: '11:30 AM', title: 'Panel: Building a Startup Ecosystem', description: 'Tunisian tech leaders discuss challenges and opportunities.' },
      { time: '12:30 PM', title: 'Networking Lunch', description: 'Enjoy a catered lunch with traditional Tunisian dishes.' },
      { time: '2:00 PM', title: 'Workshop: Scalable AI with Genkit', description: 'A hands-on session with Karim Ben Amor.' },
      { time: '4:00 PM', title: 'Afternoon Tech Talks', description: 'Choose from multiple tracks including "AgriTech Innovations" and "The Rise of Super-Apps".' },
      { time: '5:30 PM', title: 'Closing Remarks & Day 1 Mixer', description: 'Wrap up the day with key takeaways and enjoy mint tea and conversations.'}
    ],
    speakers: [
      { name: 'Amira Chebbi', title: 'CEO, TunisPay', imageUrl: getImage('speaker-1').imageUrl, imageHint: getImage('speaker-1').imageHint },
      { name: 'Karim Ben Amor', title: 'Lead Engineer, Carthage Solutions', imageUrl: getImage('speaker-2').imageUrl, imageHint: getImage('speaker-2').imageHint },
      { name: 'Leila Trabelsi', title: 'Head of AI Research, Digital Tunisia', imageUrl: getImage('speaker-4').imageUrl, imageHint: getImage('speaker-4').imageHint },
    ],
    images: [
      getEventImage('portfolio-1-1', 'A speaker on stage at a tech conference.'),
      getEventImage('portfolio-1-2', 'Audience members listening intently at a conference.'),
      getEventImage('portfolio-1-3', 'People collaborating during a breakout session.'),
      getEventImage('event-1', 'A professional conference setting with people networking.'),
    ],
  },
  {
    id: 'sidi-bou-said-art',
    title: 'Sidi Bou Said Art & Calligraphy',
    date: 'November 12, 2024',
    location: 'Dar El Annabi, Sidi Bou Said',
    description: 'A one-day intensive workshop on traditional Tunisian art forms.',
    longDescription: 'Immerse yourself in the beauty of Tunisian heritage at our Art & Calligraphy workshop in the iconic village of Sidi Bou Said. This one-day course offers a unique opportunity to learn the fundamentals of Arabic calligraphy and traditional painting techniques from master artisans. Set in the historic Dar El Annabi, you will draw inspiration from the stunning blue and white architecture and the vibrant local culture. The day includes all materials, a guided tour of the village, and a traditional Tunisian lunch.',
    imageUrl: getImage('event-2').imageUrl,
    imageHint: "Sidi Bou Said",
    category: 'Workshop',
    schedule: [
      { time: '9:00 AM', title: 'Introduction to Arabic Calligraphy Styles', description: 'Exploring Kufic and Naskh scripts.' },
      { time: '11:00 AM', title: 'Practical Session: Your First Strokes', description: 'Hands-on practice with reed pens and ink.' },
      { time: '1:00 PM', title: 'Lunch & Village Walk', description: 'Enjoy local cuisine and a guided tour of Sidi Bou Said.' },
      { time: '2:30 PM', title: 'Tunisian Painting Techniques', description: 'Learn the art of painting on wood and ceramics.' },
      { time: '4:30 PM', title: 'Create Your Masterpiece', description: 'Combine skills to create your own piece of art to take home.' },
    ],
    speakers: [
      { name: 'Hedi Ben Youssef', title: 'Master Calligrapher', imageUrl: getImage('speaker-3').imageUrl, imageHint: getImage('speaker-3').imageHint },
    ],
    images: [
      getEventImage('event-2', 'A creative workshop with attendees participating in an activity.'),
      getEventImage('portfolio-1-3', 'People collaborating during a breakout session.'),
    ]
  },
  {
    id: 'gala-of-jasmine',
    title: 'Gala of Jasmine',
    date: 'December 15, 2024',
    location: 'The Residence, Gammarth',
    description: 'An elegant evening of celebration and charity under the stars.',
    longDescription: 'Experience a night of elegance and purpose at the annual Gala of Jasmine. This exclusive event at The Residence in Gammarth features a gourmet multi-course dinner, a thrilling live auction, and world-class entertainment, all in support of local children\'s charities. Join community leaders, philanthropists, and influencers for a memorable evening dedicated to making a difference in Tunisia. Every ticket sold helps support education and health initiatives for children in need.',
    imageUrl: getImage('event-3').imageUrl,
    imageHint: getImage('event-3').imageHint,
    category: 'Social Event',
    schedule: [
      { time: '7:00 PM', title: 'Jasmine & Mint Cocktail Reception', description: 'Mingle with guests and enjoy handcrafted appetizers.' },
      { time: '8:30 PM', title: 'Dinner is Served', description: 'A three-course culinary journey of modern Tunisian fusion.' },
      { time: '9:30 PM', title: 'Live Auction & Guest Speaker', description: 'Bid on exclusive local art and experiences.' },
      { time: '11:00 PM', title: 'Live Music & Dancing', description: 'A live band playing a mix of international and Tunisian classics.' },
    ],
    speakers: [],
     images: [
      getEventImage('portfolio-2-1', 'A beautifully decorated wedding reception venue.'),
      getEventImage('portfolio-2-2', 'Guests dancing and celebrating at a social event.'),
      getEventImage('portfolio-2-3', 'A gourmet food platter at a catered event.'),
    ]
  },
  {
    id: 'hammamet-sands-fest',
    title: 'Hammamet Sands Festival',
    date: 'July 18-19, 2025',
    location: 'Yasmine Hammamet Beach',
    description: 'Two days of live electronic music, art, and beach vibes.',
    longDescription: 'Get ready for Hammamet Sands Festival, our annual celebration of electronic music on the beautiful shores of the Mediterranean. Spanning two full days, the festival features a diverse lineup of international and local DJs across three stages. Immerse yourself in spectacular light shows, enjoy beachside lounges, and connect with fellow music lovers in a vibrant, energetic atmosphere. It\'s the ultimate summer beach party.',
    imageUrl: getImage('event-4').imageUrl,
    imageHint: 'beach festival',
    category: 'Festival',
    schedule: [
      { time: '2:00 PM', title: 'Gates Open', description: 'Welcome to the party! Grab a spot on the sand.' },
      { time: '4:00 PM', title: 'Sunset Stage: DJ Samira', description: 'Local talent kicks things off with deep house vibes.' },
      { time: '7:00 PM', title: 'Ocean Stage: Live Electronic Acts', description: 'Bands take the stage for live performances.' },
      { time: '10:00 PM', title: 'Main Stage Headliner: DJ Malik', description: 'Closing out Day 1 with an electrifying set that will light up the night.' },
    ],
    speakers: [],
    images: [
        getEventImage('portfolio-3-1', 'A large crowd at a music festival.'),
        getEventImage('portfolio-3-2', 'A band performing on stage under colorful lights.'),
    ]
  },
];

export const PAST_EVENTS: PastEvent[] = [
  {
    id: 'dougga-2023',
    title: 'Les Nuits de Dougga 2023',
    description: 'A look back at our magical event at the ancient Roman ruins of Dougga, where classical music and historical projections came together under the stars. The event featured international orchestras and local musicians.',
    images: [
      getEventImage('portfolio-1-1', 'A classical concert at an ancient ruin.'),
      getEventImage('portfolio-1-2', 'Audience members enjoying an outdoor performance.'),
      getEventImage('portfolio-1-3', 'Musicians performing on a dramatically lit stage.'),
    ]
  },
  {
    id: 'weddings-2023',
    title: 'Tunisian Weddings & Galas 2023',
    description: 'From lavish weddings in Gammarth to intimate celebrations in Djerba, 2023 was filled with love and joy. This collection highlights the beauty and tradition we brought to our clients\' most important life events.',
    images: [
      getEventImage('portfolio-2-1', 'A beautifully decorated wedding reception venue.'),
      getEventImage('portfolio-2-2', 'Guests dancing and celebrating at a social event.'),
      getEventImage('portfolio-2-3', 'A gourmet food platter at a catered event.'),
    ]
  },
   {
    id: 'sahara-lounge-2023',
    title: 'Sahara Lounge Festival 2023',
    description: 'The dunes near Tozeur came alive with the sound of electronic and folk music. Over 10,000 fans gathered for a weekend of music, art, and camping in the Tunisian desert.',
    images: [
      getEventImage('portfolio-3-1', 'A large crowd at a music festival in the desert.'),
      getEventImage('portfolio-3-2', 'A DJ performing on stage at night.'),
    ]
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Youssef El-Masri',
    role: 'Founder & CEO',
    bio: 'With over 15 years in the event industry in Tunisia and abroad, Youssef founded Eventide to create experiences that resonate and inspire. A natural leader, he combines strategic vision with a deep passion for showcasing Tunisian culture.',
    imageUrl: getImage('team-1').imageUrl,
    imageHint: getImage('team-1').imageHint,
  },
  {
    name: 'Salim Ben Ahmed',
    role: 'Head of Operations',
    bio: 'Salim is the logistical mastermind behind our flawless events. His meticulous planning and calm-under-pressure demeanor ensure every detail is perfect, from vendor coordination in the souks to managing complex logistics for desert festivals.',
    imageUrl: getImage('team-2').imageUrl,
    imageHint: getImage('team-2').imageHint,
  },
  {
    name: 'Fatma Chourabi',
    role: 'Creative Director',
    bio: 'Fatma leads our creative team, transforming ideas into stunning visual realities. With a background in design and a passion for Tunisian heritage, she brings a unique storytelling perspective to every event, ensuring our work is authentic and memorable.',
    imageUrl: getImage('team-3').imageUrl,
    imageHint: getImage('team-3').imageHint,
  },
];
