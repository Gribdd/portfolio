import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { FileText, Github, Linkedin, Mail, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { profile } from "./content";
import EmailLink from "./EmailLink";

const external = { target: "_blank", rel: "noopener noreferrer" };

const links = [
  { label: "Resume", href: profile.resume, icon: FileText, ...external },
  { label: "GitHub", href: profile.github, icon: Github, ...external },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, ...external },
];
const sections = ["Experience", "Stack", "Results", "Work", "Projects", "Education", "Contact"].map(
  (label) => ({ label, href: `#${label.toLowerCase()}` })
);

function NavLink({ label, icon: Icon, ...props }) {
  return (
    <a {...props} className="flex w-fit items-center gap-2.5 font-mono text-[13px] leading-[19.5px] text-gray-500 hover:text-ink">
      {Icon && <Icon size={15} strokeWidth={1.4} aria-hidden="true" />}
      {label}
    </a>
  );
}

function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  return (
    <div role="group" aria-label="Theme" className="flex w-fit rounded-full border p-0.5">
      {[["system", Monitor], ["light", Sun], ["dark", Moon]].map(([name, Icon]) => (
        <button
          key={name}
          type="button"
          aria-label={`${name} theme`}
          aria-pressed={theme === name}
          onClick={() => setTheme(name)}
          className={`grid h-[22px] w-[22px] place-items-center rounded-full ${
            theme === name ? "bg-gray-100 text-ink" : "text-gray-400 hover:text-ink"
          }`}
        >
          <Icon size={13} strokeWidth={1.5} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function NavBody({ onNavigate, onJump }) {
  return (
    <>
      <nav aria-label="Main" className="mt-9 flex flex-col gap-4">
        <div className="flex flex-col gap-2.5">
          {links.map((l) => <NavLink key={l.label} {...l} />)}
        </div>
        <div className="nav-rule" />
        <div className="flex flex-col gap-2.5">
          {sections.map((l) => <NavLink key={l.label} {...l} onClick={onNavigate} />)}
        </div>
      </nav>
      <div className="mt-auto pt-8">
        {onJump && (
          <>
            <button type="button" onClick={onJump} className="flex items-center gap-2 text-[12px] leading-[18px] text-gray-400 hover:text-ink">
              Jump to
              <span className="flex items-center gap-1 font-mono text-[10px] leading-none">
                <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 text-gray-500">Alt</kbd>
                +
                <kbd className="rounded border border-gray-300 bg-gray-50 px-1.5 py-0.5 text-gray-500">K</kbd>
              </span>
            </button>
            <div className="nav-rule my-4" />
          </>
        )}
        <ThemeSwitch />
        <p className="mt-4 text-[12px] leading-[19.5px] text-gray-400">
          For work, collabs &amp; everything else, reach me at
        </p>
        <EmailLink className="mt-1.5 flex items-center gap-2 whitespace-nowrap font-mono text-[10.5px] leading-[19.5px] hover:opacity-60">
          {(copied) => (
            <>
              <Mail size={14} strokeWidth={1.4} className="shrink-0" aria-hidden="true" />
              {copied ? "Address copied" : profile.email}
            </>
          )}
        </EmailLink>
      </div>
    </>
  );
}

function JumpDialog({ dialogRef }) {
  const [query, setQuery] = useState("");
  const items = [...sections, ...links].filter((l) =>
    l.label.toLowerCase().includes(query.trim().toLowerCase())
  );
  const close = () => dialogRef.current.close();

  return (
    <dialog
      ref={dialogRef}
      aria-label="Jump to"
      onClose={() => setQuery("")}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="mx-auto mt-[18vh] w-[min(26rem,calc(100vw-3rem))] rounded-xl border bg-paper p-0 text-ink shadow-[0_26px_55px_-22px_rgba(10,10,10,0.3)] backdrop:bg-paper/60 backdrop:backdrop-blur-sm"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.currentTarget.parentElement.querySelector("a")?.click();
        }}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search sections and links"
          placeholder="Jump to…"
          className="w-full border-b bg-transparent px-5 py-4 font-mono text-[13px] outline-none placeholder:text-gray-400"
        />
      </form>
      <ul className="p-2">
        {items.map(({ label, href, target, rel }) => (
          <li key={label}>
            <a href={href} target={target} rel={rel} onClick={close} className="block rounded-md px-3 py-2 font-mono text-[13px] text-gray-500 hover:bg-gray-50 hover:text-ink">
              {label}
            </a>
          </li>
        ))}
        {!items.length && <li className="px-3 py-2 text-[13px] text-gray-500">Nothing matches “{query}”.</li>}
      </ul>
    </dialog>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && e.code === "KeyK") {
        e.preventDefault();
        if (!dialogRef.current.open) dialogRef.current.showModal();
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <aside className="site-nav fixed inset-y-0 z-50 hidden w-56 flex-col overflow-y-auto px-7 py-8 lg:flex">
        <a href="#top" className="shrink-0 font-mono text-[15px] leading-none hover:opacity-60">{profile.name}</a>
        <NavBody onJump={() => dialogRef.current.showModal()} />
      </aside>

      <header className="sticky top-0 z-50 border-b bg-paper/90 backdrop-blur lg:hidden">
        <div className="flex h-[52px] items-center justify-between px-6">
          <a href="#top" className="font-mono text-[14px]">{profile.name}</a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 grid h-11 w-11 place-items-center text-gray-600"
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
        {open && (
          <div className="absolute inset-x-0 top-full flex h-[calc(100dvh-53px)] flex-col overflow-y-auto bg-paper px-6 pb-8">
            <NavBody onNavigate={() => setOpen(false)} />
          </div>
        )}
      </header>

      <JumpDialog dialogRef={dialogRef} />
    </>
  );
}
