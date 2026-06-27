import { redirect } from "next/navigation";

export default function RootPage() {
  // Frame has no landing page. Push directly to the app layer.
  redirect("/dashboard");
}