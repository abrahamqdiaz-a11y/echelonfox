import Header from "./Header";
import Footer from "./Footer";
import { CheckPill } from "./Floating";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <Footer />
      <CheckPill />
    </>
  );
}
