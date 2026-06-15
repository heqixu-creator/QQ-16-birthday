import BirthdayExperience from "@/components/BirthdayExperience";
import { MusicProvider } from "@/context/MusicContext";

export default function Home() {
  return (
    <MusicProvider>
      <BirthdayExperience />
    </MusicProvider>
  );
}
