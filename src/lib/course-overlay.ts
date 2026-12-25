/**
 * Darkening behind the text of the desktop course card (Academy carousel, ≥ 1200px), chosen per course in the CMS.
 * The site and the CMS picker draw the same gradients from here, so what editors pick is what visitors see.
 *
 * The card shows the photo full-bleed with the text on the left (~580 of 1080px). Course posters leave that side free
 * and put the instructor on the right, so every level darkens the text side only and is fully clear on the right —
 * the subject is never dimmed. "strong" is for bright or busy photos with no room left for text.
 * Phones and tablets show the photo above the text, without any overlay.
 */
export type CourseOverlay = "strong" | "medium" | "light";

export const COURSE_OVERLAYS = ["strong", "medium", "light"] as const satisfies readonly CourseOverlay[];

/** Courses saved before the setting existed use this. */
export const DEFAULT_COURSE_OVERLAY: CourseOverlay = "medium";

const ink = (alpha: number) => `rgba(5, 1, 1, ${alpha})`;

export const courseOverlayGradient: Record<CourseOverlay, string> = {
  strong: `linear-gradient(90deg, ${ink(0.95)} 0%, ${ink(0.86)} 42%, ${ink(0.5)} 60%, ${ink(0.1)} 80%, ${ink(0)} 100%)`,
  medium: `linear-gradient(90deg, ${ink(0.86)} 0%, ${ink(0.66)} 38%, ${ink(0.24)} 58%, ${ink(0)} 72%)`,
  light: `linear-gradient(90deg, ${ink(0.64)} 0%, ${ink(0.38)} 36%, ${ink(0)} 58%)`,
};

export const isCourseOverlay = (value: unknown): value is CourseOverlay =>
  COURSE_OVERLAYS.includes(value as CourseOverlay);
