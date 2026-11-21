import { Redirect } from "expo-router";

// Deocamdată aplicația pornește pe ecranul cu componente.
// Când facem ecranul Welcome, acesta va deveni prima pagină.
export default function Index() {
  return <Redirect href="/components" />;
}
