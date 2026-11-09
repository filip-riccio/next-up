export default function TestPanel({ name, color }) {
  const bgColor = { "background-color": color };

  return (
    <div style={bgColor}>
      <h2>{name}</h2>
    </div>
  );
}
