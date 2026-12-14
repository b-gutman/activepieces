import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { pipeworxAuth } from '../auth';
import { pipeworxCommon } from '../common';

export const discoverToolsAction = createAction({
  auth: pipeworxAuth,
  name: 'pipeworx_discover_tools',
  classification: 'SEARCH',
  displayName: 'Discover Tools',
  description: 'Find which Pipeworx data tools cover a topic, with their input schemas.',
  audience: 'both',
  aiMetadata: {
    description:
      'Search the Pipeworx tool catalog by topic and return matching tool names, descriptions and input schemas. Use before Call Tool to get an exact tool name and its arguments; does not count against the daily question limit. Safe to retry.',
    idempotent: true,
  },
  props: {
    topic: Property.ShortText({
      displayName: 'Topic',
      description: 'What you want data about, for example "mortgage rate" or "FDA drug recalls".',
      required: true,
    }),
    limit: Property.Number({
      displayName: 'Maximum Results',
      description: 'Between 1 and 50. Defaults to 20.',
      required: false,
    }),
  },
  async run(context) {
    const limit = Math.min(Math.max(Math.trunc(context.propsValue.limit ?? 20), 1), 50);
    return pipeworxCommon.asRecord({
      value: await pipeworxCommon.request({
        path: '/tools',
        method: HttpMethod.GET,
        apiKey: context.auth?.secret_text,
        queryParams: { q: context.propsValue.topic, limit: String(limit) },
      }),
    });
  },
});
