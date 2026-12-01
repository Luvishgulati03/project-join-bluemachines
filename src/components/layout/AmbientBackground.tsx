// slow drifting glow + faint grid behind everything. css-only so reduced-motion can switch it off.
export default function AmbientBackground(){
  return <div className="ambient" aria-hidden="true"><span className="ambient-blob a"/><span className="ambient-blob b"/><span className="ambient-blob c"/><span className="ambient-grid"/></div>;
}
