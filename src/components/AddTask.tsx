// src/components/AddTask.tsx
import type { FormEvent } from 'react';
import "./AddTask.css";

type AddTaskProps = {
  inputTask: string;
  setInputTask: (task: string) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  showDuplicateWarning?: boolean;
};

const AddTask = ({ 
  inputTask, 
  setInputTask, 
  handleSubmit, 
  showDuplicateWarning = false 
}: AddTaskProps) => {
  return (
    <div className="add-task">
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Add New Task"
          value={inputTask}
          onChange={(e) => setInputTask(e.target.value)}
          className={showDuplicateWarning ? 'duplicate-warning' : ''}
        />
        <button 
          type="submit"
          disabled={inputTask.trim().length === 0 || showDuplicateWarning}
        >
          Submit
        </button>
      </form>
      {showDuplicateWarning && (
        <p className="warning-message">
          このタスクは既に登録されています
        </p>
      )}
    </div>
  );
};

export default AddTask;