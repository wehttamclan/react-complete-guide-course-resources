import { useState } from 'react';
import noProjectsImage from './assets/no-projects.png';
import { Project, Status, Task } from './utils/types.js';
import { DESCRIPTION_TEXTAREA_HEIGHT } from './utils/constants.js';
import Sidebar from './components/Sidebar.js';
import LandingPage from './components/LandingPage.js';
import ProjectView from './components/ProjectView.js';
import ProjectNew from './components/ProjectNew.js';

const initialProjects: Project[] = [
  {
    id: 1,
    title: "Project 1",
    dueDate: new Date(2026, 7, 24),
    description: "Project 1 descritpion",
    tasks: []
  },
  {
    id: 2,
    title: "Project 2",
    dueDate: new Date(2026, 7, 31),
    description: "Project 2 descritpion",
    tasks: []
  },
  {
    id: 3,
    title: "Project 3",
    dueDate: new Date(2026, 8, 7),
    description: "Project 3 descritpion",
    tasks: []
  }
]

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('onLoad')
  const [projects, setProjects] = useState(initialProjects);

  const handleProjectClick = (projectId: number) => {
    setSelectedProjectId(projectId);
    setStatus('selected');
  };

  const getSelectedProject = (projectId: number): Project | null => {
    if (projectId) {
      return projects?.find(project => project.id === projectId)
    }
    return null;
  }

  const selectedProject = getSelectedProject(selectedProjectId);

  // .filter() to delete selected project on delete click.
  function handleAddProject(event: React.MouseEvent<HTMLButtonElement, MouseEvent>, project: Project): void {
    // event.preventDefault(); // doesn't seem to do anything.
    if (project) {
      var maxId = Math.max(...projects.map(proj => proj.id));
      const newProject: Project = {
        ...project,
        id: maxId + 1
      };
      setProjects((prev) => [...prev, newProject]);
      setStatus('onLoad');
    }

    setStatus('onLoad');
  }

  function handleAddTask(task: Task): void {
    setProjects((prev) => {
      
      return prev.map((project) => {
        const projectTasks = project?.tasks ?? [];

        if (project.id === selectedProjectId) {
          return { ...project, tasks: [...projectTasks, task] };
        } 
        return project;
      })
    })
  }

  function handleDeleteTask(taskId: number): void {
    setProjects((prev) => {

      return prev.map((project) => {
        const projectTasks = project?.tasks ?? [];

        if (project.id === selectedProjectId) {
          return { ...project, tasks: [...projectTasks.filter(t => t.id !== taskId)] };
        }
        return project;
      })
    })
  }

  return (
    <>
      <main className="h-screen my-8 flex">
        <Sidebar
          onClickAdd={() => setStatus('creating')}
          selectedProjectId={selectedProjectId}
          projects={projects}
          onClickProject={handleProjectClick}
        ></Sidebar>
        <div className="main-content">
          {status === 'onLoad' &&
            <LandingPage onClickAdd={() => setStatus('creating')} image={noProjectsImage}></LandingPage>}
          {status === 'selected' &&
            <ProjectView
              onAddTask={handleAddTask}
              onDeleteTask={handleDeleteTask}
              project={selectedProject}>
            </ProjectView>}
          {status === 'creating' &&
            <ProjectNew
              onSave={handleAddProject}
              onCancel={() => setStatus('onLoad')}
              descriptionRows={DESCRIPTION_TEXTAREA_HEIGHT}>
            </ProjectNew>}
        </div>
      </main>
    </>
  );
}

export default App;
