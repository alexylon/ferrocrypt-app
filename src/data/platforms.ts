import type { ComponentType, SVGProps } from "react";
import { Apple, Linux, Windows } from "../components/Icons";

export interface Platform {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  name: string;
  artifacts: string;
  note: string;
  downloadLabel?: string;
  secondaryDownload?: { href: string; label: string };
}

export const platforms: Platform[] = [
  {
    Icon: Apple,
    name: "macOS",
    artifacts: ".app · Apple silicon & Intel",
    note: "On first run, allow it from Privacy & Security.",
  },
  {
    Icon: Linux,
    name: "Linux",
    artifacts: ".deb · Snap",
    note: "Debian/Ubuntu (.deb): x86-64. Snap: x86-64 and ARM64.",
    downloadLabel: "Find the .deb",
    secondaryDownload: { href: "https://snapcraft.io/ferrocrypt", label: "Snap Store" },
  },
  {
    Icon: Windows,
    name: "Windows",
    artifacts: ".msi installer",
    note: "Signed installer · x86_64.",
  },
];
