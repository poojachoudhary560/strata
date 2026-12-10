import { useMemo, useState } from 'react';
import {
  BOARD_SCOPES,
  filterIssuesByScope,
  selectActiveSprint,
} from '../../../store/selectors';
import { useBoardStore } from '../../../store/useBoardStore';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { BoardCanvas } from '../../organisms/BoardCanvas/BoardCanvas';
import styles from './ScrumBoardTemplate.module.scss';

const SCRUM_RULES = {
  enforceWipLimit: false,
};

function formatSprintRemaining(endDateIso) {
  if (!endDateIso) return 'No end date';
  const diffMs = new Date(endDateIso).getTime() - Date.now();
  if (diffMs <= 0) return 'Sprint ended';
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  if (days > 0) return `${days}d ${hours}h remaining`;
  return `${hours}h remaining`;
}

export function ScrumBoardTemplate() {
  const issues = useBoardStore((s) => s.issues);
  const sprints = useBoardStore((s) => s.sprints);
  const [sprintCompletedMock, setSprintCompletedMock] = useState(false);

  const activeSprint = useMemo(() => selectActiveSprint(sprints), [sprints]);

  const { totalPoints, completedPoints } = useMemo(() => {
    const scoped = filterIssuesByScope(
      issues,
      BOARD_SCOPES.ACTIVE_SPRINT,
      activeSprint?.id || null
    );
    let total = 0;
    let done = 0;
    for (const issue of scoped) {
      const pts = Number(issue.storyPoints) || 0;
      total += pts;
      if (issue.columnId === 'col-done') {
        done += pts;
      }
    }
    return { totalPoints: total, completedPoints: done };
  }, [issues, activeSprint]);

  const remainingLabel = useMemo(
    () => formatSprintRemaining(activeSprint?.endDate),
    [activeSprint]
  );

  return (
    <div className={styles.template}>
      <header className={styles.boardHeader}>
        <div className={styles.titleBlock}>
          <div className={styles.eyebrow}>Active Sprint</div>
          <h1 className={styles.title}>{activeSprint?.name || 'No Active Sprint'}</h1>
        </div>

        <div className={styles.metricsAndActions}>
          <div className={styles.metricPill}>
            <span className={styles.metricLabel}>Sprint Timer</span>
            <Badge variant="primary" size="sm">
              {remainingLabel}
            </Badge>
          </div>

          <div className={styles.metricPill}>
            <span className={styles.metricLabel}>Story Points</span>
            <Badge variant="neutral" size="sm">
              {completedPoints} / {totalPoints} pts
            </Badge>
          </div>

          <Button
            variant={sprintCompletedMock ? 'secondary' : 'primary'}
            size="md"
            onClick={() => setSprintCompletedMock((prev) => !prev)}
          >
            {sprintCompletedMock ? 'Sprint Completed (Mock)' : 'Complete Sprint'}
          </Button>
        </div>
      </header>

      {sprintCompletedMock && (
        <div className={styles.mockBanner} role="status">
          <span>
            Sprint completion mocked for Phase 1A — backend transition and backlog rollover arrive in
            Phase 2.
          </span>
          <button
            type="button"
            className={styles.dismissBtn}
            onClick={() => setSprintCompletedMock(false)}
          >
            Dismiss
          </button>
        </div>
      )}

      <BoardCanvas scope={BOARD_SCOPES.ACTIVE_SPRINT} rules={SCRUM_RULES} />
    </div>
  );
}
