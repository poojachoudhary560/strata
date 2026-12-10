/**
 * Converts raw flat JSON arrays from the board API into normalized entity maps
 * in a single O(N) pass per collection.
 *
 * @param {object} rawResponse
 * @param {Array} [rawResponse.issues]
 * @param {Array} [rawResponse.columns]
 * @param {Array} [rawResponse.sprints]
 * @param {Array} [rawResponse.users]
 * @returns {{ issues: object, columns: object, sprints: object, users: object }}
 */
export function normalizeBoardResponse(rawResponse) {
  const issues = {};
  const columns = {};
  const sprints = {};
  const users = {};

  if (!rawResponse) {
    return { issues, columns, sprints, users };
  }

  for (const col of rawResponse.columns || []) {
    columns[col.id] = col;
  }

  for (const sprint of rawResponse.sprints || []) {
    sprints[sprint.id] = sprint;
  }

  for (const user of rawResponse.users || []) {
    users[user.id] = user;
  }

  for (const issue of rawResponse.issues || []) {
    issues[issue.id] = issue;
  }

  return { issues, columns, sprints, users };
}
