export default function Agenda() {
  return (
    <section className="py-20 px-10">
      <h2 className="text-4xl font-bold mb-10">Agenda</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {["Intro", "Hands-on Lab", "Certification"].map((item) => (
          <div key={item} className="p-6 bg-gray-900 rounded-xl">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}