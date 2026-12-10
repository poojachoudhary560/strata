import { useEffect, useMemo, useState } from 'react';
import { selectOrderedColumns } from '../../../store/selectors';
import { useBoardStore } from '../../../store/useBoardStore';
import { Avatar } from '../../atoms/Avatar/Avatar';
import { Badge } from '../../atoms/Badge/Badge';
import { Button } from '../../atoms/Button/Button';
import { IssueTypeIcon } from '../../atoms/IssueTypeIcon/IssueTypeIcon';
import { PriorityIcon } from '../../atoms/PriorityIcon/PriorityIcon';
import styles from './TicketDetailModal.module.scss';

export function TicketDetailModal() {
  const issueId = useBoardStore((s) => s.uiState.activeModalIssueId);
  const issue = useBoardStore((s) => (issueId ? s.issues[issueId] : null));
  const parentIssue = useBoardStore((s) =>
    s.issues[issueId]?.parentId ? s.issues[s.issues[issueId].parentId] : null
  );
  const columnsMap = useBoardStore((s) => s.columns);
  const usersMap = useBoardStore((s) => s.users);
  const sprintsMap = useBoardStore((s) => s.sprints);

  const closeIssueModal = useBoardStore((s) => s.closeIssueModal);
  const openIssueModal = useBoardStore((s) => s.openIssueModal);
  const updateIssue = useBoardStore((s) => s.updateIssue);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftDescription, setDraftDescription] = useState('');

  const orderedColumns = useMemo(() => selectOrderedColumns(columnsMap), [columnsMap]);
  const users = useMemo(() => Object.values(usersMap), [usersMap]);

  useEffect(() => {
    if (issue) {
      setDraftTitle(issue.title);
      setDraftDescription(issue.description || '');
    }
  }, [issue?.id, issue?.title, issue?.description]);

  useEffect(() => {
    if (!issueId) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeIssueModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [issueId, closeIssueModal]);

  if (!issueId || !issue) return null;

  const currentAssignee = issue.assigneeId ? usersMap[issue.assigneeId] : null;
  const currentSprint = issue.sprintId ? sprintsMap[issue.sprintId] : null;

  const commitTextChanges = () => {
    const trimmedTitle = draftTitle.trim();
    const nextTitle = trimmedTitle || issue.title;
    const nextDesc = draftDescription;

    if (nextTitle !== issue.title || nextDesc !== (issue.description || '')) {
      updateIssue(issue.id, {
        title: nextTitle,
        description: nextDesc,
      });
    }
    if (!trimmedTitle) {
      setDraftTitle(issue.title);
    }
  };

  const handleClose = () => {
    commitTextChanges();
    closeIssueModal();
  };

  const handleStatusChange = (e) => {
    updateIssue(issue.id, { columnId: e.target.value });
  };

  const handleAssigneeChange = (e) => {
    const val = e.target.value;
    updateIssue(issue.id, { assigneeId: val || null });
  };

  const isDirty =
    draftTitle.trim() !== issue.title || draftDescription !== (issue.description || '');

  return (
    <div
      className={styles.backdrop}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-key"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <div className={styles.breadcrumbs}>
            {parentIssue && (
              <>
                <button
                  type="button"
                  className={styles.parentLink}
                  onClick={() => {
                    commitTextChanges();
                    openIssueModal(parentIssue.id);
                  }}
                  title={`Open parent issue: ${parentIssue.title}`}
                >
                  <IssueTypeIcon type={parentIssue.type} />
                  <span>{parentIssue.key}</span>
                </button>
                <span className={styles.slash}>/</span>
              </>
            )}
            <span className={styles.currentKey} id="ticket-modal-key">
              <IssueTypeIcon type={issue.type} />
              <span>{issue.key}</span>
            </span>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={handleClose}
            aria-label="Close issue detail modal"
            title="Close (Esc)"
          >
            ×
          </button>
        </header>

        <div className={styles.body}>
          <div className={styles.mainColumn}>
            <label className={styles.fieldLabel} htmlFor="ticket-title-input">
              Title
            </label>
            <input
              id="ticket-title-input"
              type="text"
              className={styles.titleInput}
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={commitTextChanges}
              placeholder="Issue summary"
            />

            <label className={styles.fieldLabel} htmlFor="ticket-desc-input">
              Description
            </label>
            <textarea
              id="ticket-desc-input"
              className={styles.descTextarea}
              value={draftDescription}
              onChange={(e) => setDraftDescription(e.target.value)}
              onBlur={commitTextChanges}
              rows={6}
              placeholder="Add a description..."
            />

            {isDirty && (
              <div className={styles.saveBar}>
                <Button variant="primary" size="sm" onClick={commitTextChanges}>
                  Save Changes
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDraftTitle(issue.title);
                    setDraftDescription(issue.description || '');
                  }}
                >
                  Discard
                </Button>
              </div>
            )}
          </div>

          <aside className={styles.metaColumn}>
            <div className={styles.metaSection}>
              <label className={styles.metaLabel} htmlFor="ticket-status-select">
                Status
              </label>
              <select
                id="ticket-status-select"
                className={styles.select}
                value={issue.columnId}
                onChange={handleStatusChange}
              >
                {orderedColumns.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.title}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.metaSection}>
              <label className={styles.metaLabel} htmlFor="ticket-assignee-select">
                Assignee
              </label>
              <div className={styles.assigneeRow}>
                <Avatar name={currentAssignee?.name} src={currentAssignee?.avatar} size="sm" />
                <select
                  id="ticket-assignee-select"
                  className={styles.select}
                  value={issue.assigneeId || ''}
                  onChange={handleAssigneeChange}
                >
                  <option value="">Unassigned</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.detailsCard}>
              <h4 className={styles.detailsHeading}>Details</h4>

              <div className={styles.detailRow}>
                <span className={styles.detailKey}>Type</span>
                <IssueTypeIcon type={issue.type} showLabel />
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailKey}>Priority</span>
                <PriorityIcon priority={issue.priority} showLabel />
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailKey}>Story Points</span>
                <Badge variant="neutral" size="xs" shape="pill">
                  {issue.storyPoints !== null && issue.storyPoints !== undefined
                    ? issue.storyPoints
                    : '—'}
                </Badge>
              </div>

              <div className={styles.detailRow}>
                <span className={styles.detailKey}>Sprint</span>
                <span className={styles.detailValue}>
                  {currentSprint ? currentSprint.name.split('—')[0].trim() : 'Backlog'}
                </span>
              </div>

              {parentIssue && (
                <div className={styles.detailRow}>
                  <span className={styles.detailKey}>Parent</span>
                  <button
                    type="button"
                    className={styles.inlineParentBtn}
                    onClick={() => {
                      commitTextChanges();
                      openIssueModal(parentIssue.id);
                    }}
                  >
                    {parentIssue.key}
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default TicketDetailModal;
