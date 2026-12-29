import { useEffect, useState } from "react";
import { profile } from "./content";

// mailto: does nothing on devices without a mail app, so also copy the address and say so.
export default function EmailLink({ className, children }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    navigator.clipboard?.writeText(profile.email).then(() => setCopied(true), () => {});
  };

  return (
    <a href={`mailto:${profile.email}`} onClick={copy} className={className}>
      {children(copied)}
      <span role="status" className="sr-only">{copied ? "Email address copied" : ""}</span>
    </a>
  );
}
