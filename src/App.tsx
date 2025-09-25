import { useState, useEffect, useCallback, useMemo } from 'react';
import type { FormEvent } from 'react';
import './App.css';
import Title from './components/Title';
import AddTask from './components/AddTask';
import Filter from './components/Filter';
import TaskList from './components/Tasklist';
import type { Task, FilterType, EditingTask } from './types';

function App() {
  const [inputTask, setInputTask] = useState('');
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [id, setId] = useState(1);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [editingTask, setEditingTask] = useState<EditingTask | null>(null);

  // アプリ起動時にlocalStorageからデータを読み込み
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskList');
    const savedId = localStorage.getItem('currentId');

    if (savedTasks) {
      try {
        const parsedTasks: Task[] = JSON.parse(savedTasks);
        setTaskList(parsedTasks);
      } catch (error) {
        console.error('タスクの読み込みエラー:', error);
        localStorage.removeItem('taskList');
      }
    }

    if (savedId) {
      setId(Number(savedId));
    }
  }, []);

  // タスクリストが変更されるたびにlocalStorageに保存
  useEffect(() => {
    if (taskList.length > 0) {
      localStorage.setItem('taskList', JSON.stringify(taskList));
    }
  }, [taskList]);

  // IDが変更されるたびにlocalStorageに保存
  useEffect(() => {
    localStorage.setItem('currentId', id.toString());
  }, [id]);

  // 重複チェック関数（編集時は現在編集中のタスクを除外）
  const isDuplicateTask = useCallback((taskName: string, excludeId?: number) => {
    return taskList.some(task => 
      task.id !== excludeId && 
      task.name.toLowerCase() === taskName.toLowerCase()
    );
  }, [taskList]);

  // タスク追加処理
  const handleSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTask = inputTask.trim();
    
    if (trimmedTask === '') return;

    if (isDuplicateTask(trimmedTask)) {
      alert(`「${trimmedTask}」は既に登録されています。`);
      return;
    }

    const newTask: Task = {
      id,
      name: trimmedTask,
      isDone: false,
    };

    setTaskList(prev => [...prev, newTask]);
    setId(prev => prev + 1);
    setInputTask('');
  }, [inputTask, id, isDuplicateTask]);

  // タスクの完了状態を切り替え
  const handleTaskChange = useCallback((taskId: number) => {
    setTaskList(prev => 
      prev.map(task => 
        task.id === taskId 
          ? { ...task, isDone: !task.isDone }
          : task
      )
    );
  }, []);

  // 個別タスクを削除
  const handleRemoveTask = useCallback((taskId: number) => {
    setTaskList(prev => prev.filter(task => task.id !== taskId));
    // 編集中のタスクが削除された場合、編集モードを終了
    if (editingTask?.id === taskId) {
      setEditingTask(null);
    }
  }, [editingTask]);

  // 完了済みタスクを一括削除
  const handleAllRemoveTask = useCallback(() => {
    const completedTasks = taskList.filter(task => task.isDone);
    
    if (completedTasks.length === 0) {
      alert('削除する完了済みタスクがありません');
      return;
    }

    if (window.confirm(`${completedTasks.length}個の完了済みタスクをすべて削除してもよいですか？`)) {
      setTaskList(prev => prev.filter(task => !task.isDone));
      // 編集中のタスクが削除された場合、編集モードを終了
      if (editingTask && completedTasks.some(task => task.id === editingTask.id)) {
        setEditingTask(null);
      }
    }
  }, [taskList, editingTask]);

  // 編集モード開始
  const handleEditStart = useCallback((taskId: number) => {
    const task = taskList.find(t => t.id === taskId);
    if (task) {
      setEditingTask({ id: task.id, name: task.name });
    }
  }, [taskList]);

  // 編集モード終了（キャンセル）
  const handleEditCancel = useCallback(() => {
    setEditingTask(null);
  }, []);

  // 編集内容更新
  const handleEditChange = useCallback((newName: string) => {
    if (editingTask) {
      setEditingTask({ ...editingTask, name: newName });
    }
  }, [editingTask]);

  // 編集保存
  const handleEditSave = useCallback(() => {
    if (!editingTask) return;

    const trimmedName = editingTask.name.trim();
    
    if (trimmedName === '') {
      alert('タスク名を入力してください');
      return;
    }

    if (isDuplicateTask(trimmedName, editingTask.id)) {
      alert(`「${trimmedName}」は既に登録されています。`);
      return;
    }

    setTaskList(prev => 
      prev.map(task => 
        task.id === editingTask.id 
          ? { ...task, name: trimmedName }
          : task
      )
    );
    setEditingTask(null);
  }, [editingTask, isDuplicateTask]);

  // フィルタリングされたタスクをメモ化
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'TODO':
        return taskList.filter(task => !task.isDone);
      case 'DONE':
        return taskList.filter(task => task.isDone);
      case 'ALL':
      default:
        return taskList;
    }
  }, [taskList, filter]);

  return (
    <div className="todo">
      <Title str="ToDo App" />
      <AddTask
        inputTask={inputTask}
        setInputTask={setInputTask}
        handleSubmit={handleSubmit}
      />
      <hr />
      <Filter onChange={setFilter} value={filter} />
      <TaskList 
        taskList={filteredTasks}
        editingTask={editingTask}
        handleTaskChange={handleTaskChange}
        handleRemoveTask={handleRemoveTask}
        handleAllRemoveTask={handleAllRemoveTask}
        handleEditStart={handleEditStart}
        handleEditCancel={handleEditCancel}
        handleEditChange={handleEditChange}
        handleEditSave={handleEditSave}
      />
    </div>
  );
}

export default App;
