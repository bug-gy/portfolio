'use client';

export const ANALYTICS_EVENTS = {
  PROJECT_CLICK: 'project_click',
  CONTACT_SUBMIT: 'contact_submit',
  RESUME_DOWNLOAD: 'resume_download',
  SOCIAL_CLICK: 'social_click',
  BLOG_READ: 'blog_read',
  BLOG_CLICK: 'blog_click',
} as const;

type EventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export function trackEvent(name: EventName, properties?: Record<string, string | number | boolean>) {
  try {
    if (typeof window === 'undefined') return;

    // Plausible
    if (typeof window !== 'undefined' && (window as any).plausible) {
      (window as any).plausible(name, {
        props: properties || {},
      });
    }
  } catch (error) {
    // Silently fail - analytics should never break the app
  }
}
