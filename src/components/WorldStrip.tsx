import { BookOpen, Heart, Music2, ShieldCheck } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Conținut cu grijă", text: "Gândit pentru copii și familii." },
  { icon: BookOpen, title: "Credință pe înțelesul lor", text: "Mesaje simple, calde și clare." },
  { icon: Music2, title: "Creativitate care inspiră", text: "Muzică, povești și imaginație." },
  { icon: Heart, title: "O comunitate care crește", text: "Online, la evenimente și în tabere." },
];

export function WorldStrip() {
  return (
    <section className="world-strip section-shell" aria-label="Valorile Eldad Kids">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div className="world-strip-item" key={item.title}>
            <span className="world-strip-icon"><Icon size={19} /></span>
            <span>
              <strong>{item.title}</strong>
              <small>{item.text}</small>
            </span>
          </div>
        );
      })}
    </section>
  );
}
