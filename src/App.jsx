import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechCard from "./components/TechCard";

function App() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/technologies.json")
      .then((res) => res.json())
      .then((data) => {
        setTechnologies(data);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <section id="technologies" className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-pink-600"></span>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technologies.map((tech) => (
              <TechCard key={tech.id} tech={tech} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;