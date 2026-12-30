import { IndustryPage, industryBySlug } from "../../../components/site/IndustryPage";

const page = industryBySlug("retailers")!;
export const metadata = { title: page.title };
export default function Page() {
  return <IndustryPage page={page} />;
}
