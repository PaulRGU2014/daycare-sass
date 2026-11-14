import "../scss/global.scss";
import SchoolPage, { schoolMetadata } from "@/components/SchoolPage/SchoolPage";

export function generateMetadata() {
  return schoolMetadata("/");
}

export default function Page() {
  return <SchoolPage pathname="/" />;
}
