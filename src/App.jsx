import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechCard from "./components/TechCard";
import YourStack from "./components/YourStack";
import Footer from "./components/Footer";

function App() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stack, setStack] = useState([]);

  useEffect(() => {
    fetch("/technologies.json")
      .then((res) => res.json())
      .then((data) => {
        setTechnologies(data);
        setLoading(false);
      });
  }, []);

  function handleAdd(tech) {
    const alreadyAdded = stack.some((item) => item.id === tech.id);
    if (alreadyAdded) {
      toast.warning(tech.name + " is already in your stack");
      return;
    }
    setStack([...stack, tech]);
    toast.success(tech.name + " added to your stack");
  }

  function handleRemove(id) {
    const removedItem = stack.find((item) => item.id === id);
    setStack(stack.filter((item) => item.id !== id));
    toast.info(removedItem.name + " removed from your stack");
  }

  function handleRemoveAll() {
    setStack([]);
    toast.info("All technologies removed from your stack");
  }

  return (
    <div>
      <Navbar />
      <Hero />
      <section id="technologies" className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
            Explore the <span className="text-brand-gradient">Technologies</span>
          </h2>
          <p className="mt-3 text-slate-500">
            Pick one technology per category to build your ideal stack.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-pink-600"></span>
          </div>
        ) : (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="grid min-w-0 flex-1 grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
              {technologies.map((tech) => (
                <TechCard
                  key={tech.id}
                  tech={tech}
                  onAdd={handleAdd}
                  isAdded={stack.some((item) => item.id === tech.id)}
                />
              ))}
            </div>

            <div className="lg:w-72 lg:shrink-0">
              <YourStack
                stack={stack}
                onRemove={handleRemove}
                onRemoveAll={handleRemoveAll}
              />
            </div>
          </div>
        )}
      </section>
      <Footer />
      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}

export default App;