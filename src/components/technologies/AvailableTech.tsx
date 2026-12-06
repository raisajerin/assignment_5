
import type { Itechnologies } from "../../types/technologiesType";

interface AvailableTechProps {
  technologies: Itechnologies[];
  stack: Itechnologies[];
  onAdd: (technology: Itechnologies) => void;
}

const AvailableTech = ({
  technologies,
  stack,
  onAdd,
}: AvailableTechProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {technologies.map((technology) => {
        const isAdded = stack.some(
          (item) => item.id === technology.id
        );

        return (
          <div
            key={technology.id}
            className="card bg-base-100 border border-base-300 shadow-sm"
          >
            <div className="card-body p-5">
              <div className="flex justify-between items-center">
                <img
                  src={technology.icon}
                  alt={technology.name}
                  className="w-10 h-10 object-contain"
                />

                <span className="badge badge-secondary">
                  {technology.badge}
                </span>
              </div>

              <h2 className="card-title mt-3">
                {technology.name}
              </h2>

              <p className="text-sm text-gray-500">
                {technology.description}
              </p>

              

<div className="mt-3 space-y-2">
  <div className="flex justify-between items-center gap-2">
    <span className="badge badge-ghost">
      {technology.category}
    </span>

    <span className="text-amber-500 text-sm whitespace-nowrap">
      ★ {technology.rating ?? "N/A"}
    </span>
  </div>

  <p className="text-xs text-gray-600">
    Difficulty: {technology.difficulty}
  </p>
</div>


             
<div className="card-actions mt-4">
  <button
    className={isAdded
      ? "btn w-full bg-gray-300 text-gray-500 border-0"
      : "btn w-full bg-gray-950 text-white border-0 hover:bg-gray-800"
    }
    disabled={isAdded}
    onClick={() => onAdd(technology)}
  >
    {isAdded ? "✓ Added to Stack" : "Add to Stack"}
  </button>
</div>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AvailableTech;
