import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.tagline}`;

export default async function OpenGraphImage() {
  const photo = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public", site.photo))).toString("base64")}`;
  const mark = `data:image/svg+xml;base64,${Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 286.2 150.6" width="160" height="84"><path d="M0 0.1 H56.4 L97.8 64.3 L140.3 0 H192.9 L99.7 150.6 H94.4 Z" fill="#F97316"/><path d="M213.4 0.1 H286.2 L266.2 32.6 Q262.6 38.4 255.8 38.4 H185.6 L205.2 4.8 Q208 0.1 213.4 0.1 Z M177.2 53 H239 C268 53 285 75 285 101.1 C285 128.6 263.4 150.6 236.4 150.6 H117 L142.8 110 H234 C238.8 110 242.5 106.2 242.5 101.5 C242.5 96.7 238.8 92.9 234 92.9 H168.8 C163.2 92.9 159.6 89.2 159.6 84.6 Q159.6 82 161 79.7 Z" fill="#EFF1EC"/></svg>').toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#101B17", color: "#FFFFFF" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, width: 760 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} alt="" width={160} height={84} style={{ marginBottom: 40 }} />
        <div style={{ display: "flex", fontSize: 30, color: "#F97316" }}>{site.role}</div>
        <div style={{ display: "flex", fontSize: 88, lineHeight: 1.05, marginTop: 20 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 28, color: "#C4CEC9" }}>Websites · Booking · CRM · ERP · Automation</div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 40 }}>{site.url.replace("https://", "")}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="" width={440} height={630} style={{ objectFit: "cover", objectPosition: "top" }} />
    </div>,
    size,
  );
}
