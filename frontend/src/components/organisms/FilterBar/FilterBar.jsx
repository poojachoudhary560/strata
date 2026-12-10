import { useEffect, useRef, useState } from 'react';
import { useBoardStore } from '../../../store/useBoardStore';
import { Button } from '../../atoms/Button/Button';
import { Input } from '../../atoms/Input/Input';
import { AssigneeFilter } from '../../molecules/AssigneeFilter/AssigneeFilter';
import styles from './FilterBar.module.scss';

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FilterBar({ totalVisibleCount }) {
  const storeSearch = useBoardStore((s) => s.uiState.filters.search);
  const selectedAssignees = useBoardStore((s) => s.uiState.filters.assigneeIds);
  const setSearchFilter = useBoardStore((s) => s.setSearchFilter);
  const clearFilters = useBoardStore((s) => s.clearFilters);

  const [inputValue, setInputValue] = useState(storeSearch);
  const debounceRef = useRef(null);

  useEffect(() => {
    setInputValue(storeSearch);
  }, [storeSearch]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleSearchChange = (e) => {
    const nextValue = e.target.value;
    setInputValue(nextValue);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      setSearchFilter(nextValue);
    }, 150);
  };

  const handleClearSearchInput = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setInputValue('');
    setSearchFilter('');
  };

  const handleClearAll = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setInputValue('');
    clearFilters();
  };

  const hasActiveFilters = inputValue.trim().length > 0 || selectedAssignees.length > 0;

  return (
    <section className={styles.filterBar} aria-label="Board filters">
      <div className={styles.leftControls}>
        <div className={styles.searchWrap}>
          <Input
            value={inputValue}
            onChange={handleSearchChange}
            onClear={handleClearSearchInput}
            placeholder="Search this board..."
            ariaLabel="Search issues by key, title, or description"
            icon={<SearchIcon />}
          />
        </div>

        <div className={styles.divider} aria-hidden="true" />

        <AssigneeFilter />

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleClearAll}>
            Clear Filters
          </Button>
        )}
      </div>

      {typeof totalVisibleCount === 'number' && (
        <div className={styles.resultMeta}>
          <span>{totalVisibleCount} {totalVisibleCount === 1 ? 'issue' : 'issues'}</span>
        </div>
      )}
    </section>
  );
}
