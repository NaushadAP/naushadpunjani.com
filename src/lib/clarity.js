// Microsoft Clarity (heatmaps + session recordings) via the official @microsoft/clarity package.
// Browser + production only: callers must guard with onMount and !dev. The package is imported
// dynamically so it never loads during SSR or the build.
// Until a visitor chooses, Clarity's own default consent mode applies (we grant nothing).
export const CLARITY_ID = 'zrb84mq86g';
export const CONSENT_KEY = 'np-consent';

import { writable } from 'svelte/store';

// Set true to (re)open the consent banner from anywhere, e.g. a footer "Cookie settings" link.
export const consentOpen = writable(false);
export function openConsent() {
  consentOpen.set(true);
}

let clarityPromise = null;

function getClarity() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!clarityPromise) {
    clarityPromise = import('@microsoft/clarity').then((m) => {
      const Clarity = m.default;
      Clarity.init(CLARITY_ID);
      return Clarity;
    });
  }
  return clarityPromise;
}

export function loadClarity() {
  return getClarity();
}

export function getConsent() {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export async function sendConsent(choice) {
  const Clarity = await getClarity();
  Clarity?.consentV2({
    ad_Storage: 'denied',
    analytics_Storage: choice === 'granted' ? 'granted' : 'denied'
  });
}

export function setConsent(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // storage blocked: choice just won't persist
  }
  return sendConsent(choice);
}
