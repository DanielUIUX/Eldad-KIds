// Setări (Figma: buildSettings): notificări pe categorii, redare, aplicație.
// Reducerile din Shop sunt oprite implicit (specificația 5.14b).
// Setările se păstrează pe telefon; după conturi, se vor salva în cont.
import { useState } from "react";
import { Linking, Platform, View } from "react-native";
import { CalendarDays, Globe, Info, Play, RefreshCw, ShoppingBag, Sparkles, Tv, Type, Users, Volume2, Wifi } from "lucide-react-native";

import { SettingRow, SettingsGroup } from "@/components/settings";
import { Sheet, SheetChoice, SheetNote } from "@/components/sheet";
import { SubScreen } from "@/components/sub-screen";
import { Button } from "@/components/ui";
import { colors } from "@/theme";
import { checkForUpdateNow, updateLabel } from "@/utils/app-update";
import { type Settings, settings } from "@/data/preferences";

export default function SettingsScreen() {
  const s = settings.useValue();
  const set = (k: keyof Settings) => (on: boolean) => settings.set((v) => ({ ...v, [k]: on }));
  const [sheet, setSheet] = useState<"video" | "language" | "text" | null>(null);
  const closeSheet = () => setSheet(null);

  // Mărimea textului urmează setarea telefonului; de aici deschidem direct setările de afișaj.
  function openPhoneTextSettings() {
    if (Platform.OS === "android") {
      Linking.sendIntent("android.settings.DISPLAY_SETTINGS").catch(() => Linking.openSettings());
    } else {
      Linking.openSettings();
    }
  }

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
        <SettingRow Icon={Tv} label="Calitate video" right="Automat" onPress={() => setSheet("video")} />
        <SettingRow
          Icon={Sparkles}
          label="Animația la pornire"
          sub="Logoul animat de la deschiderea aplicației"
          right={{ toggle: s.introAnimation !== false, onChange: set("introAnimation") }}
          last={s.introAnimation === false}
        />
        {s.introAnimation !== false && (
          <SettingRow
            Icon={Volume2}
            label="Sunet la pornire"
            right={{ toggle: s.introSound !== false, onChange: set("introSound") }}
            last
          />
        )}
      </SettingsGroup>

      <SettingsGroup title="Aplicație">
        <SettingRow Icon={Globe} label="Limba" right="Română" onPress={() => setSheet("language")} />
        <SettingRow Icon={Type} label="Mărimea textului" right="Ca în telefon" onPress={() => setSheet("text")} />
        <SettingRow Icon={Info} label="Versiunea aplicației" right={updateLabel()} />
        <SettingRow Icon={RefreshCw} label="Caută actualizări" onPress={checkForUpdateNow} last />
      </SettingsGroup>

      <Sheet visible={sheet === "video"} onClose={closeSheet} title="Calitate video">
        <SheetChoice label="Automat" sub="Se potrivește cu viteza internetului" selected onPress={closeSheet} />
        <SheetNote>
          Videoclipurile vin de pe YouTube, care alege singur calitatea cea mai bună pentru conexiunea ta. Din
          rotița playerului video poți schimba calitatea pentru un singur clip.
        </SheetNote>
      </Sheet>

      <Sheet visible={sheet === "language"} onClose={closeSheet} title="Limba">
        <SheetChoice label="Română" selected onPress={closeSheet} />
        <SheetNote>Deocamdată aplicația e doar în limba română.</SheetNote>
      </Sheet>

      <Sheet visible={sheet === "text"} onClose={closeSheet} title="Mărimea textului">
        <SheetChoice label="Ca în telefon" selected onPress={closeSheet} />
        <SheetNote>
          Aplicația folosește mărimea textului aleasă în setările telefonului, ca toate celelalte aplicații. Dacă vrei
          litere mai mari sau mai mici, schimbă-le acolo.
        </SheetNote>
        <View style={{ paddingHorizontal: 12, paddingTop: 12 }}>
          <Button label="Deschide setările telefonului" variant="secondary" onPress={openPhoneTextSettings} />
        </View>
      </Sheet>
    </SubScreen>
  );
}
