// src/types.ts
export type Task = {
  id: number;
  name: string;
  isDone: boolean;
};
export interface Task {
  id: number;
  name: string;
  isDone: boolean;
}

export type FilterType = 'ALL' | 'COMPLETED' | 'INCOMPLETE';

// 編集モード用の型を追加
export interface EditingTask {
  id: number;
  name: string;
}