// @vitest-environment jsdom
import { beforeEach, describe, it, expect, vi } from 'vitest';
import {
  injectWebmasterID,
  removeWebmasterID,
  syncWebmasterID,
  WEBMASTERID_SITE_ID,
  WEBMASTERID_SRC,
} from '@/lib/analytics/webmasterid';

describe('central loader bridge', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    for (const key of ['localStorage', 'sessionStorage']) {
      const entries = new Map<string, string>();
      Object.defineProperty(window, key, {
        configurable: true,
        value: {
          getItem: (name: string) => entries.get(name) ?? null,
          setItem: (name: string, value: string) => entries.set(name, value),
          removeItem: (name: string) => entries.delete(name),
          get length() {
            return entries.size;
          },
        },
      });
    }
    vi.restoreAllMocks();
    Object.defineProperty(navigator, 'doNotTrack', {
      configurable: true,
      value: '0',
    });
    Object.defineProperty(navigator, 'globalPrivacyControl', {
      configurable: true,
      value: false,
    });
  });
  it('does not request analytics before consent and boots one loader after opt-in', () => {
    syncWebmasterID(document, false);
    expect(document.querySelectorAll('script')).toHaveLength(0);
    injectWebmasterID(document);
    injectWebmasterID(document);
    expect(document.querySelectorAll('script')).toHaveLength(1);
    const tag = document.querySelector('script')!;
    expect(tag.src).toBe(WEBMASTERID_SRC);
    expect(tag.dataset.wmid).toBe(WEBMASTERID_SITE_ID);
    expect(
      JSON.parse(
        window.localStorage.getItem(`wmid:consent:v1:${WEBMASTERID_SITE_ID}`)!,
      ),
    ).toMatchObject({ analytics: true });
  });
  it.each(['dnt', 'gpc'])(
    'honours %s even with an explicit grant',
    (signal) => {
      Object.defineProperty(
        navigator,
        signal === 'dnt' ? 'doNotTrack' : 'globalPrivacyControl',
        { configurable: true, value: signal === 'dnt' ? '1' : true },
      );
      syncWebmasterID(document, true);
      expect(document.querySelectorAll('script')).toHaveLength(0);
    },
  );
  it('disables the running SDK and clears only analytics state on withdrawal', () => {
    injectWebmasterID(document);
    window.localStorage.setItem('wmid:av:v1', 'visitor');
    window.localStorage.setItem('unrelated', 'keep');
    for (const key of [
      'wmid:as:v1',
      'wmid:as:last:v1',
      'wmid_pending_conversions_v1',
    ])
      window.sessionStorage.setItem(key, 'state');
    const listener = vi.fn();
    document.addEventListener('webmasterid:engagement-consent', listener, {
      once: true,
    });
    removeWebmasterID(document);
    expect(listener).toHaveBeenCalledOnce();
    expect(document.querySelector('script')!.dataset.wmidAnalytics).toBe('off');
    expect(window.localStorage.getItem('wmid:av:v1')).toBeNull();
    expect(window.sessionStorage.length).toBe(0);
    expect(window.localStorage.getItem('unrelated')).toBe('keep');
  });
});
