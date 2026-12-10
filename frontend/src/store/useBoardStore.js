import { create } from 'zustand';
import { MOCK_BOARD_RESPONSE } from '../api/mockBoardData';
import { normalizeBoardResponse } from '../api/normalizeBoardResponse';

const initialEntities = normalizeBoardResponse(MOCK_BOARD_RESPONSE);

export const useBoardStore = create((set) => ({
  // Normalized entity maps
  issues: initialEntities.issues,
  columns: initialEntities.columns,
  sprints: initialEntities.sprints,
  users: initialEntities.users,

  // UI state
  uiState: {
    activeTemplate: 'SCRUM', // 'SCRUM' | 'KANBAN'
    filters: {
      search: '',
      assigneeIds: [],
    },
    activeModalIssueId: null,
  },

  // Reserved for Phase 2 optimistic rollbacks
  pendingOps: {},

  // Actions
  initializeBoard: (rawResponse) => {
    const normalized = normalizeBoardResponse(rawResponse);
    set({
      issues: normalized.issues,
      columns: normalized.columns,
      sprints: normalized.sprints,
      users: normalized.users,
    });
  },

  setActiveTemplate: (template) =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        activeTemplate: template,
      },
    })),

  setSearchFilter: (search) =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        filters: {
          ...state.uiState.filters,
          search,
        },
      },
    })),

  toggleAssigneeFilter: (userId) =>
    set((state) => {
      const current = state.uiState.filters.assigneeIds;
      const exists = current.includes(userId);
      const nextAssigneeIds = exists
        ? current.filter((id) => id !== userId)
        : [...current, userId];

      return {
        uiState: {
          ...state.uiState,
          filters: {
            ...state.uiState.filters,
            assigneeIds: nextAssigneeIds,
          },
        },
      };
    }),

  clearFilters: () =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        filters: {
          search: '',
          assigneeIds: [],
        },
      },
    })),

  openIssueModal: (issueId) =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        activeModalIssueId: issueId,
      },
    })),

  closeIssueModal: () =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        activeModalIssueId: null,
      },
    })),

  updateIssue: (issueId, updates) =>
    set((state) => {
      const existing = state.issues[issueId];
      if (!existing) return state;

      let nextPosition = updates.position ?? existing.position;

      // When moving to a different column via dropdown, place at the bottom of target column
      if (updates.columnId && updates.columnId !== existing.columnId && updates.position === undefined) {
        let maxPos = 0;
        for (const issue of Object.values(state.issues)) {
          if (issue.columnId === updates.columnId && issue.id !== issueId) {
            if (issue.position > maxPos) {
              maxPos = issue.position;
            }
          }
        }
        nextPosition = maxPos + 1000;
      }

      return {
        issues: {
          ...state.issues,
          [issueId]: {
            ...existing,
            ...updates,
            position: nextPosition,
            version: (existing.version || 1) + 1,
          },
        },
      };
    }),
}));
