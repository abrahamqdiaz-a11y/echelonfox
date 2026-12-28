import PageShell from "@/components/site/PageShell";
import FitChecklist from "@/components/site/FitChecklist";
import { ClosingCta, NoteFromAbe, PageHero, SectionHead } from "@/components/site/sections";
import { MeetTeam } from "@/components/site/offer";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About EchelonFox: the team behind your website tools",
  "EchelonFox is the team behind your website’s sales tools, with direct access to founder Abe Quinn. We set up and manage lead capture, AI chat and follow-up on the websites small businesses already have.",
  "/about",
);

export default function About() {
  return (
    <PageShell>
      <PageHero
        title="Real people. ((Useful)) tools."
        intro="We set up and manage the tools that help small businesses win more customers from the website they already have. You get a team that handles the work, and a founder you can talk to."
        eyebrow="About"
        trail={[["About"]]}
      />

      <MeetTeam />

      <NoteFromAbe />

      <section className="section" id="fit" aria-labelledby="fit-title">
        <div className="container">
          <SectionHead
            eyebrow="Are we a fit?"
            title="Tick what ((sounds like you))"
            intro="Each tick moves the fox a little further along the trail. No email address required."
            id="fit-title"
          />
          <FitChecklist />
        </div>
      </section>

      <ClosingCta />
    </PageShell>
  );
}
