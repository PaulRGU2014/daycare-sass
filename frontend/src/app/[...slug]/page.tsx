import "../../scss/global.scss";
import SchoolPage, { schoolMetadata } from "@/components/SchoolPage/SchoolPage";

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return schoolMetadata(`/${slug.join("/")}`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <SchoolPage pathname={`/${slug.join("/")}`} />;
}
