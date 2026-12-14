import { renderAppMark } from "@/lib/brand/app-mark";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return renderAppMark(size.width, { rounded: true });
}
