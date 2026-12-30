import { IndustryPage, industryBySlug } from "../../../components/site/IndustryPage";

const page = industryBySlug("medical-labs")!;
export const metadata = { title: page.title };
export default function Page() {
  return <IndustryPage page={page} />;
}
