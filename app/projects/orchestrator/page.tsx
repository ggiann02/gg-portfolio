import { ProjectLayout, projectMetadata, Figure, Flow, Overview, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Text heading="The product">
        <p>Orchestrator is Boosha AI's AI-powered platform that matches client investment needs with market trends. I designed and shipped its UI, taking the product from early Figma concepts to a polished, production interface.</p>
      </Text>

      <Overview
        items={[
          { label: "Role", value: "Frontend Developer & UI Designer" },
          { label: "Company", value: "Boosha AI" },
          { label: "Worked with", value: "Founders" },
          { label: "Year", value: "2026" },
        ]}
      />

      <Figure src="/images/Orchestrator/Dashboard.webp" alt="Orchestrator homepage" />

      <Text heading="What I did">
        <p>I refined interaction and visual detail across the core user flows, translating fintech requirements into clearer, more intuitive experiences for financial advisors and their clients.</p>
        <p>As the team's sole designer-developer, I worked directly with the founders to shape product and design decisions end to end, and owned UI quality and polish.</p>
      </Text>

      <Flow
        heading="The onboarding flow"
        steps={[
          {
            src: "/images/Orchestrator/Dashboard.webp",
            alt: "Main Dashboard",
            title: "Dashboard",
            caption: "Initial dashboard showing total orchestrations, recent activity, and quick access to key features.",
          },
          {
            src: "/images/Orchestrator/Orchestrations.png",
            alt: "List of orchestrations with status filters",
            title: "All orchestrations",
            caption: "Advisors see every orchestration at a glance and can filter by status: profiling, in progress or completed.",
          },
          {
            src: "/images/Orchestrator/Vault.png",
            alt: "Creating the local encrypted vault",
            title: "Create the vault",
            caption: "On first use, the advisor creates an encrypted vault that lives only on their computer and maps client codes to real names, so no personal data leaves the browser.",
          },
          {
            src: "/images/Orchestrator/Sblocca.png",
            alt: "Unlocking the vault with a passphrase",
            title: "Unlock the vault",
            caption: "Returning advisors unlock the vault with their passphrase.",
          },
          {
            src: "/images/Orchestrator/Importo.png",
            alt: "Onboarding step asking for the investment amount, with a live summary panel",
            title: "Investment amount",
            caption: "Onboarding asks one question at a time, while a live summary on the right fills in as the advisor answers.",
          },
          {
            src: "/images/Orchestrator/VAR.png",
            alt: "Onboarding step asking for the maximum acceptable VaR",
            title: "Risk tolerance",
            caption: "The maximum annual percentage loss the client is willing to accept.",
          },
          {
            src: "/images/Orchestrator/MIFID.png",
            alt: "Uploading the MiFID questionnaire PDF",
            title: "MiFID questionnaire",
            caption: "The MiFID PDF is read and anonymised on the advisor's device; only anonymised text reaches the server.",
          },
          {
            src: "/images/Orchestrator/Registrazione.png",
            alt: "Recording the client's answers by voice",
            title: "Voice answers",
            caption: "The advisor can record the client's answers by voice, or type them instead.",
          },
          {
            src: "/images/Orchestrator/Pipeline.png",
            alt: "Five-level analysis pipeline ready to launch",
            title: "Launch the pipeline",
            caption: "The finished profile runs through a five-level pipeline of specialist reviews, from macroeconomic analysis to fund selection and the final report.",
          },
        ]}
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
