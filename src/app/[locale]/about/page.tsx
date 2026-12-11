import { legalMetadata } from "@/lib/legal-metadata";
import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Predictive Victory Dynamics Wiki is an independent fan-built hub covering Predictive Victory Dynamics, the limited-time betting event of Genshin Impact Version 7.1 by HoYoverse — daily predictions, the round schedule, Victory Emblem betting mechanics, rewards, scoring and strategy.</p>
      <p>Sixteen teams play a Round of 16 knockout bracket across eight daily rounds of auto-resolved battles: wager Victory Emblems on each match's winner, and rewards scale with your prediction accuracy. This wiki tracks every round while the event runs.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return legalMetadata("/about", locale, "About", "Learn about this independent fan wiki, its purpose and editorial approach.");
}
