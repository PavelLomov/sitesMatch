import HeroScrollVideo from "@/components/ui/scroll-animated-video";

export default function AnimBlock01() {
  return (
    <HeroScrollVideo
      title="Scroll Animated Video"
      subtitle="Subtitle"
      meta="Q3 • 2025"
      media="https://videos.pexels.com/video-files/6151238/6151238-hd_1920_1080_30fps.mp4"
      overlay={{
        caption: "PROJECT • 07",
        heading: "Clarity in Motion",
        paragraphs: ["A focused reel highlighting interaction, craft, and intent."],
      }}
    />
  );
}
