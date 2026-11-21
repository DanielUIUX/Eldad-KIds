// Setări (Figma: buildSettings): notificări pe categorii, redare, aplicație.
// Reducerile din Shop sunt oprite implicit (specificația 5.14b).
// Deocamdată setările țin cât e deschisă aplicația; după conturi, se vor salva.
import { Alert } from "react-native";
import { CalendarDays, Globe, Info, Play, ShoppingBag, Tv, Type, Users, Wifi } from "lucide-react-native";

import { SettingRow, SettingsGroup } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { colors } from "@/theme";
import { usePersisted } from "@/utils/storage";

export default function SettingsScreen() {
  const [s, setS] = usePersisted("settings", {
    events: true,
    newMedia: true,
    shop: false,
    community: true,
    autoplay: true,
    wifiOnly: true,
  });
  const set = (k: keyof typeof s) => (on: boolean) => setS((v) => ({ ...v, [k]: on }));
  const soon = (what: string) => () => Alert.alert(what, "Opțiunea aceasta vine într-un pas următor.");

  return (
    <SubScreen title="Setări">
      <SettingsGroup title="Notificări">
        <SettingRow
          Icon={CalendarDays}
          label="Evenimente și înscrieri"
          bg={colors.yellowSoft}
          fg={colors.yellowDark}
          right={{ toggle: s.events, onChange: set("events") }}
        />
        <SettingRow
          Icon={Play}
          label="Cântece și videoclipuri noi"
          bg={colors.violetSoft}
          fg={colors.violetDark}
          right={{ toggle: s.newMedia, onChange: set("newMedia") }}
        />
        <SettingRow
          Icon={ShoppingBag}
          label="Reduceri în Shop Kids"
          bg={colors.pinkSoft}
          fg={colors.pink}
          right={{ toggle: s.shop, onChange: set("shop") }}
        />
        <SettingRow
          Icon={Users}
          label="Comunitatea părinților"
          bg={colors.violetSoft}
          fg={colors.violetDark}
          right={{ toggle: s.community, onChange: set("community") }}
          last
        />
      </SettingsGroup>

      <SettingsGroup title="Redare">
        <SettingRow
          Icon={Play}
          label="Pornește automat următorul"
          right={{ toggle: s.autoplay, onChange: set("autoplay") }}
        />
        <SettingRow
          Icon={Wifi}
          label="Descărcări doar pe Wi-Fi"
          right={{ toggle: s.wifiOnly, onChange: set("wifiOnly") }}
        />
        <SettingRow Icon={Tv} label="Calitate video" right="Automat" onPress={soon("Calitate video")} last />
      </SettingsGroup>

      <SettingsGroup title="Aplicație">
        <SettingRow Icon={Globe} label="Limba" right="Română" onPress={soon("Limba")} />
        <SettingRow Icon={Type} label="Mărimea textului" right="Ca în telefon" onPress={soon("Mărimea textului")} />
        <SettingRow Icon={Info} label="Versiunea aplicației" right="1.0" last />
      </SettingsGroup>
    </SubScreen>
  );
}
