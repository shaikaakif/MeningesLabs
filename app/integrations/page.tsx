import type { Metadata } from "next";
import VoicePage, { voiceMetadata } from "../voice-page";
import { voicePages } from "../voice-content";

const data = voicePages.integrations;

export const metadata: Metadata = voiceMetadata(data, "/integrations");

export default function Page() {
  return <VoicePage data={data} path="/integrations" />;
}
