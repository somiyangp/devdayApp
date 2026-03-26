export default function Speakers() {
  return (
    <section className="py-20 px-10">
      <h2 className="text-4xl font-bold mb-10">Speakers</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {["Alice", "Bob", "Charlie"].map((name) => (
          <div key={name} className="p-6 bg-gray-900 rounded-xl">
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}