export default function Panel({ title, children }) {
  return (
    <section>
      <div className="panel-title">{title}</div>
      {children}
    </section>
  );
}
