// Pagina Evenimente: evenimentele care urmează, ca bilete pe un panou de plută.
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EventBoard, type BoardEvent } from "@/components/events/EventBoard";
import { eventFilters } from "@/data/events";
import { seatsLabel, timeLabel, upcomingEvents, weekday } from "@/lib/events";

export const metadata: Metadata = {
  title: "Evenimente | Eldad Kids",
  description: "Ateliere, seri de colinde și tabere Eldad Kids, cu data, locul și locurile rămase.",
};

// Evenimentele trecute dispar de pe panou fără o publicare nouă.
export const revalidate = 3600;

export default function EventsPage() {
  const list: BoardEvent[] = upcomingEvents().map((event) => {
    // „28–30 DEC” → „28–30” și „dec”.
    const [day, month] = event.dateLabel.split(" ");
    return {
      slug: event.slug,
      title: event.title,
      type: event.type,
      kind: event.typeLabel,
      summary: event.summary,
      day,
      month: month.toLowerCase(),
      when: `${weekday(event)}, ${timeLabel(event)}`,
      place: `${event.location}, ${event.city}`,
      age: event.age,
      seats: seatsLabel(event),
      full: event.status === "full" || event.seatsLeft === 0,
    };
  });
  // Arătăm doar felurile care au măcar un eveniment.
  const filters = eventFilters.filter((item) => item.id === "toate" || list.some((event) => event.type === item.id));

  return (
    <>
      <Header />
      <EventBoard events={list} filters={filters} />
      <Footer />
    </>
  );
}
