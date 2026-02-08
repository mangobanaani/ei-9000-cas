import '@/styles/animations.css';

export function Cursor() {
  return <span className="cursor-blink" style={{
    display: 'inline-block',
    width: '8px',
    height: '14px',
    backgroundColor: 'var(--lcd-text)',
    verticalAlign: 'text-bottom',
    marginLeft: '1px',
  }}>
  </span>;
}
