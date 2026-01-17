import Button from "./Button.jsx";

export default function ProjectSidebar({ projectsProperties, onAddProject }) {
  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 uppercase font-bold md:text-xl text-stone-200">
        your projects
      </h2>
      <div>
        <Button onClick={onAddProject}>+ Add Project</Button>
      </div>
      <ul className="my-8">
        {projectsProperties.map((project) => (
          <li key={project.id}>
            <Button className="text-stone-400 w-full hover:text-stone-200 bg-stone-800 px-2 py-2 my-1 text-left rounded-sm">
              {project.title}
              {console.log(project.title)}
            </Button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
