export default function WireCube({ size = 110 }) {
  const s = size, h = size / 2;
  const face = {
    position: 'absolute', width: s, height: s,
    border: '1px solid rgb(var(--fg) / 0.45)',
    backgroundImage:
      'linear-gradient(to right,  rgb(var(--fg) / .12) 1px, transparent 1px),' +
      'linear-gradient(to bottom, rgb(var(--fg) / .12) 1px, transparent 1px)',
    backgroundSize: `${s / 5}px ${s / 5}px`,
  };

  return (
    <div className="relative" style={{ width: s, height: s, perspective: 900 }}>
      <div className="spin-3d" style={{ position: 'relative', width: s, height: s, transformStyle: 'preserve-3d' }}>
        <div style={{ ...face, transform: `translateZ(${h}px)` }}/>
        <div style={{ ...face, transform: `rotateY(180deg) translateZ(${h}px)` }}/>
        <div style={{ ...face, transform: `rotateY(90deg)  translateZ(${h}px)` }}/>
        <div style={{ ...face, transform: `rotateY(-90deg) translateZ(${h}px)` }}/>
        <div style={{ ...face, transform: `rotateX(90deg)  translateZ(${h}px)` }}/>
        <div style={{ ...face, transform: `rotateX(-90deg) translateZ(${h}px)` }}/>
        <div style={{
          position: 'absolute', left: h / 2, top: h / 2, width: h, height: h,
          background: 'rgb(var(--accent) / .8)',
          boxShadow: '0 0 40px 6px rgb(var(--accent) / .4)',
          transform: 'translateZ(0)', borderRadius: 4,
        }}/>
      </div>
    </div>
  );
}
