import "./index.css";
import { Composition, Still } from "remotion";
import { DemoVideo } from "./DemoVideo";
import { ShanairPromo } from "./ShanairPromo";
import { JetSetCampaign } from "./JetSetCampaign";
import { JetSetAuditions } from "./JetSetAudition";
import { JetSetCuts } from "./JetSetCuts";
import { JetSetTwin } from "./JetSetTwin";
import { JetSetTwinCuts } from "./JetSetTwinCuts";
import { ShanairRemotionCommercial } from "./ShanairRemotionCommercial";
import { AurelleCommercial } from "./AurelleCommercial";
import {
  FPS,
  HEIGHT,
  LuxuryReel,
  WIDTH,
  calculateLuxuryReelMetadata,
  defaultLuxuryReelProps,
} from "./luxury/LuxuryReel";
import {
  OldMoneyReel,
  blackwoodPromoProps,
  calculateOldMoneyReelMetadata,
  defaultOldMoneyReelProps,
} from "./oldmoney/OldMoneyReel";
import {
  NyelleReel,
  calculateNyelleReelMetadata,
  defaultNyelleReelProps,
} from "./nyelle/NyelleReel";
import {
  ODYSSEY_DURATION,
  ODYSSEY_FPS,
  ODYSSEY_HEIGHT,
  ODYSSEY_WIDTH,
  OdysseyStickman,
} from "./odyssey/OdysseyStickman";
import {
  STYLE_TEST_DURATION,
  STYLE_TEST_FPS,
  TravelStyleTest,
} from "./styletest/TravelStyleTest";
import { MOTION_TEST_DURATION, MOTION_TEST_FPS, MotionTest } from "./styletest/MotionTest";
import { BAKEOFF_DURATION, BAKEOFF_FPS, BakeOff } from "./styletest/BakeOff";
import {
  EGYPT,
  MOROCCO,
  POSTCARDS_FPS,
  PostcardsEpisode,
  PostcardsSeason,
  SEASON_1,
  TANZANIA,
  VICTORIA_FALLS,
  OKAVANGO,
  NAMIBIA,
  CAPE_TOWN,
  CARTAGENA,
  GALAPAGOS,
  MACHUPICCHU,
  UYUNI,
  KYOTO,
  HALONG,
  ANGKOR,
  CHIANGMAI,
  BALI,
  KATHMANDU,
  AGRA,
  PATAGONIA,
  IGUAZU,
  ATACAMA,
  SEASON_2,
  SEASON_3,
  PostcardsThumbnail,
  PostcardsBanner,
  calculateEpisodeMetadata,
  calculateSeasonMetadata,
  seasonFrames,
  episodeFrames,
} from "./postcards";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <DemoVideo />
      <ShanairPromo />
      <JetSetCampaign />
      <JetSetAuditions />
      <JetSetCuts />
      <JetSetTwin />
      <JetSetTwinCuts />
      <ShanairRemotionCommercial />
      <AurelleCommercial />
      <Composition
        id="LuxuryReel"
        component={LuxuryReel}
        durationInFrames={30 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultLuxuryReelProps}
        calculateMetadata={calculateLuxuryReelMetadata}
      />
      <Composition
        id="OldMoneyReel"
        component={OldMoneyReel}
        durationInFrames={30 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultOldMoneyReelProps}
        calculateMetadata={calculateOldMoneyReelMetadata}
      />
      <Composition
        id="BlackwoodPromo"
        component={OldMoneyReel}
        durationInFrames={30 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={blackwoodPromoProps}
        calculateMetadata={calculateOldMoneyReelMetadata}
      />
      <Composition
        id="NyelleReel"
        component={NyelleReel}
        durationInFrames={30 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={defaultNyelleReelProps}
        calculateMetadata={calculateNyelleReelMetadata}
      />
      <Composition
        id="OdysseyStickman"
        component={OdysseyStickman}
        durationInFrames={ODYSSEY_DURATION}
        fps={ODYSSEY_FPS}
        width={ODYSSEY_WIDTH}
        height={ODYSSEY_HEIGHT}
      />
      <Composition
        id="TravelStyleTest"
        component={TravelStyleTest}
        durationInFrames={STYLE_TEST_DURATION}
        fps={STYLE_TEST_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="MotionTest"
        component={MotionTest}
        durationInFrames={MOTION_TEST_DURATION}
        fps={MOTION_TEST_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BakeOff"
        component={BakeOff}
        durationInFrames={BAKEOFF_DURATION}
        fps={BAKEOFF_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PostcardsMorocco"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(MOROCCO)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: MOROCCO }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsEgypt"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(EGYPT)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: EGYPT }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsTanzania"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(TANZANIA)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: TANZANIA }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsVictoriaFalls"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(VICTORIA_FALLS)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: VICTORIA_FALLS }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsOkavango"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(OKAVANGO)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: OKAVANGO }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsNamibia"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(NAMIBIA)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: NAMIBIA }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsCapeTown"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(CAPE_TOWN)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: CAPE_TOWN }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsSeason1"
        component={PostcardsSeason}
        durationInFrames={seasonFrames(SEASON_1)}
        fps={POSTCARDS_FPS}
        width={1920}
        height={1080}
        defaultProps={{ episodes: SEASON_1 }}
        calculateMetadata={calculateSeasonMetadata}
      />
      <Composition
        id="PostcardsCartagena"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(CARTAGENA)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: CARTAGENA }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsGalapagos"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(GALAPAGOS)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: GALAPAGOS }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsMachuPicchu"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(MACHUPICCHU)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: MACHUPICCHU }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsUyuni"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(UYUNI)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: UYUNI }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsAtacama"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(ATACAMA)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: ATACAMA }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsIguazu"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(IGUAZU)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: IGUAZU }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsPatagonia"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(PATAGONIA)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: PATAGONIA }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsKyoto"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(KYOTO)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: KYOTO }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsHaLong"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(HALONG)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: HALONG }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsAngkor"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(ANGKOR)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: ANGKOR }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsChiangMai"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(CHIANGMAI)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: CHIANGMAI }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsBali"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(BALI)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: BALI }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsKathmandu"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(KATHMANDU)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: KATHMANDU }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsAgra"
        component={PostcardsEpisode}
        durationInFrames={episodeFrames(AGRA)}
        fps={POSTCARDS_FPS}
        width={1080}
        height={1920}
        defaultProps={{ episode: AGRA }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="PostcardsSeason2"
        component={PostcardsSeason}
        durationInFrames={seasonFrames(SEASON_2)}
        fps={POSTCARDS_FPS}
        width={1920}
        height={1080}
        defaultProps={{ episodes: SEASON_2 }}
        calculateMetadata={calculateSeasonMetadata}
      />
      <Still
        id="PostcardsSeason2Thumbnail"
        component={PostcardsThumbnail}
        width={1280}
        height={720}
        defaultProps={{
          episodes: SEASON_2,
          title: "SOUTH AMERICA",
          subtitle: "in 11 minutes",
          season: "Season 2",
          photos: [
            "postcards/cartagena/plates/walls.jpg",
            "postcards/galapagos/plates/iguanas.jpg",
            "postcards/iguazu/plates/falls-plate.jpg",
            "postcards/patagonia/plates/towers-plate.jpg",
          ],
        }}
      />
      <Composition
        id="PostcardsSeason3"
        component={PostcardsSeason}
        durationInFrames={seasonFrames(SEASON_3)}
        fps={POSTCARDS_FPS}
        width={1920}
        height={1080}
        defaultProps={{ episodes: SEASON_3 }}
        calculateMetadata={calculateSeasonMetadata}
      />
      <Still
        id="PostcardsSeason3Thumbnail"
        component={PostcardsThumbnail}
        width={1280}
        height={720}
        defaultProps={{
          episodes: SEASON_3,
          title: "ASIA",
          subtitle: "in 8 minutes",
          season: "Season 3",
          photos: [
            "postcards/kyoto/plates/torii.jpg",
            "postcards/halong/plates/junk.jpg",
            "postcards/kathmandu/plates/stupa.jpg",
            "postcards/agra/plates/sunrise.jpg",
          ],
        }}
      />
      <Still
        id="PostcardsSeason1Thumbnail"
        component={PostcardsThumbnail}
        width={1280}
        height={720}
        defaultProps={{
          episodes: SEASON_1,
          title: "AFRICA",
          subtitle: "in 12 minutes",
          photos: [
            "postcards/morocco/plates/chefchaouen.jpg",
            "postcards/egypt/plates/giza.jpg",
            "postcards/victoria-falls/plates/falls.jpg",
            "postcards/cape-town/plates/boulders.jpg",
          ],
        }}
      />
      <Still
        id="PostcardsChannelBanner"
        component={PostcardsBanner}
        width={2048}
        height={1152}
        defaultProps={{
          background: "postcards/brand/banner-bg.jpg",
          title: "Postcards From...",
          tagline: "Hand-painted travel journals, one place at a time",
          series: "Now showing: Postcards From Africa",
          showSafeArea: false,
        }}
      />
    </>
  );
};
