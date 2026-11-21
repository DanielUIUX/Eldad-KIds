// Contact: ecran deschis peste taburi, cu buton Înapoi.
import { PlaceholderNote, Screen } from "@/components/screen";

export default function ContactScreen() {
  return (
    <Screen withBack title="Contact" subtitle="Scrie-ne, îți răspundem cu drag">
      <PlaceholderNote text="Formularul de contact vine la pasul 5." />
    </Screen>
  );
}
