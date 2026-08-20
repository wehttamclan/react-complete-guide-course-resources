import { useRef, useState } from "react";
import { Project, Task } from "../utils/types.js";
import Button from "./Button.js";

type ProjectViewProps = {
  project: Project;
  onAddTask: (task: Task) => void;
  onDeleteTask: (number) => void;
}

export default function ProjectView({ project, onAddTask, onDeleteTask }: ProjectViewProps) {
  const taskInputRef = useRef(null);

  function handleAddTask(): void {
    if (!taskInputRef.current.value) {
      alert('Please add a task name.');
    }

    let taskId = 1;
    if (project.tasks && project.tasks.length > 0) {
      taskId = Math.max(...project.tasks.map(task => task.id)) + 1;
    }

    onAddTask({ id: taskId, name: taskInputRef.current.value });
    taskInputRef.current.value = '';
  }

  return (
    <div className="w-[35rem] flex flex-col">
      <h1 className="border-b-2 mb-4 pb-4">
        <div className="flex justify-between">
          <span className="text-3xl">{project.title}</span>
          <Button onClick={() => { }}>Delete</Button>
        </div>
        <div className="text-stone-400 mb-2">{project.dueDate.toDateString()}</div>
        <p className="whitespace-pre-wrap">
          {project.description}
        </p>
      </h1>
      {/* TASKS */}
      <div className="">
        <h1 className="text-xl mb-4">Tasks</h1>
        <div className="flex gap-9 items-center">
          <input className="w-1/2 mr-4" ref={taskInputRef} type="text" />
          <Button type="button" onClick={handleAddTask}>Add Task</Button>
        </div>
        <ul>
          {
            project.tasks && project.tasks.map(task => (
              <li key={task.id} value={task.id}>
                {task.name}
                <button onClick={() => onDeleteTask(task.id)} style={{ marginLeft: 40 }}>Clear</button>
              </li>
            ))
          }
        </ul>
      </div>
    </div>
  )
}