import { socialImage, socialSize } from "@/lib/socialImage";
export const alt = "Comfort that doesn’t clock out. — independent concept by Adhvaid MV";
export const size = socialSize;
export const contentType = "image/png";
export default function Image() {
  return socialImage("Comfort that doesn’t clock out.", "Move Softly · Independent concept", "#24372a");
}
