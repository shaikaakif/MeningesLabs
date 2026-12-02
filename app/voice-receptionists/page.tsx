import type { Metadata } from "next";
import VoicePage, { voiceMetadata } from "../voice-page";
import { voicePages } from "../voice-content";

const data = voicePages["voice-receptionists"];

export const metadata: Metadata = voiceMetadata(data, "/voice-receptionists");

export default function Page() {
  return <VoicePage data={data} path="/voice-receptionists" />;
}
