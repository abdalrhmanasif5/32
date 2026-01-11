import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { AnimatedBackground } from "@/components/site/animated-background";
import { FloatingContact } from "@/components/site/floating-contact";
import { getSetting, DEFAULT_SETTINGS, type ContactSetting } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const contact = await getSetting<ContactSetting>("contact", DEFAULT_SETTINGS.contact);
  return (
    <div className="relative min-h-dvh">
      <AnimatedBackground className="z-0" />
      <div className="relative z-10">
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </div>
      <FloatingContact
        phonePrimary={contact.phones?.[0] ?? ""}
        phoneSecondary={contact.phones?.[1]}
      />
    </div>
  );
}

