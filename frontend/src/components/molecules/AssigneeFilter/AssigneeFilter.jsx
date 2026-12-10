import { useMemo } from 'react';
import { useBoardStore } from '../../../store/useBoardStore';
import { Avatar } from '../../atoms/Avatar/Avatar';
import styles from './AssigneeFilter.module.scss';

export function AssigneeFilter() {
  const usersMap = useBoardStore((s) => s.users);
  const selectedIds = useBoardStore((s) => s.uiState.filters.assigneeIds);
  const toggleAssigneeFilter = useBoardStore((s) => s.toggleAssigneeFilter);

  const users = useMemo(() => Object.values(usersMap), [usersMap]);

  return (
    <div className={styles.container} role="group" aria-label="Filter by assignee">
      {users.map((user) => {
        const isSelected = selectedIds.includes(user.id);
        return (
          <button
            key={user.id}
            type="button"
            className={`${styles.avatarBtn} ${isSelected ? styles.selected : ''}`}
            onClick={() => toggleAssigneeFilter(user.id)}
            aria-pressed={isSelected}
            aria-label={`Filter by ${user.name}`}
            title={isSelected ? `Remove filter: ${user.name}` : `Filter by ${user.name}`}
          >
            <Avatar name={user.name} src={user.avatar} size="md" active={isSelected} />
          </button>
        );
      })}
    </div>
  );
}
