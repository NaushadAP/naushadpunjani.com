// Microsoft Clarity (heatmaps + session recordings) via the official @microsoft/clarity package.
// Browser + production only: callers must guard with onMount and !dev. The package is imported
// dynamically so it never loads during SSR or the build.
// Consent first: Clarity is imported and initialised ONLY after the visitor grants consent (Accept,
// or 'granted' remembered from an earlier visit). With no choice or 'denied' nothing loads and no
// cookies are set. Revoking after a grant calls consentV2 denied, which makes Clarity stop and clear its cookies.
export const CLARITY_ID = 'zrb84mq86g';
export const CONSENT_KEY = 'np-consent';

import { writable } from 'svelte/store';
import { dev } from '$app/environment';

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


export function getConsent() {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

// Apply a choice. Only 'granted' ever loads Clarity; 'denied' just tells an already loaded
// instance to stop and clear cookies (if it never loaded there is nothing to do).
export async function sendConsent(choice) {
  if (dev) return; // never load Clarity in dev, even via Cookie settings
  if (choice === 'granted') {
    const Clarity = await getClarity();
    Clarity?.consentV2({ ad_Storage: 'denied', analytics_Storage: 'granted' });
  } else if (clarityPromise) {
    const Clarity = await clarityPromise;
    Clarity?.consentV2({ ad_Storage: 'denied', analytics_Storage: 'denied' });
    Clarity?.consent(false);
  }
}

export function setConsent(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // storage blocked: choice just won't persist
  }
  return sendConsent(choice);
}
