export type Project = {
    id: number,
    title: string,
    dueDate: Date,
    description: string,
    tasks: Task[]
}

export type Task = {
    id: number,
    name: string
}

export type Status = 'onLoad' | 'selected' | 'editing' | 'creating';