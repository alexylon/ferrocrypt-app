import type { ComponentType, SVGProps } from "react";
import { Apple, Linux, Windows } from "../components/Icons";

const RELEASES_URL = "https://github.com/alexylon/ferrocrypt/releases/latest";

export interface DownloadLink {
  label: string;
  href: string;
}

export interface Platform {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  name: string;
  artifacts: string;
  note: string;
  downloads: DownloadLink[];
}

export const platforms: Platform[] = [
  {
    Icon: Apple,
    name: "macOS",
    artifacts: ".app · Apple silicon & Intel",
    note: "On first run, allow it from Privacy & Security.",
    downloads: [{ label: "Download", href: RELEASES_URL }],
  },
  {
    Icon: Linux,
    name: "Linux",
    artifacts: ".deb · x86-64 | Snap · x86-64 & ARM64",
    note: "The .deb is for Debian and Ubuntu. The Snap works on most distributions.",
    downloads: [
      {
        label: ".deb",
        href: `${RELEASES_URL}/download/FerroCrypt-x86_64-unknown-linux-gnu.deb`,
      },
      { label: "Snap Store", href: "https://snapcraft.io/ferrocrypt" },
    ],
  },
  {
    Icon: Windows,
    name: "Windows",
    artifacts: ".msi installer · x86-64",
    note: "Not code-signed, so SmartScreen may warn on first run.",
    downloads: [{ label: "Download", href: RELEASES_URL }],
  },
];
