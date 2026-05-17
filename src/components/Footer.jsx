import { PAGES } from './Nav';
import { IGithub, ILinked, IFiverr, IMail, IArrUR } from './Icons';

export default function Footer({ setActive }) {
  return (
    <footer className="relative border-t border-line bg-paper mt-10 paper-noise">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 grid grid-cols-12 gap-8">

        {/* Brand + description */}
        <div className="col-span-12 md:col-span-5">
          <div className="font-display italic ts-tight text-fg" style={{ fontSize: 60, fontWeight: 300, lineHeight: 0.9 }}>
            M·A<span style={{ color: 'rgb(var(--accent))' }}>.</span>
          </div>
          <p className="mt-5 text-[14px] text-fg/70 max-w-sm leading-[1.7]">
            Independent web developer. Currently shipping product UI for fintech &amp; dev-tools companies.
            Sometimes available on Fiverr for shorter sprints.
          </p>
          <a data-cursor="link" href="https://fiverr.com/users/ali_techwhiz" target="_blank" rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 border border-line px-3 py-1.5 rounded-full text-[10px] font-mono tracking-[0.22em] uppercase text-fg hover:border-accent/60 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>
            Active // Available on Fiverr
            <IArrUR size={11}/>
          </a>
        </div>

        {/* Pages column */}
        <div className="col-span-6 md:col-span-3">
          <div className="font-mono text-[10px] tracking-[0.3em] text-dust uppercase mb-4">Pages</div>
          <ul className="space-y-2">
            {PAGES.map((p) => (
              <li key={p.key}>
                <button data-cursor="link" onClick={() => setActive(p.key)}
                  className="font-display italic text-fg/85 hover:text-fg link-line" style={{ fontSize: 16 }}>
                  <span className="font-mono text-edge mr-2 text-[10px] not-italic">{p.sub}</span>
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Elsewhere column */}
        <div className="col-span-6 md:col-span-4">
          <div className="font-mono text-[10px] tracking-[0.3em] text-dust uppercase mb-4">Elsewhere</div>
          <ul className="space-y-2 font-mono text-[12px] text-fg/80 tracking-[0.05em]">
            <li>
              <a data-cursor="link" href="https://github.com/WrittenByAli" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-fg link-line">
                <IGithub size={12}/> github / WrittenByAli
              </a>
            </li>
            <li>
              <a data-cursor="link" href="http://linkedin.com/in/muhammad-ali-b9261b209/" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-fg link-line">
                <ILinked size={12}/> linkedin / muhammad-ali
              </a>
            </li>
            <li>
              <a data-cursor="link" href="https://fiverr.com/users/ali_techwhiz" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-fg link-line">
                <IFiverr size={12}/> fiverr / ali_techwhiz
              </a>
            </li>
            <li>
              <a data-cursor="link" href="https://mail.google.com/mail/?view=cm&to=programmerbusiness2@gmail.com"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-fg link-line">
                <IMail size={12}/> programmerbusiness2@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 font-mono text-[10px] tracking-[0.25em] text-dust uppercase">
          <span>© MMXXVI · Muhammad Ali</span>
          <span className="text-edge">No trackers · no nonsense</span>
          <span>folio v.05</span>
        </div>
      </div>
    </footer>
  );
}
