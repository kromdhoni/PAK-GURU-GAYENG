import React from "react";
import { Composition } from "remotion";
import { Bug1947Video } from "./compositions/Bug1947Video";
import { Cloud3DVideo } from "./compositions/Cloud3DVideo";
import { FiberOptikVideo } from "./compositions/FiberOptikVideo";
import {
  IP24_TRANSITION_FRAMES,
  IpSubnet24Video,
} from "./compositions/IpSubnet24Video";
import { JuiceJacking3DVideo } from "./compositions/JuiceJacking3DVideo";
import {
  CROSSOVER_TRANSITION_FRAMES,
  KabelCrossoverVideo,
} from "./compositions/KabelCrossoverVideo";
import {
  KabelStraightVideo,
  STRAIGHT_TRANSITION_FRAMES,
} from "./compositions/KabelStraightVideo";
import { KlikLinkVideo } from "./compositions/KlikLinkVideo";
import { LaptopLemotVideo } from "./compositions/LaptopLemotVideo";
import { PerangkatJaringanVideo } from "./compositions/PerangkatJaringanVideo";
import { PhishingVideo, TRANSITION_FRAMES } from "./compositions/PhishingVideo";
import { Qwerty1873Video } from "./compositions/Qwerty1873Video";
import {
  HISTORY_TRANSITION_FRAMES,
  SejarahWifiVideo,
} from "./compositions/SejarahWifiVideo";
import { Sinyal5G3DVideo } from "./compositions/Sinyal5G3DVideo";
import { TikTokStarter } from "./compositions/TikTokStarter";
import {
  WIFIHACK_TRANSITION_FRAMES,
  WifiHackVideo,
} from "./compositions/WifiHackVideo";
import { WifiLemotVideo } from "./compositions/WifiLemotVideo";
import bug1947Data from "./data/bug1947Data.json";
import cloud3dData from "./data/cloud3dData.json";
import fiberOptikData from "./data/fiberOptikData.json";
import ipSubnet24Data from "./data/ipSubnet24Data.json";
import juiceJackingData from "./data/juiceJackingData.json";
import kabelCrossoverData from "./data/kabelCrossoverData.json";
import kabelStraightData from "./data/kabelStraightData.json";
import klikLinkData from "./data/klikLinkData.json";
import laptopLemotData from "./data/laptopLemotData.json";
import perangkatJaringanData from "./data/perangkatJaringanData.json";
import phishingData from "./data/phishingData.json";
import qwerty1873Data from "./data/qwerty1873Data.json";
import sejarahWifiData from "./data/sejarahWifiData.json";
import sinyal5gData from "./data/sinyal5gData.json";
import wifiHackData from "./data/wifiHackData.json";
import wifiLemotData from "./data/wifiLemotData.json";

const FPS = 30;
const JUICE_JACKING_3D_DURATION_FRAMES = Math.ceil(
  (juiceJackingData.totalDurationMs / 1000) * FPS
);
const WIFIHACK_DURATION_FRAMES =
  wifiHackData.scenes.reduce(
    (sum, s) => sum + Math.round((s.durationMs / 1000) * FPS),
    0
  ) -
  (wifiHackData.scenes.length - 1) * WIFIHACK_TRANSITION_FRAMES +
  12;
const IP24_DURATION_FRAMES =
  ipSubnet24Data.scenes.reduce(
    (sum, s) => sum + Math.round((s.durationMs / 1000) * FPS),
    0
  ) -
  (ipSubnet24Data.scenes.length - 1) * IP24_TRANSITION_FRAMES +
  12;
const KABEL_CROSSOVER_DURATION_FRAMES =
  kabelCrossoverData.scenes.reduce(
    (sum, s) => sum + Math.round((s.durationMs / 1000) * FPS),
    0
  ) -
  (kabelCrossoverData.scenes.length - 1) * CROSSOVER_TRANSITION_FRAMES +
  12;
const KABEL_STRAIGHT_DURATION_FRAMES =
  kabelStraightData.scenes.reduce(
    (sum, s) => sum + Math.round((s.durationMs / 1000) * FPS),
    0
  ) -
  (kabelStraightData.scenes.length - 1) * STRAIGHT_TRANSITION_FRAMES +
  12;
const QWERTY_1873_DURATION_FRAMES = Math.ceil(
  (qwerty1873Data.totalDurationMs / 1000) * FPS
);
const BUG_1947_DURATION_FRAMES = Math.ceil(
  (bug1947Data.totalDurationMs / 1000) * FPS
);
const SINYAL_5G_3D_DURATION_FRAMES = Math.ceil(
  (sinyal5gData.totalDurationMs / 1000) * FPS
);
const CLOUD_3D_DURATION_FRAMES = Math.ceil(
  (cloud3dData.totalDurationMs / 1000) * FPS
);
const SEJARAH_WIFI_DURATION_FRAMES =
  sejarahWifiData.scenes.reduce(
    (sum, s) => sum + Math.round((s.durationMs / 1000) * FPS),
    0
  ) -
  (sejarahWifiData.scenes.length - 1) * HISTORY_TRANSITION_FRAMES +
  12;
const PHISHING_DURATION_FRAMES =
  phishingData.scenes.reduce(
    (sum, s) => sum + Math.round((s.durationMs / 1000) * FPS),
    0
  ) -
  (phishingData.scenes.length - 1) * TRANSITION_FRAMES +
  12;
const LAPTOP_LEMOT_DURATION_FRAMES = Math.ceil(
  (laptopLemotData.totalDurationMs / 1000) * FPS
);
const PERANGKAT_JARINGAN_DURATION_FRAMES = Math.ceil(
  (perangkatJaringanData.totalDurationMs / 1000) * FPS
);
const FIBER_OPTIK_DURATION_FRAMES = Math.ceil(
  (fiberOptikData.totalDurationMs / 1000) * FPS
);
const WIFI_LEMOT_DURATION_FRAMES = Math.ceil(
  (wifiLemotData.totalDurationMs / 1000) * FPS
);
const KLIK_LINK_DURATION_FRAMES = Math.ceil(
  (klikLinkData.totalDurationMs / 1000) * FPS
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="JuiceJacking3DVideo"
        component={JuiceJacking3DVideo}
        durationInFrames={JUICE_JACKING_3D_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="WifiHackVideo"
        component={WifiHackVideo}
        durationInFrames={WIFIHACK_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="IpSubnet24Video"
        component={IpSubnet24Video}
        durationInFrames={IP24_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KabelCrossoverVideo"
        component={KabelCrossoverVideo}
        durationInFrames={KABEL_CROSSOVER_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KabelStraightVideo"
        component={KabelStraightVideo}
        durationInFrames={KABEL_STRAIGHT_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Qwerty1873Video"
        component={Qwerty1873Video}
        durationInFrames={QWERTY_1873_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Bug1947Video"
        component={Bug1947Video}
        durationInFrames={BUG_1947_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Sinyal5G3DVideo"
        component={Sinyal5G3DVideo}
        durationInFrames={SINYAL_5G_3D_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cloud3DVideo"
        component={Cloud3DVideo}
        durationInFrames={CLOUD_3D_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="SejarahWifiVideo"
        component={SejarahWifiVideo}
        durationInFrames={SEJARAH_WIFI_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PhishingVideo"
        component={PhishingVideo}
        durationInFrames={PHISHING_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="LaptopLemotVideo"
        component={LaptopLemotVideo}
        durationInFrames={LAPTOP_LEMOT_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PerangkatJaringanVideo"
        component={PerangkatJaringanVideo}
        durationInFrames={PERANGKAT_JARINGAN_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="FiberOptikVideo"
        component={FiberOptikVideo}
        durationInFrames={FIBER_OPTIK_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="WifiLemotVideo"
        component={WifiLemotVideo}
        durationInFrames={WIFI_LEMOT_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KlikLinkVideo"
        component={KlikLinkVideo}
        durationInFrames={KLIK_LINK_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="TikTokStarter"
        component={TikTokStarter}
        durationInFrames={240}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
