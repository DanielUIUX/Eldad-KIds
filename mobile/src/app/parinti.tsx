// Comunitatea părinților: ecran deschis peste taburi, cu buton Înapoi.
import { PlaceholderNote, Screen } from "@/components/screen";

export default function ParintiScreen() {
  return (
    <Screen withBack title="Comunitatea părinților" subtitle="Sfaturi, evenimente și sprijin între părinți">
      <PlaceholderNote text="Hero-ul comunității, beneficiile și întrebările frecvente vin la pasul 5." />
    </Screen>
  );
}
