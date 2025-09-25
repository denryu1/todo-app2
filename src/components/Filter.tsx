// src/components/Filter.tsx
import './Filter.css';
import type { FilterType } from '../types';

type FilterProps = {
  value: FilterType;
  onChange: (filter: FilterType) => void;
};

const Filter = ({ value, onChange }: FilterProps) => {
  const handleChange = (filter: FilterType) => {
    onChange(filter);
  };

  return (
    <div className="todo-filter">
      <label>
        <input
          type="radio"
          name="filter"
          checked={value === 'ALL'}
          onChange={() => handleChange('ALL')}
        />
        All
      </label>
      <label>
        <input
          type="radio"
          name="filter"
          checked={value === 'TODO'}
          onChange={() => handleChange('TODO')}
        />
        ToDo
      </label>
      <label>
        <input
          type="radio"
          name="filter"
          checked={value === 'DONE'}
          onChange={() => handleChange('DONE')}
        />
        Done
      </label>
    </div>
  );
};

export default Filter;