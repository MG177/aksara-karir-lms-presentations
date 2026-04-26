import { wahaPost } from '@/lib/waha/client';

export type NotifyDeveloperResult = {
  ok: boolean;
  messageId?: string;
  error?: string;
};

function isNotifyDeveloperDisabled(): boolean {
  const v = process.env.DISABLE_NOTIFY_DEVELOPER?.trim().toLowerCase();
  return v === 'true' || v === '1' || v === 'yes';
}

/**
 * Send a text message to the configured developer chat via WAHA.
 * Fire-and-forget safe: returns { ok: false, error } when env is missing or request fails.
 */
export async function notifyDeveloper(text: string): Promise<NotifyDeveloperResult> {
  if (process.env.NODE_ENV === 'development') {
    return { ok: false, error: 'skipped_dev' };
  }
  if (isNotifyDeveloperDisabled()) {
    return { ok: false, error: 'skipped_disabled' };
  }

  const baseUrl = process.env.WAHA_BASE_URL?.trim();
  const chatId = process.env.NOTIFY_DEVELOPER_CHAT_ID?.trim();
  const session = process.env.WAHA_SESSION?.trim() || 'default';

  if (!baseUrl || !chatId) {
    return {
      ok: false,
      error: !baseUrl
        ? 'WAHA_BASE_URL is not set'
        : 'NOTIFY_DEVELOPER_CHAT_ID is not set',
    };
  }

  try {
    const res = await wahaPost<{ id?: string }>('/api/sendText', {
      session,
      chatId,
      text,
    });
    return { ok: true, messageId: res?.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[notifyDeveloper]', err);
    return { ok: false, error: message };
  }
}
