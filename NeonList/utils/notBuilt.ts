/**
 * A button for something this app does not do yet. In Snapp's preview it opens the chat with a request to build it,
 * written in but not sent (the creator decides); in a published app it does nothing.
 *
 * Usage: onPress={() => notBuilt('Share the recipe')}
 */
export function notBuilt(feature?: string, where?: string): void {
  const what = String(feature || '').trim();
  const message =
    `Make this button work${what ? `: "${what}"` : ''}.` +
    (where ? `\nIt is in ${where} and does nothing yet.` : '');
  const payload = { type: 'SUGGEST_CHAT_MESSAGE', message };
  const w: any = typeof window !== 'undefined' ? window : undefined;
  try {
    if (w?.__SNAPP_BRIDGE?.postMessage) w.__SNAPP_BRIDGE.postMessage(payload);
    else if (w?.ReactNativeWebView?.postMessage) w.ReactNativeWebView.postMessage(JSON.stringify(payload));
    else if (w?.parent && w.parent !== w) w.parent.postMessage(payload, '*');
  } catch {
    /* no Snapp host: a published app */
  }
}

export default notBuilt;
