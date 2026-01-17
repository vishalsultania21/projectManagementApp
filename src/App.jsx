import ProjectSidebar from "./components/ProjectsSidebar";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import { useState } from "react";
import SelectedProject from "./components/SelectedProject.jsx";
function App() {
  const [projectState, setProjectState] = useState({
    selectProjectId: undefined,
    projects: [],
  });
  function handleSelectProject(projectId) {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectProjectId: projectId,
      };
    });
  }
  function handleStartAddProject() {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectProjectId: null,
      };
    });
  }
  function handleCancelProject() {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectProjectId: undefined,
      };
    });
  }

  function handleAddedProject(projectProperties) {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectProjectId: null,
        projects: [
          ...prevState.projects,
          { ...projectProperties, id: Math.random() },
        ],
      };
    });
  }
  function handleDeleteProject(id) {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectProjectId: undefined,
        projects: prevState.projects.filter((project) => {
          return !(id === project.id);
        }),
      };
    });
  }
  const currentProject = projectState.projects.find(
    (item) => item.id === projectState.selectProjectId,
  );

  let content = <SelectedProject project={currentProject} onDelete={handleDeleteProject} />;
  if (projectState.selectProjectId === null)
    content = (
      <NewProject
        onAddingProject={handleAddedProject}
        onCancelProject={handleCancelProject}
      />
    );
  else if (projectState.selectProjectId === undefined)
    content = <NoProjectSelected onAddProject={handleStartAddProject} />;

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSidebar
        projectsProperties={projectState.projects}
        onAddProject={handleStartAddProject}
        onSelectProject={handleSelectProject}
        selectedId={projectState.selectProjectId}
      />
      {content}
    </main>
  );
}

export default App;
