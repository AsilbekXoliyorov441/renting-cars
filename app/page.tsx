import Brands from "@/components/Brands";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import api from "@/utils/api";

function getYoutubeEmbed(url: string) {
  if (!url) return "";

  const params =
    "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1";

  // shorts: youtube.com/shorts/ID
  if (url.includes("/shorts/")) {
    const id = url.split("/shorts/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${id}${params}&playlist=${id}`;
  }

  // standard: youtube.com/watch?v=ID
  if (url.includes("watch?v=")) {
    const id = url.split("v=")[1].split("&")[0];
    return `https://www.youtube.com/embed/${id}${params}&playlist=${id}`;
  }

  // share link: youtu.be/ID
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${id}${params}&playlist=${id}`;
  }

  // already embed
  if (url.includes("youtube.com/embed/")) return url;

  return "";
}

const HomePage = async () => {
  const { data: cars } = await api({ url: "cars" });

  // Find first car that has a video
  const carWithVideo = cars?.find((c: any) => c.videos?.length > 0);
  const featuredCar = carWithVideo || cars?.[0];
  const video = getYoutubeEmbed(featuredCar?.videos?.[0] || "");

  return (
    <>
      <HeroSlider cars={cars || []} />
      <Brands/>
    </>
  );
};

export default HomePage;
