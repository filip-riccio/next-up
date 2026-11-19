import "./panels.css";

export default function Panel({ title, header, className, children }) {
  return (
    <section className={className ? `panel ${className}` : "panel"}>
      <div className="panel-title">{title}</div>
      {header}
      <div className="panel-body">{children}</div>
    </section>
  );
}
