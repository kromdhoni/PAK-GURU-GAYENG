import React from "react";
import { Composition } from "remotion";
import { AntibullyingVideo, TRANSITION_FRAMES as ANTIBULLYING_TRANSITION_FRAMES } from "./compositions/AntibullyingVideo";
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
import {
  durationFromScenesWithTransitions,
  durationFromTotalMs,
} from "./lib/duration";
import antibullyingData from "./data/antibullyingData.json";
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
const ANTIBULLYING_DURATION_FRAMES = durationFromScenesWithTransitions(
  antibullyingData.scenes,
  ANTIBULLYING_TRANSITION_FRAMES,
  FPS
);
const JUICE_JACKING_3D_DURATION_FRAMES = durationFromTotalMs(
  juiceJackingData.totalDurationMs,
  FPS
);
const WIFIHACK_DURATION_FRAMES = durationFromScenesWithTransitions(
  wifiHackData.scenes,
  WIFIHACK_TRANSITION_FRAMES,
  FPS
);
const IP24_DURATION_FRAMES = durationFromScenesWithTransitions(
  ipSubnet24Data.scenes,
  IP24_TRANSITION_FRAMES,
  FPS
);
const KABEL_CROSSOVER_DURATION_FRAMES = durationFromScenesWithTransitions(
  kabelCrossoverData.scenes,
  CROSSOVER_TRANSITION_FRAMES,
  FPS
);
const KABEL_STRAIGHT_DURATION_FRAMES = durationFromScenesWithTransitions(
  kabelStraightData.scenes,
  STRAIGHT_TRANSITION_FRAMES,
  FPS
);
const QWERTY_1873_DURATION_FRAMES = durationFromTotalMs(
  qwerty1873Data.totalDurationMs,
  FPS
);
const BUG_1947_DURATION_FRAMES = durationFromTotalMs(
  bug1947Data.totalDurationMs,
  FPS
);
const SINYAL_5G_3D_DURATION_FRAMES = durationFromTotalMs(
  sinyal5gData.totalDurationMs,
  FPS
);
const CLOUD_3D_DURATION_FRAMES = durationFromTotalMs(
  cloud3dData.totalDurationMs,
  FPS
);
const SEJARAH_WIFI_DURATION_FRAMES = durationFromScenesWithTransitions(
  sejarahWifiData.scenes,
  HISTORY_TRANSITION_FRAMES,
  FPS
);
const PHISHING_DURATION_FRAMES = durationFromScenesWithTransitions(
  phishingData.scenes,
  TRANSITION_FRAMES,
  FPS
);
const LAPTOP_LEMOT_DURATION_FRAMES = durationFromTotalMs(
  laptopLemotData.totalDurationMs,
  FPS
);
const PERANGKAT_JARINGAN_DURATION_FRAMES = durationFromTotalMs(
  perangkatJaringanData.totalDurationMs,
  FPS
);
const FIBER_OPTIK_DURATION_FRAMES = durationFromTotalMs(
  fiberOptikData.totalDurationMs,
  FPS
);
const WIFI_LEMOT_DURATION_FRAMES = durationFromTotalMs(
  wifiLemotData.totalDurationMs,
  FPS
);
const KLIK_LINK_DURATION_FRAMES = durationFromTotalMs(
  klikLinkData.totalDurationMs,
  FPS
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AntibullyingVideo"
        component={AntibullyingVideo}
        durationInFrames={ANTIBULLYING_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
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
