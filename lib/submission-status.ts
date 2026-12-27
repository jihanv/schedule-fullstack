function normalizeSubmissionStatus(value: string): string {
  return value.normalize("NFKC").replace(/\s+/g, "").trim().toLowerCase();
}

export function isSubmittedStatus(value: string): boolean {
  const status = normalizeSubmissionStatus(value);

  if (!status) {
    return false;
  }

  const explicitlyNotSubmitted = ["notsubmitted", "unsubmitted", "未提出"];

  if (explicitlyNotSubmitted.includes(status)) {
    return false;
  }

  if (status.startsWith("未提出")) {
    return false;
  }

  /*
   * Treat any other nonempty status as submitted.
   *
   * This supports values such as:
   *
   * Submitted
   * 提出
   * 提出済
   * 提出済み
   */
  return true;
}
