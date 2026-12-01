"use client"
import { useState } from "react"
import Reveal from "./Reveal"
import { site } from "@/content/site"

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>
        const subject = `Portfolio enquiry${data.category ? `: ${data.category}` : ""} from ${data.firstName} ${data.lastName}`
        if (!site.web3formsKey) {
            setStatus("error")
            return
        }
        setStatus("sending")
        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: site.web3formsKey,
                    subject,
                    from_name: `${data.firstName} ${data.lastName}`.trim(),
                    name: `${data.firstName} ${data.lastName}`.trim(),
                    email: data.email,
                    category: data.category,
                    message: data.message,
                    botcheck: "",
                }),
            })
            const json = await res.json().catch(() => ({}))
            if (!res.ok || json.success !== true) throw new Error(json.message || String(res.status))
            setStatus("sent")
            form.reset()
        } catch {
            const body = `${data.message || ""}\n\n${data.firstName} ${data.lastName}\n${data.email || ""}`
            window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
            setStatus("idle")
        }
    }

    return (
        <form onSubmit={onSubmit}>
            <div className="pair">
                <Reveal className="field">
                    <label className="body-2" htmlFor="firstName">First Name*</label>
                    <input id="firstName" name="firstName" placeholder="Your first name" required autoComplete="given-name" />
                </Reveal>
                <Reveal className="field">
                    <label className="body-2" htmlFor="lastName">Last Name*</label>
                    <input id="lastName" name="lastName" placeholder="Your last name" required autoComplete="family-name" />
                </Reveal>
            </div>
            <div className="pair">
                <Reveal className="field">
                    <label className="body-2" htmlFor="category">Category</label>
                    <select id="category" name="category" defaultValue="">
                        <option value="" disabled>
                            Select a topic
                        </option>
                        <option>Internship</option>
                        <option>Collaboration</option>
                        <option>Design opportunity</option>
                    </select>
                </Reveal>
                <Reveal className="field">
                    <label className="body-2" htmlFor="email">Email*</label>
                    <input id="email" name="email" type="email" required placeholder="Your email" autoComplete="email" />
                </Reveal>
            </div>
            <Reveal className="field">
                <label className="body-2" htmlFor="message">Message*</label>
                <textarea id="message" name="message" required placeholder="Tell me about your idea" />
            </Reveal>
            <Reveal style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <button className="arrow-link full" type="submit" disabled={status === "sending"}>
                    <span className="al-content">
                        <span className="body-1">{status === "sending" ? "Sending…" : status === "sent" ? "Message sent ✓" : "Send message"}</span>
                        <span className="al-icon" aria-hidden="true">
                            <i />
                            <i />
                        </span>
                    </span>
                    <span className="al-underline" />
                </button>
                {status === "sent" && <p className="status" role="status">Thank you. I’ll get back to you soon.</p>}
                {status === "error" && <p className="status" role="alert">Something went wrong. Please email me at {site.contactEmail} or reach out on LinkedIn.</p>}
            </Reveal>
        </form>
    )
}
