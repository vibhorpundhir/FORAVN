import { createFileRoute } from "@tanstack/react-router";
import { AmbientBackground } from "@/components/birthday/AmbientBackground";
import { Hero } from "@/components/birthday/Hero";
import { Different } from "@/components/birthday/Different";
import { Letter } from "@/components/birthday/Letter";
import { Wishes } from "@/components/birthday/Wishes";
import { GiftBox } from "@/components/birthday/GiftBox";
import { Closing } from "@/components/birthday/Closing";
import { MusicToggle } from "@/components/birthday/MusicToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Avantika 🤍" },
      { name: "description", content: "Ek chhoti si jagah — sirf tere liye. Happy Birthday, Avantika." },
      { property: "og:title", content: "Happy Birthday, Avantika 🤍" },
      { property: "og:description", content: "Ek chhoti si jagah — sirf tere liye." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <div className="relative z-10">
        <Hero />
        <Different />
        <Letter />
        <Wishes />
        <GiftBox />
        <Closing />
      </div>
      <MusicToggle />
    </main>
  );
}
