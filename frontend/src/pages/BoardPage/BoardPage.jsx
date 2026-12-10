import React, { Suspense } from 'react';
import { KanbanBoardTemplate } from '../../components/templates/KanbanBoardTemplate/KanbanBoardTemplate';
import { ScrumBoardTemplate } from '../../components/templates/ScrumBoardTemplate/ScrumBoardTemplate';
import { useBoardStore } from '../../store/useBoardStore';
import styles from './BoardPage.module.scss';

const TicketDetailModal = React.lazy(() =>
  import('../../components/organisms/TicketDetailModal/TicketDetailModal')
);

export function BoardPage() {
  const activeTemplate = useBoardStore((s) => s.uiState.activeTemplate);
  const activeModalIssueId = useBoardStore((s) => s.uiState.activeModalIssueId);
  const setActiveTemplate = useBoardStore((s) => s.setActiveTemplate);

  return (
    <div className={styles.page}>
      <nav className={styles.topNav} aria-label="Workspace navigation">
        <div className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true">
            S
          </span>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Strata</span>
            <span className={styles.projectKey}>ENG Platform</span>
          </div>
        </div>

        <div className={styles.switcher} role="tablist" aria-label="Board mode switcher">
          <button
            type="button"
            role="tab"
            aria-selected={activeTemplate === 'SCRUM'}
            className={`${styles.tabBtn} ${activeTemplate === 'SCRUM' ? styles.activeTab : ''}`}
            onClick={() => setActiveTemplate('SCRUM')}
          >
            Scrum Board
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTemplate === 'KANBAN'}
            className={`${styles.tabBtn} ${activeTemplate === 'KANBAN' ? styles.activeTab : ''}`}
            onClick={() => setActiveTemplate('KANBAN')}
          >
            Kanban Board
          </button>
        </div>
      </nav>

      <main className={styles.mainContent}>
        {activeTemplate === 'SCRUM' ? <ScrumBoardTemplate /> : <KanbanBoardTemplate />}
      </main>

      <Suspense fallback={null}>
        {activeModalIssueId && <TicketDetailModal />}
      </Suspense>
    </div>
  );
}
