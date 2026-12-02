import type { Metadata } from "next";
import VoicePage, { voiceMetadata } from "../voice-page";
import { voicePages } from "../voice-content";

const data = voicePages["ai-voice-agents"];

export const metadata: Metadata = voiceMetadata(data, "/ai-voice-agents");

export default function Page() {
  return <VoicePage data={data} path="/ai-voice-agents" />;
}
