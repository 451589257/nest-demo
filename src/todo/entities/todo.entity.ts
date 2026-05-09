export enum TodoStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  DONE = 'DONE',
}

export class Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  createTime: Date;
  updateTime: Date;
}
