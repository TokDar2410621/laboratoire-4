import AjoutPublicationForm from "@/components/AjoutPublicationForm";
import { ajouterPublication } from "./actions";

export default function Page() {
  return <AjoutPublicationForm action={ajouterPublication} />;
}
