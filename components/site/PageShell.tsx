import Header from "./Header";
import Footer from "./Footer";
import { CheckPill } from "./Floating";

/** `newsletter={false}` leaves the footer signup off a page that already has one. */
export default function PageShell({ children, newsletter = true }: { children: React.ReactNode; newsletter?: boolean }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <Footer newsletter={newsletter} />
      <CheckPill />
    </>
  );
}
