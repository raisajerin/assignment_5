
import { use, useState } from "react";
import type { Itechnologies } from "../../types/technologiesType";
import AvailableTech from "./AvailableTech";
import { toast } from "react-toastify";
interface TechnologiesProps {
  technologiesPromise: Promise<Itechnologies[]>;
}

const Technologies = ({ technologiesPromise }: TechnologiesProps) => {
  const technologies = use(technologiesPromise);

  // Selected technologies
  const [stack, setStack] = useState<Itechnologies[]>([]);

  const addToStack = (technology: Itechnologies) => {
  const alreadyAdded = stack.some(
    (item) => item.id === technology.id
  );

  if (alreadyAdded) {
    toast.error("This technology is already in your stack!");
    return;
  }

  setStack([...stack, technology]);
  toast.success(`${technology.name} added successfully!`);
};


  // Remove one technology
  const removeFromStack = (id: string) => {
  const removedItem = stack.find((item) => item.id === id);

  setStack(stack.filter((item) => item.id !== id));

  if (removedItem) {
    toast.success(`${removedItem.name} removed successfully!`);
  }
};
  // Remove all technologies
  const removeAll = () => {
  if (stack.length === 0) {
    toast.error("Your stack is already empty!");
    return;
  }

  setStack([]);
  toast.success("All technologies removed!");
};

  return (
    <div className="container mx-auto px-4 py-10">

      <h1 className="text-2xl font-bold leading-tight">
        Explore the{" "}
        <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
          Technologies
        </span>
      </h1>

      <p className="mt-2 text-gray-700">
        Pick one technology per category to build your ideal stack.
      </p>

      <div className="flex flex-col lg:flex-row items-start gap-10 mt-6">

        {/* Available Technologies */}
        <div className="flex-1 w-full">
          <AvailableTech
            technologies={technologies}
            stack={stack}
            onAdd={addToStack}
          />
        </div>

        {/* Your Stack */}
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full lg:w-80 border p-4">

          <legend className="fieldset-legend font-bold text-xl">
            Your Stack ({stack.length})
          </legend>

          {stack.length === 0 ? (
            <p className="text-sm text-gray-500">
              No technologies selected yet
            </p>
          ) : (
            <div className="flex flex-col gap-3">

              {stack.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={item.icon}
                      alt={item.name}
                      className="w-8 h-8 object-contain"
                    />

                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  <button
                    className="btn btn-sm btn-ghost text-error"
                    onClick={() => removeFromStack(item.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}

              <button
                className="btn btn-outline btn-error btn-sm mt-2"
                onClick={removeAll}
              >
                Remove All
              </button>

            </div>
          )}

        </fieldset>

      </div>
    </div>
  );
};

export default Technologies;
