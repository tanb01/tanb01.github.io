// "2025-05" -> "2025.05"; an open-ended segment ends with the translated word for "present".
export const segmentLabel = (segment, presentLabel) =>
  segment.start.replace('-', '.') + ' → ' + (segment.end ? segment.end.replace('-', '.') : presentLabel);
