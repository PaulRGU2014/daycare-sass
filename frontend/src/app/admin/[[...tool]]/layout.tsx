// import "../scss/global.scss";
import { Lato } from "next/font/google";

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <>{children}</>
  );
}
