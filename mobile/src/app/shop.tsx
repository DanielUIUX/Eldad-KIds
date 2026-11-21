// Shop Kids: ecran deschis peste taburi, cu buton Înapoi.
import { PlaceholderNote, Screen } from "@/components/screen";

export default function ShopScreen() {
  return (
    <Screen withBack title="Shop Kids" subtitle="Produse pentru copii de pe eldadshop.ro">
      <PlaceholderNote text="Produsele din Shop (din API-ul eldadshop.ro) vin la pasul 5." />
    </Screen>
  );
}
