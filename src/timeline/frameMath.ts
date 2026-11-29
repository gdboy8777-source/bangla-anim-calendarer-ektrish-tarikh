export function secondsToFrame(seconds: number, fps: number): number {
  return Math.round(seconds * fps);
}

export function audioDurationToTotalFrames(audioDurationSeconds: number, fps: number): number {
  return Math.ceil(audioDurationSeconds * fps);
}

export function exclusiveEndToCliInclusive(endFrameExclusive: number): number {
  if (endFrameExclusive <= 0) {
    throw new Error(`Invalid exclusive end frame: ${endFrameExclusive}`);
  }
  return endFrameExclusive - 1;
}

export function validateShotRanges(
  shots: ReadonlyArray<{ shot_id: string; startFrame: number; endFrame: number }>,
  expectedTotalFrames?: number
): string[] {
  const errors: string[] = [];
  if (shots.length === 0) {
    errors.push("Timeline has zero shots");
    return errors;
  }
  if (shots[0].startFrame !== 0) {
    errors.push(`First shot ${shots[0].shot_id} starts at ${shots[0].startFrame}, expected 0`);
  }
  for (let i = 0; i < shots.length; i++) {
    const s = shots[i];
    if (s.endFrame <= s.startFrame) {
      errors.push(`Shot ${s.shot_id} has non-positive duration [${s.startFrame}, ${s.endFrame})`);
    }
    if (i > 0) {
      const prev = shots[i - 1];
      if (s.startFrame !== prev.endFrame) {
        errors.push(
          `Gap or overlap between ${prev.shot_id} (end=${prev.endFrame}) and ${s.shot_id} (start=${s.startFrame})`
        );
      }
    }
  }
  const lastEnd = shots[shots.length - 1].endFrame;
  if (expectedTotalFrames !== undefined && lastEnd !== expectedTotalFrames) {
    errors.push(`Timeline ends at ${lastEnd}, expected ${expectedTotalFrames}`);
  }
  return errors;
}
