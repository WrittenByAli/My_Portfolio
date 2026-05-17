/* Letter-by-letter rise animation, matching the original design exactly. */
export default function SplitHeadline({ text, className, delayBase = 0 }) {
  const words = text.split(' ');
  let idx = 0;
  return (
    <span className={`lr inline-block ${className || ''}`}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
          {[...word].map((ch, ci) => {
            const d = delayBase + (idx++) * 0.025;
            return <span key={ci} style={{ animationDelay: `${d}s` }}>{ch}</span>;
          })}
          {wi < words.length - 1 && (
            <span style={{ animationDelay: `${delayBase + (idx++) * 0.025}s` }}>{' '}</span>
          )}
        </span>
      ))}
    </span>
  );
}
