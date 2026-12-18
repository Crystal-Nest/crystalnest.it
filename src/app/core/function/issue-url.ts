export interface IssueReport {
  title: string;
  behavior: string;
  error: string;
}

export function issueUrl({title, behavior, error}: IssueReport, page: string, os: string): string {
  const query = new URLSearchParams({
    template: 'bug_report.yml',
    title,
    behavior,
    page,
    os,
    error
  });
  return `https://github.com/Crystal-Nest/crystalnest.it/issues/new?${query}`;
}
