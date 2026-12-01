import { site } from "@/content/site"

export default function ResumeButton({ className = "" }: { className?: string }) {
    return (
        <a href={site.resume} download="Harshita-Chourasia-Resume.pdf" className={"resume-btn " + className} aria-label="Download resume (PDF)">
            <span>Resume</span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M8 2v8.5M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </a>
    )
}
