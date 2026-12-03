import { socialImage, socialSize } from "@/lib/socialImage";
export const alt = "Adhvaid MV — Brand Strategy & Marketing portfolio";
export const size = socialSize;
export const contentType = "image/png";
export default function Image() {
  return socialImage("Ideas shaped by understanding people.", "Selected work");
}
