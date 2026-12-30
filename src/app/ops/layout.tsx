import { OpsShell } from "../../components/OpsShell";

export const metadata = {
  title: "Claim",
  robots: { index: false, follow: false },
};

export default function OpsLayout({ children }: { children: React.ReactNode }) {
  return <OpsShell>{children}</OpsShell>;
}
