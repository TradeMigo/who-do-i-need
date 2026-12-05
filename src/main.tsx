import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./styles.css";
import "./shell.css";
import { Shell } from "./ui/Shell";
import { WhoDoINeed } from "./WhoDoINeed";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell repo="who-do-i-need" eyebrow="Free tool for homeowners" title={<>Who do I need <span className="accent">for this job?</span></>}
      lead="Some jobs need a registered trade by law, and some need building regulations sign-off. Pick your job to see who can do it, what to check and the paperwork to keep.">
      <WhoDoINeed />
    </Shell>
  </StrictMode>,
);
