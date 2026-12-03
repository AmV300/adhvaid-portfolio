import { socialImage, socialSize } from "@/lib/socialImage";
export const alt = "Care, Not Compromise — independent concept by Adhvaid MV";
export const size = socialSize;
export const contentType = "image/png";
export default function Image() {
  return socialImage("Care, Not Compromise", "Aldi UK · Independent concept", "#18314a");
}
