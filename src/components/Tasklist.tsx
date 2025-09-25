// src/components/TaskList.tsx
import type { Task, EditingTask } from '../types';
import './TaskList.css';

type TaskListProps = {
  taskList: Task[];
  editingTask: EditingTask | null;
  handleTaskChange: (id: number) => void;
  handleRemoveTask: (id: number) => void;
  handleAllRemoveTask: () => void;
  handleEditStart: (taskId: number) => void;
  handleEditCancel: () => void;
  handleEditChange: (newName: string) => void;
  handleEditSave: () => void;
};

const TaskList = ({
  taskList,
  editingTask,
  handleTaskChange,
  handleRemoveTask,
  handleAllRemoveTask,
  handleEditStart,
  handleEditCancel,
  handleEditChange,
  handleEditSave
}: TaskListProps) => {
  const completedTasks = taskList.filter(task => task.isDone);

  // Enterキーで保存、Escapeキーでキャンセル
  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEditSave();
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <div className="task-list">
      <ul>
        {taskList.length === 0 ? (
          <p>タスクを追加してください</p>
        ) : (
          taskList.map((task) => (
            <li key={task.id} className="task-item">
              <input
                type="checkbox"
                checked={task.isDone}
                onChange={() => handleTaskChange(task.id)}
                disabled={editingTask?.id === task.id}
              />
              
              {editingTask?.id === task.id ? (
                // 編集モード
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editingTask.name}
                    onChange={(e) => handleEditChange(e.target.value)}
                    onKeyDown={handleEditKeyDown}
                    className="edit-input"
                    autoFocus
                  />
                  <div className="edit-buttons">
                    <button 
                      onClick={handleEditSave}
                      className="save-button"
                      disabled={editingTask.name.trim() === ''}
                    >
                      保存
                    </button>
                    <button 
                      onClick={handleEditCancel}
                      className="cancel-button"
                    >
                      キャンセル
                    </button>
                  </div>
                </div>
              ) : (
                // 通常モード
                <div className="normal-mode">
                  <span 
                    style={{ 
                      textDecoration: task.isDone ? 'line-through' : 'none',
                      opacity: task.isDone ? 0.6 : 1
                    }}
                    className="task-name"
                  >
                    {task.name}
                  </span>
                  <div className="task-buttons">
                    <button 
                      onClick={() => handleEditStart(task.id)}
                      className="edit-button"
                      disabled={task.isDone}
                    >
                      編集
                    </button>
                    <button 
                      onClick={() => handleRemoveTask(task.id)}
                      className="delete-button"
                    >
                      削除
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))
        )}
      </ul>
      
      {completedTasks.length > 0 && (
        <button 
          onClick={handleAllRemoveTask}
          className="bulk-delete-button"
        >
          完了済みタスクを一括削除 ({completedTasks.length}個)
        </button>
      )}
    </div>
  );
};

export default TaskList;