export default function Panel({ title, header, children }) {
  return (
    <section className="panel">
      <div className="panel-title">{title}</div>
      {header}
      <div className="panel-body">{children}</div>
    </section>
  );
}
