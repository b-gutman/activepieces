import { HttpMethod, httpClient } from '@activepieces/pieces-common';

export const pipeworxCommon = {
  baseUrl: 'https://gateway.pipeworx.io',

  async request({
    path,
    method,
    apiKey,
    body,
    queryParams,
  }: {
    path: string;
    method: HttpMethod;
    apiKey: string | undefined;
    body?: Record<string, unknown>;
    queryParams?: Record<string, string>;
  }): Promise<unknown> {
    const response = await httpClient.sendRequest({
      method,
      url: `${pipeworxCommon.baseUrl}${path}`,
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { 'X-API-Key': apiKey } : {}),
      },
      body,
      queryParams,
    });
    if (response.status < 200 || response.status >= 300) {
      throw new Error(
        `Pipeworx returned ${response.status}: ${JSON.stringify(response.body)}`
      );
    }
    return response.body;
  },

  parseJsonObject({ text, label }: { text: string | undefined; label: string }): Record<string, unknown> {
    if (text === undefined || text.trim() === '') {
      return {};
    }
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      throw new Error(`${label} must be a JSON object, for example {"window": "1y"}.`);
    }
    return Object.fromEntries(Object.entries(parsed));
  },

  asRecord({ value }: { value: unknown }): Record<string, unknown> {
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      return Object.fromEntries(Object.entries(value));
    }
    return {};
  },
};
