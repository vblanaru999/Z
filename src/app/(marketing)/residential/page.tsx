import { IndustryPage, industryBySlug } from "../../../components/site/IndustryPage";

const page = industryBySlug("residential")!;
export const metadata = { title: page.title };
export default function Page() {
  return <IndustryPage page={page} />;
}
