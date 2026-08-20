import { Project } from "../utils/types.js"
import Button from "./Button.js";

type ProjectItemProps = {
    project: Project,
    onClick: (id: number) => void;
    selectedProjectId: number
}

export default function ProjectItem({ project, onClick, selectedProjectId }: ProjectItemProps) {
    const selectedProjectClasses = 'text-stone-200 bg-stone-800';
    return (
        <li>
            <button
                className={`w-full text-left px-2 py-1 rounded-sm my-1 text-stone-400 hover:text-stone-200 hover:bg-stone-800 ${selectedProjectId === project.id && selectedProjectClasses}`}
                onClick={() => onClick(project.id)}>
                {project.title}
            </button>
        </li>
    )
}