import { SiteFooter } from "../../components/site/SiteFooter";
import { SiteHeader } from "../../components/site/SiteHeader";
import "../site.css";

export const metadata = {
  icons: { icon: "/site/logo-mark.png" },
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="df">
      <a className="df-skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
    </div>
  );
}
