import type { Metadata, Viewport } from "next"
import "@fontsource/betania-patmos-gdl/400.css"
import "@fontsource-variable/inter/index.css"
import "@fontsource-variable/urbanist/index.css"
import "@fontsource/vt323/latin-400.css"
import "./globals.css"
import Footer from "@/components/Footer"
import SmoothScroll from "@/components/SmoothScroll"
import { site } from "@/content/site"

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: "Harshita Chourasia — Product & UX Designer",
    description:
        "Multidisciplinary design portfolio of Harshita Chourasia: UX/UI, product design, responsible AI, spatial interaction and visual storytelling.",
    openGraph: {
        title: "Harshita Chourasia — Product & UX Designer",
        description: "UX designer turning user insights into scalable products across automotive, SaaS, edtech and healthtech.",
        type: "website",
    },
}

export const viewport: Viewport = {
    themeColor: "#070E1E",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <SmoothScroll />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    )
}
