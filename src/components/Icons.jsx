const Ic = ({ children, size = 16, stroke = 1.5, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
    className={className} aria-hidden="true">
    {children}
  </svg>
);

export const IGithub = (p) => (
  <Ic {...p}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1.1-.8 1.7-.1.6-.1 1.2 0 1.8v4"/>
    <path d="M9 18c-4.5 2-5-2-7-2"/>
  </Ic>
);

export const ILinked = (p) => (
  <Ic {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </Ic>
);

export const IArrUR = (p) => (
  <Ic {...p}>
    <path d="M7 17 17 7"/>
    <path d="M7 7h10v10"/>
  </Ic>
);

export const IArrR = (p) => (
  <Ic {...p}>
    <path d="M5 12h14"/>
    <path d="m12 5 7 7-7 7"/>
  </Ic>
);

export const ICopy = (p) => (
  <Ic {...p}>
    <rect x="9" y="9" width="13" height="13" rx="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </Ic>
);

export const ICheck = (p) => (
  <Ic {...p}><path d="M20 6 9 17l-5-5"/></Ic>
);

export const IMail = (p) => (
  <Ic {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-10 6L2 7"/>
  </Ic>
);

export const ISun = (p) => (
  <Ic {...p}>
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </Ic>
);

export const IMoon = (p) => (
  <Ic {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></Ic>
);

export const IFiverr = (p) => (
  <Ic {...p}>
    <path d="M4 20V10h3"/>
    <path d="M4 7c0-2 1-3 3-3"/>
    <path d="M9 10h3"/>
    <path d="M14 10v10"/>
    <path d="M14 10h6v10"/>
    <circle cx="14" cy="6" r="1.2"/>
  </Ic>
);
