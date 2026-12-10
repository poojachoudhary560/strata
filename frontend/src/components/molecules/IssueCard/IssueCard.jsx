import React from 'react';
import { useBoardStore } from '../../../store/useBoardStore';
import { Avatar } from '../../atoms/Avatar/Avatar';
import { Badge } from '../../atoms/Badge/Badge';
import { IssueTypeIcon } from '../../atoms/IssueTypeIcon/IssueTypeIcon';
import { PriorityIcon } from '../../atoms/PriorityIcon/PriorityIcon';
import styles from './IssueCard.module.scss';

export const IssueCard = React.memo(function IssueCard({ issueId }) {
  const issue = useBoardStore((s) => s.issues[issueId]);
  const parentKey = useBoardStore((s) =>
    s.issues[issueId]?.parentId ? s.issues[s.issues[issueId].parentId]?.key : null
  );
  const assignee = useBoardStore((s) =>
    s.issues[issueId]?.assigneeId ? s.users[s.issues[issueId].assigneeId] : null
  );
  const openIssueModal = useBoardStore((s) => s.openIssueModal);

  if (!issue) return null;

  const handleOpen = () => {
    openIssueModal(issueId);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <article
      className={styles.card}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${issue.key}: ${issue.title}`}
    >
      {parentKey && (
        <div className={styles.parentRow}>
          <Badge variant="purple" size="xs" title={`Parent issue: ${parentKey}`}>
            {parentKey}
          </Badge>
        </div>
      )}

      <h4 className={styles.title}>{issue.title}</h4>

      <div className={styles.footer}>
        <div className={styles.metaLeft}>
          <IssueTypeIcon type={issue.type} />
          <span className={styles.key}>{issue.key}</span>
        </div>

        <div className={styles.metaRight}>
          <PriorityIcon priority={issue.priority} />
          {issue.storyPoints !== null && issue.storyPoints !== undefined && (
            <Badge
              variant="neutral"
              size="xs"
              shape="pill"
              title={`${issue.storyPoints} story points`}
            >
              {issue.storyPoints}
            </Badge>
          )}
          <Avatar
            name={assignee?.name}
            src={assignee?.avatar}
            size="sm"
            title={assignee ? `Assignee: ${assignee.name}` : 'Unassigned'}
          />
        </div>
      </div>
    </article>
  );
});
