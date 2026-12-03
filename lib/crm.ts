type CrmPayload = Record<string, unknown>;

export async function forwardToCrm(payload: CrmPayload): Promise<void> {
  const url = process.env.CRM_INGEST_URL;
  const key = process.env.CRM_INGEST_KEY;
  if (!url || !key) return;

  try {
    const response = await fetch(`${url.replace(/\/+$/, '')}/api/ingest`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-crm-key': key },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) {
      console.error('CRM forward failed:', response.status, await response.text().catch(() => ''));
    }
  } catch (error) {
    console.error('CRM forward failed:', error);
  }
}
