// „Ce date salvăm”: lista clară a datelor pe care aplicația le ține, unde stau și de ce.
// Deocamdată nu avem server: totul stă doar pe acest telefon.
import { Baby, BookOpen, CalendarDays, Heart, Search, Settings, Smartphone, Smile, User } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { SettingRow, SettingsGroup } from "@/components/settings";
import { SubScreen } from "@/components/sub-screen";
import { colors, typography } from "@/theme";

export default function SavedDataScreen() {
  return (
    <SubScreen title="Ce date salvăm">
      <View style={styles.hero}>
        <Smartphone size={26} color={colors.cyanDark} />
        <Text style={[typography.body, { fontSize: 14, lineHeight: 20, color: colors.ink, flex: 1 }]}>
          Deocamdată, <Text style={styles.bold}>toate datele stau doar pe acest telefon</Text>. Nu le trimitem nicăieri
          și nu le vindem nimănui. Când vom avea conturi, le vom păstra în contul tău, ca să le ai pe orice telefon.
        </Text>
      </View>

      <SettingsGroup title="Despre tine">
        <SettingRow Icon={User} label="Contul de părinte" sub="Numele, emailul și, dacă îl dai, telefonul" right="none" />
        <SettingRow
          Icon={Baby}
          label="Copiii"
          sub="Doar prenumele și vârsta, pentru completarea înscrierilor. Copiii nu au cont."
          right="none"
          last
        />
      </SettingsGroup>

      <SettingsGroup title="Ce faci în aplicație">
        <SettingRow Icon={Heart} label="Favoritele" sub="Cântecele, poveștile, videoclipurile și evenimentele cu ♥" right="none" />
        <SettingRow Icon={BookOpen} label="Poveștile" sub="Pagina la care ai rămas și ce povești ați terminat" right="none" />
        <SettingRow Icon={CalendarDays} label="Înscrierile la evenimente" sub="Copilul înscris, vârsta, telefonul de contact" right="none" />
        <SettingRow Icon={Search} label="Căutările recente" sub="Ultimele 6 căutări" right="none" last />
      </SettingsGroup>

      <SettingsGroup title="Setările tale">
        <SettingRow Icon={Settings} label="Setări și siguranță" sub="Notificări, redare, mărimea literelor în povești" right="none" />
        <SettingRow Icon={Smile} label="Modul copil" sub="Ce vede copilul și timpul folosit azi" right="none" last />
      </SettingsGroup>

      <Text style={[typography.body, { fontSize: 13, lineHeight: 18, color: colors.muted }]}>
        Nu salvăm locația, contactele, pozele sau înregistrări audio. Videoclipurile rulează prin YouTube, iar
        cumpărăturile se fac pe eldadshop.ro, după regulile lor. Poți vedea oricând tot ce e salvat din „Descarcă
        datele mele” și poți șterge totul din „Șterge contul”.
      </Text>
    </SubScreen>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: "row", gap: 12, padding: 16, borderRadius: 22, backgroundColor: colors.cyanSoft },
  bold: { fontFamily: typography.button.fontFamily },
});
