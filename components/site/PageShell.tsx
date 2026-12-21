import Header from "./Header";
import Footer from "./Footer";
import { CheckPill, FounderBubble } from "./Floating";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <Footer />
      <FounderBubble />
      <CheckPill />
    </>
  );
}
