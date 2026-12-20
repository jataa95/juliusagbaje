import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { site, works } from "@/content/works";
import "./globals.css";

const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = `${site.name} — Painter`;
const description =
  "Julius Agbaje is a painter. Acrylic canvases of figures crowned with knotted pipes, heads open to the sky, and empty chairs with their arms held out — plus drawings, process and enquiries.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  keywords: ["Julius Agbaje", "painter", "acrylic painting", "contemporary art", "The Pipes That Bind Us", "surrealism", "Black artists"],
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/works/yankee-dreams-i.webp", width: 1175, height: 1792, alt: "Yankee Dreams I by Julius Agbaje" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/works/yankee-dreams-i.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f4ede4" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Painter",
  url: site.url,
  sameAs: [site.instagram],
  subjectOf: works.map((w) => ({
    "@type": "VisualArtwork",
    name: w.title,
    artMedium: w.medium,
    ...(w.year ? { dateCreated: String(w.year) } : {}),
    image: `${site.url}${w.image.src}`,
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
