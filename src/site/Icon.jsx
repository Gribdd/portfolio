import { Fish, Gauge, GraduationCap, Music, ReceiptText, Server, ShieldCheck, ShipWheel, SquareTerminal, Ticket, Zap } from "lucide-react";

const icons = {
  cap: GraduationCap,
  fish: Fish,
  gauge: Gauge,
  music: Music,
  receipt: ReceiptText,
  server: Server,
  shield: ShieldCheck,
  ship: ShipWheel,
  terminal: SquareTerminal,
  ticket: Ticket,
  zap: Zap,
};

export default function Icon({ name, ...props }) {
  const Glyph = icons[name];
  return <Glyph strokeWidth={1.4} aria-hidden="true" {...props} />;
}
