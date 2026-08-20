import { MutableRefObject, useRef } from "react";
import { Project } from "../utils/types.js";
import Modal from "./Modal.js";
import Input from "./Input.js";
import Button from "./Button.js";

type ProjectNewProps = {
  descriptionRows: number;
  onSave: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, project: Project) => void;
  onCancel: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}


export default function ProjectNew({ descriptionRows, onSave, onCancel }: ProjectNewProps) {
  const projectTitleRef = useRef<HTMLInputElement>(null);
  const projectDescriptionRef = useRef<HTMLTextAreaElement>(null);
  const projectDueDateRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef(null); // Type: ModalRef from Modal.tsx, just not importing it now.

  function handleSaveClick(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    const projectTitle = projectTitleRef.current.value;
    const projectDescription = projectDescriptionRef.current.value;
    const projectDueDate = projectDueDateRef.current.value;

    if (!projectTitle || !projectDescription || !projectDueDate) {
      modalRef.current.open()
      return;
    }

    const newProject: Project = {
      id: 0,
      title: projectTitle,
      description: projectDescription,
      dueDate: new Date(projectDueDate),
      tasks: []
    }

    onSave(event, newProject);
  }

  return (
    <>
      <Modal ref={modalRef}>
        <h1 className="mb-4">Invalid input</h1>
        <p className="mb-4">Please review the form for missing data</p>
      </Modal>
      <div className="project-form">
        <menu className="form-buttons items-center justify-end">
          <Button type="button" onClick={onCancel} secondary>Cancel</Button>
          <Button type="button" onClick={handleSaveClick}>Save</Button>
        </menu>
        <div className="input-fields">
          <Input ref={projectTitleRef} label="Title" type="text"></Input>
          <Input ref={projectDescriptionRef} label="Description" textarea></Input>
          <Input ref={projectDueDateRef} label="Due Date" type="date"></Input>
        </div>
      </div>
    </>
  )
}