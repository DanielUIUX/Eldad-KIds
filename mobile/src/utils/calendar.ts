// „Adaugă în calendar”: deschide calendarul telefonului cu evenimentul deja completat
// (titlu, zi, oră, loc). Părintele doar apasă „Salvează”. Nu cerem acces la calendar.
import * as Calendar from "expo-calendar/legacy";
import { Alert } from "react-native";

import type { AppEvent } from "@/data/events";

/** Câte ore ținem un eveniment de o zi, dacă nu știm ora de final. */
const DEFAULT_HOURS = 3;

export async function addEventToCalendar(e: AppEvent) {
  const [y, m, d] = e.start.split("-").map(Number);
  const time = /^(\d{1,2}):(\d{2})$/.exec(e.time);
  const days = /^(\d+)\s*zile?$/.exec(e.time);

  let startDate: Date;
  let endDate: Date;
  let allDay = false;
  if (time) {
    // Eveniment de o zi, cu oră de început.
    startDate = new Date(y, m - 1, d, Number(time[1]), Number(time[2]));
    endDate = new Date(startDate.getTime() + DEFAULT_HOURS * 3_600_000);
  } else {
    // Tabără de mai multe zile („4 zile”) sau oră necunoscută: toată ziua.
    allDay = true;
    startDate = new Date(y, m - 1, d);
    endDate = new Date(y, m - 1, d + (days ? Number(days[1]) - 1 : 0), 23, 59);
  }

  try {
    await Calendar.createEventInCalendarAsync({
      title: e.title,
      startDate,
      endDate,
      allDay,
      location: `${e.location}, ${e.city}`,
      notes: `${e.summary}\n\nEldad Kids · ${e.typeLabel}`,
    });
  } catch {
    Alert.alert("Calendar", "Nu am putut deschide calendarul telefonului. Adaugă evenimentul manual.");
  }
}
