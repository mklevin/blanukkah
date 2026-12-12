import LiveIndicator from "@/app/components/live";
import VoteShareMenorah from "@/app/components/meters/menorah";
import NationalElectionMap from "@/app/components/races/national";
import NortheastRace from "@/app/components/races/northeast/northeast";
import MidwestRace from "@/app/components/races/midwest/midwest";
import SouthRace from "@/app/components/races/south/south";
import WestRace from "@/app/components/races/west/west";
import Link from "next/link";
import { isLive } from "./components/data/isLive";

const LiveSubtitle = (
  <div className="subtext">
    Polls close Dec 11th! Use the Meneedle<span className="trademark">®</span> to keep tabs on the vote, or the map to dig into results by region.
          Tap the button at the top of the page to cast your vote!
  </div>
);

const EndedSubtitle = (
  <div className="subtext">
    Thanks for voting, and congratulations to President-elect Scottish sweater! Use the Meneedle<span className="trademark">®</span> and our infographics
    below for more details on how the final vote broke down.
  </div>
)

export default function Home() {
  var isElectionLive = isLive();

  return (
    <div className="results">
      <div id="presidential">
        <LiveIndicator isLive={isElectionLive} />
        <h1>Hanukkah List Presidential Election</h1>
        {isElectionLive ? LiveSubtitle : EndedSubtitle}

        <VoteShareMenorah />

        <div className="map">
          <NationalElectionMap />
        </div>
      </div>

      <div className="senatorials">
        <h2>Senate elections</h2>
        <div className="subtext">
          Use the election trackers below to keep tabs on the races that matter to you, or tap the arrows to see what our expert political pundits have to say. Check out our <Link href="/candidates/">voter guide</Link> for more about each race.
        </div>
        <NortheastRace />
        <div className="subdivider" />
        <MidwestRace />
        <div className="subdivider" />
        <SouthRace />
        <div className="subdivider" />
        <WestRace />
      </div>
    </div>
  );
}