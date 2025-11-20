export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type ScheduleItem = {
  time: string;
  title: string;
  description: string;
};

export type Speaker = {
  name: string;
  title: string;
  imageUrl: string;
  imageHint: string;
};

export type EventImage = {
  url: string;
  alt: string;
  hint: string;
};

export type Event = {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  imageHint: string;
  category: 'Conference' | 'Workshop' | 'Social Event' | 'Festival';
  schedule: ScheduleItem[];
  speakers: Speaker[];
  images?: EventImage[];
};

export type PastEvent = {
  id: string;
  title: string;
  description: string;
  images: EventImage[];
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imageHint: string;
};
