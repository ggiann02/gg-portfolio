import { ProjectLayout, projectMetadata, Figure, Flow, Links, Overview, Quote, Skills, Stats, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

const D = "/images/Lapse/"

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Figure src={`${D}cover.webp`} alt="Lapse: How much have you actually used Netflix lately?" />

      <Overview
        items={[
          { label: "Context", value: "UCL × Checkout.com industry project" },
          { label: "Theme", value: "Agentic commerce" },
          { label: "My role", value: "Survey research, design iteration, evaluation, report" },
          { label: "Team", value: "5 people · 2026" },
        ]}
      />

      <Text heading="The problem">
        <p>
          Subscriptions are easy to sign up to and hard to cancel. People forget about them, and the costs add up:
          an estimated £1.6bn is spent each year on 9.7 million unwanted UK subscriptions (UK Department for
          Business &amp; Trade). Cancellation flows don&apos;t help, with guilt-trip questions, last-minute
          discounts and confirmation screens designed to make you stay.
        </p>
      </Text>

      <Figure
        src={`${D}problem.webp`}
        alt="Cancellation flows from Paramount+, YouTube, Netflix and ChatGPT, designed to make people stay; £1.6bn is spent each year on 9.7 million unwanted UK subscriptions"
        caption="Real cancellation flows: survey questions, extra confirmation steps and free-month offers."
      />

      <Text heading="Research">
        <p>
          I ran a quantitative survey in Qualtrics on people&apos;s subscription habits and how much they would
          trust an AI agent to act for them. The results made the problem personal:
        </p>
      </Text>

      <Stats
        items={[
          { value: "100%", label: "were charged for something they forgot about in the last 12 months, 40% more than once" },
          { value: "60%", label: "lost over £10 on subscriptions they forgot about" },
          { value: "80%", label: "had a free trial turn into a paid subscription" },
        ]}
      />

      <Text heading="Why now">
        <ul>
          <li>
            <strong>Agents can act.</strong> 3% of transactions already involve AI agents, according to 400 UK and US
            merchant heads of payments, and 89% are preparing for more.
          </li>
          <li>
            <strong>The law is changing.</strong> The UK&apos;s DMCC subscription rules, coming in 2027, require
            reminders, an easier exit and a 14-day cooling-off period.
          </li>
          <li>
            <strong>Users want control.</strong> People want agents to save them time and money, but aren&apos;t ready
            to let them act alone.
          </li>
        </ul>
        <p>
          Existing tools like Rocket Money, Emma and Snoop track recurring payments and point you to the provider.
          Our opportunity was to connect payment <em>and</em> usage signals, recommend a cancellation, get the
          user&apos;s approval, and then follow through.
        </p>
      </Text>

      <Quote>Lapse notices the subscriptions you&apos;ve stopped using, and cancels them only if you say so.</Quote>

      <Text heading="Designing how much the agent can do">
        <p>
          From the survey findings I defined three design requirements for an agent that cancels only with the
          user&apos;s approval, and we iterated on three designs with different levels of agent autonomy. The final
          design works in three steps.
        </p>
      </Text>

      <Figure
        src={`${D}notices-asks-acts.webp`}
        alt="Three phones: 1 Notices, tracks real usage not just payments; 2 Asks, keeps the human in the loop at all times; 3 Acts, cancels your subscription for you"
      />

      <Flow
        heading="The walkthrough"
        phone
        steps={[
          {
            src: `${D}01-notification.webp`,
            alt: "Lock screen notification from Lapse: Still want Netflix? You haven't watched Netflix in 3 months, but you've paid £32.97 in that time.",
            title: "A nudge, not an action",
            caption: "Lapse notices three months without watching Netflix, and asks rather than acts.",
          },
          {
            src: `${D}02-conversation.webp`,
            alt: "Lapse chat explaining the unused subscription, with View usage and Manage subscription buttons",
            title: "The conversation",
            caption: "Tapping the notification opens a chat with Lapse, with clear next steps.",
          },
          {
            src: `${D}03-usage.webp`,
            alt: "Netflix usage history chart showing 0 hours watched in the last 3 months",
            title: "Explain the why",
            caption: "Every flag is backed by evidence: a usage graph showing 0 hours in the last three months.",
          },
          {
            src: `${D}04-calculating.webp`,
            alt: "Lapse calculating savings, noting no changes have been made",
            title: "Calculating savings",
            caption: "Lapse says what it's doing, and that nothing has changed yet.",
          },
          {
            src: `${D}05-savings.webp`,
            alt: "Lapse explaining that cancelling could avoid £131.88 over 12 months",
            title: "What you'd save",
            caption: "£131.88 over 12 months, with the reminder that nothing changes until you confirm.",
          },
          {
            src: `${D}06-manage.webp`,
            alt: "Options to switch plan or cancel Netflix",
            title: "Your choice",
            caption: "Cancelling isn't the only option: the user can also switch to a cheaper plan.",
          },
          {
            src: `${D}07-switch-plan.webp`,
            alt: "Preview of switching Netflix plan",
            title: "Switch plan",
            caption: "A preview of changing plans instead of cancelling.",
          },
          {
            src: `${D}08-confirm-cancel.webp`,
            alt: "Cancellation confirmation explaining when the account renews and what happens to access",
            title: "Clear consequences",
            caption: "Before anything happens, Lapse spells out what cancelling means, with an easy 'Not now'.",
          },
          {
            src: `${D}09-cancelling.webp`,
            alt: "Lapse processing the cancellation",
            title: "Acting on approval",
            caption: "Only after explicit confirmation does Lapse carry out the cancellation.",
          },
          {
            src: `${D}10-cancelled.webp`,
            alt: "Cancellation complete, with a Recovery options button",
            title: "Done",
            caption: "The result is confirmed, with a way back if it was a mistake.",
          },
          {
            src: `${D}11-recovery.webp`,
            alt: "Preview of reactivating the subscription",
            title: "Easy to undo",
            caption: "Recovery options make any mistake reversible.",
          },
        ]}
      />

      <Text heading="The service ecosystem">
        <p>
          Lapse only works by connecting separate actors: the user gives consent and approval, payment services
          provide recurring-payment signals, merchants provide usage data and carry out the cancellation, and the
          agent analyses and coordinates between them. It depends on user-authorised data access, merchant
          cooperation and a confirmed cancellation status.
        </p>
      </Text>

      <Figure
        src={`${D}service-ecosystem.webp`}
        alt="Service ecosystem diagram: User (consent and approval), Lapse AI agent (analyse and coordinate), Merchant (usage and cancellation), Financial and payment services (recurring-payment signals)"
      />

      <Text heading="Evaluation">
        <p>
          We evaluated the walkthrough prototype against Amershi et al.&apos;s 18 Guidelines for Human-AI Interaction
          (CHI &apos;19).
        </p>
        <p>
          <strong>What works:</strong> Lapse asks for consent before cancelling, explains every flag with usage
          data, shows the consequences before cancelling, makes mistakes easy to undo, and lets users correct it
          in free-text chat.
        </p>
        <p>
          <strong>What we&apos;d improve:</strong> an overview of all subscriptions (Lapse shows one at a time), a
          proof-of-cancellation receipt in case of disputes, and showing users exactly what data Lapse monitors.
        </p>
        <p>
          The open question we&apos;d test next: how much monitoring will people accept in exchange for savings?
        </p>
      </Text>

      <Quote>AI identifies. Humans decide. Services act.</Quote>

      <Text heading="Team">
        <p>
          Designed with Mel Briggs, Sahana Motta, Jamie Zhang and Tiantian Ye as part of the MSc in Human-Computer
          Interaction at UCL, in partnership with Checkout.com. I co-authored the team report.
        </p>
      </Text>

      <Links links={[{ label: "View the full presentation (PDF)", href: "/Lapse-presentation.pdf" }]} />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
