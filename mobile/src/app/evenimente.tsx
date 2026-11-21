// Evenimente & tabere: ecran deschis peste taburi, cu buton Înapoi.
import { PlaceholderNote, Screen } from "@/components/screen";

export default function EvenimenteScreen() {
  return (
    <Screen withBack title="Evenimente & tabere" subtitle="Concerte, tabere și întâlniri pentru copii">
      <PlaceholderNote text="Lista de evenimente, detaliul și înscrierea vin la pasul 5." />
    </Screen>
  );
}
