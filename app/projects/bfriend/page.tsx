import { ProjectLayout, projectMetadata, Embed, Figure, Flow, LoopingVideo, Overview, Skills, Text } from "@/components/project"
import { meta } from "./meta"

export const metadata = projectMetadata(meta)

export default function Page() {
  return (
    <ProjectLayout meta={meta}>
      <Figure src="/images/BFriend/BFriend.webp" alt="BFriend app screens shown on several phones" />

      <Overview
        items={[
          { label: "Type", value: "Mobile app prototype" },
          { label: "Course", value: "Human-Computer Interaction (undergrad)" },
          { label: "Tools", value: "Figma, paper prototyping" },
          { label: "Year", value: "2026" },
        ]}
      />

      <Text heading="The idea">
        <p>BFriend takes inspiration from dating apps, but instead of people you're shown events. Based on your location and preferences, you can accept, save or reject each event, and when you accept one you're automatically placed in a group chat with the other people attending. It's a similar concept to Eventbrite and Meetup.</p>
      </Text>

      <Text heading="Low-fidelity prototype">
        <p>I started on paper, sketching the screens and flows before moving into Figma.</p>
      </Text>

      <Figure
        src="/images/BFriend/PaperPrototype.webp"
        alt="Paper prototype: screens sketched on sticky notes laid out on a table"
        caption="Paper prototype of the main screens."
      />

      <LoopingVideo
        src="/videos/BFriend-lofi.mp4"
        alt="Screen recording of the low-fidelity prototype: login, event cards, group chat, calendar and profile"
        caption="Clicking through the low-fidelity Figma prototype."
        phone
      />

      <Flow
        heading="High-fidelity design"
        phone
        steps={[
          {
            src: "/images/BFriend/Welcome.png",
            alt: "BFriend welcome screen with the BFriend logo",
            title: "Welcome",
          },
          {
            src: "/images/BFriend/Login (Hidden Password).png",
            alt: "Login screen with username and password fields",
            title: "Log in",
          },
          {
            src: "/images/BFriend/Home Screen.webp",
            alt: "Event card for an ice skating open hour at Frog Pond, with location, date and price",
            title: "Discover events",
            caption: "Events near you appear one at a time as cards, with the location, date, price and details.",
          },
          {
            src: "/images/BFriend/Event Accept.png",
            alt: "Event card tilting away with a check mark",
            title: "Accept",
            caption: "Accepting an event automatically adds you to a group chat with the other people attending.",
          },
          {
            src: "/images/BFriend/Event Reject.png",
            alt: "Event card tilting away with a cross",
            title: "Reject",
            caption: "Not interested? Reject the event and the next one appears.",
          },
          {
            src: "/images/BFriend/Event List.png",
            alt: "List of events with Current, Past and Saved tabs",
            title: "Your events",
            caption: "Accepted and saved events are collected in Current, Past and Saved tabs.",
          },
          {
            src: "/images/BFriend/Group Chat w Keyboard.png",
            alt: "Group chat for the ice skating event",
            title: "Group chat",
            caption: "Every accepted event has its own group chat with the other attendees.",
          },
          {
            src: "/images/BFriend/Calendar.png",
            alt: "Calendar showing an upcoming dodgeball tournament",
            title: "Calendar",
            caption: "A calendar view of the events you've signed up for.",
          },
        ]}
      />

      <Embed
        url="https://embed.figma.com/proto/zKTOjnjllSEUN7Whx1nmOV/BFriend?node-id=249-2853&viewport=356%2C191%2C0.07&scaling=scale-down&content-scaling=fixed&starting-point-node-id=241%3A1254&page-id=241%3A1161&show-proto-sidebar=1&embed-host=share"
        aspect="aspect-video"
        title="BFriend live"
        caption="High-fidelity Figma prototype. Click through it here."
      />

      <Skills items={meta.skills} />
    </ProjectLayout>
  )
}
