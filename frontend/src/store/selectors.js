/**
 * Modular derived selector pipeline:
 * Raw Store -> 1. Scope Filter -> 2. Search & Assignee Filter -> 3. Group into columns -> 4. Sort by position asc -> { [columnId]: issueId[] }
 *
 * Designed as pure stage functions so Phase 1B can insert a `groupBy` / swimlanes stage cleanly.
 */

export const BOARD_SCOPES = {
  ACTIVE_SPRINT: 'ACTIVE_SPRINT',
  ALL_NON_ARCHIVED: 'ALL_NON_ARCHIVED',
};

/**
 * Finds the active sprint object, if one exists.
 */
export function selectActiveSprint(sprints) {
  for (const sprint of Object.values(sprints || {})) {
    if (sprint.status === 'ACTIVE') {
      return sprint;
    }
  }
  return null;
}

/**
 * Returns columns sorted by their numeric `order` ascending.
 */
export function selectOrderedColumns(columns) {
  return Object.values(columns || {}).sort((a, b) => a.order - b.order);
}

/**
 * Stage 1: Scope Filter (Kanban non-archived vs Scrum active sprint).
 */
export function filterIssuesByScope(issuesMap, scope, activeSprintId) {
  const result = [];
  for (const issue of Object.values(issuesMap || {})) {
    if (issue.archived) continue;

    if (scope === BOARD_SCOPES.ACTIVE_SPRINT) {
      if (activeSprintId && issue.sprintId === activeSprintId) {
        result.push(issue);
      }
    } else {
      result.push(issue);
    }
  }
  return result;
}

/**
 * Stage 2: Search & Assignee Filter.
 */
export function filterIssuesByCriteria(issueList, filters) {
  const rawSearch = (filters?.search || '').trim().toLowerCase();
  const assigneeIds = filters?.assigneeIds || [];
  const hasAssigneeFilter = assigneeIds.length > 0;

  if (!rawSearch && !hasAssigneeFilter) {
    return issueList;
  }

  return issueList.filter((issue) => {
    if (hasAssigneeFilter && !assigneeIds.includes(issue.assigneeId)) {
      return false;
    }

    if (rawSearch) {
      const keyMatch = issue.key.toLowerCase().includes(rawSearch);
      const titleMatch = issue.title.toLowerCase().includes(rawSearch);
      const descMatch = (issue.description || '').toLowerCase().includes(rawSearch);
      if (!keyMatch && !titleMatch && !descMatch) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Stage 3: Group filtered issues into column buckets.
 */
export function groupIssuesIntoColumns(issueList, columnsMap) {
  const buckets = {};
  for (const col of Object.values(columnsMap || {})) {
    buckets[col.id] = [];
  }

  for (const issue of issueList) {
    if (buckets[issue.columnId]) {
      buckets[issue.columnId].push(issue);
    }
  }

  return buckets;
}

/**
 * Stage 4: Sort each column bucket by numeric `position` ascending and project to issueId[].
 */
export function sortColumnBucketsToIds(buckets) {
  const result = {};
  for (const [columnId, issueList] of Object.entries(buckets)) {
    result[columnId] = [...issueList]
      .sort((a, b) => {
        if (a.position !== b.position) {
          return a.position - b.position;
        }
        return a.key.localeCompare(b.key);
      })
      .map((issue) => issue.id);
  }
  return result;
}

/**
 * Composed pipeline returning `{ [columnId]: issueId[] }`.
 */
export function selectBoardColumnIssues({ issues, columns, sprints, filters, scope }) {
  const activeSprint = selectActiveSprint(sprints);
  const scopedIssues = filterIssuesByScope(issues, scope, activeSprint?.id || null);
  const filteredIssues = filterIssuesByCriteria(scopedIssues, filters);
  const groupedBuckets = groupIssuesIntoColumns(filteredIssues, columns);
  return sortColumnBucketsToIds(groupedBuckets);
}
