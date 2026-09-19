import { redirect } from "next/navigation";

export default function CampsRedirectPage() {
  redirect("/evenimente?tip=tabere");
}
