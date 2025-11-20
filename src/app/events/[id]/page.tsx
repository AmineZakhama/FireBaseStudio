// This file is the root entry point for the event detail pages.
// It can be removed if you are sure that you will only use localized paths.
import {redirect} from 'next/navigation';

export default function RootEventPage({ params }: { params: { id: string } }) {
  redirect(`/en/events/${params.id}`);
}
