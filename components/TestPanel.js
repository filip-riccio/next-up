export default function TestPanel({ name, color }) {
  const bgColor = { backgroundColor: color };

  return (
    <div style={bgColor}>
      <h2>{name}</h2>
    </div>
  );
}
