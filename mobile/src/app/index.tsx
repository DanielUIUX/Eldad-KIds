import { Redirect } from "expo-router";

import { useSession } from "@/context/session";

// Punctul de pornire: cine n-a ales încă un mod vede Welcome, ceilalți intră pe Acasă.
export default function Index() {
  const { mode } = useSession();
  return <Redirect href={mode ? "/acasa" : "/welcome"} />;
}
