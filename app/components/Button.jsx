export default function Button({ label, variant = 'primary', onClick }) {
  const styles = {
    primary: 'neon-button',
    outline: 'rounded-full border border-white/10 bg-transparent px-6 py-3 text-white transition hover:bg-white/5',
    ghost: 'rounded-full bg-white/5 px-6 py-3 text-white/80 transition hover:bg-white/10',
  };

  return (
    <button type="button" onClick={onClick} className={styles[variant]}>
      {label}
    </button>
  );
}
