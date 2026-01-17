import noProjectImage from "../assets/no-projects.png";
import Button from "./Button.jsx";
export default function NoProjectSelected({ onAddProject }) {
  return (
    <div className="mt-24 text-center w-2/3">
      <img
        className="object-contain mx-auto w-16 h-16"
        src={noProjectImage}
        alt="an empty stack"
      />
      <h2 className="font-bold text-xl text-stone-500 my-4">
        No Project Selected
      </h2>
      <p className="text-stone-400 mb-4">
        select a project or start with a new one
      </p>
      <Button onClick={onAddProject}>+ Add new Project</Button>
    </div>
  );
}
