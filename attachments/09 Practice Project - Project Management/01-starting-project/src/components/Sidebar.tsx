import { Project } from "../utils/types.js"
import Button from "./Button.js"
import ProjectItem from "./ProjectItem.js"

type SidebarProps = {
  onClickAdd: () => void,
  onClickProject: (projectId: number) => void,
  projects: Project[],
  selectedProjectId: number
}

export default function Sidebar({ onClickAdd, projects, onClickProject, selectedProjectId }: SidebarProps) { // Add selected ID to highlight the selected project.
  return (
    <nav className="sidebar w-1/3 max-w-96 min-w-60">
      <h2 className="text-2xl">Your projects</h2>
      <Button onClick={onClickAdd}>Add project</Button>
      <ul className="mt-8">
        {
          projects.map((project) => ( // change to () => {} as a code block and use return statement. () => () is a single line arrow function. 
            <ProjectItem
              key={project.id}
              selectedProjectId={selectedProjectId}
              project={project}
              onClick={() => onClickProject(project.id)}>
            </ProjectItem>
          ))
        }
      </ul>
    </nav>
  )
}