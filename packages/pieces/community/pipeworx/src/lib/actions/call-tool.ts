import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { pipeworxAuth } from '../auth';
import { pipeworxCommon } from '../common';

export const callToolAction = createAction({
  auth: pipeworxAuth,
  name: 'pipeworx_call_tool',
  classification: 'READ',
  displayName: 'Call Tool',
  description: 'Call one named Pipeworx data tool directly with JSON arguments.',
  audience: 'both',
  aiMetadata: {
    description:
      'Call a specific Pipeworx tool by exact name with its JSON arguments and return its result. Get the name and argument schema from Discover Tools first; prefer Ask Pipeworx when you do not know the tool. Tools only read public data, so it is safe to retry.',
    idempotent: true,
  },
  props: {
    toolName: Property.ShortText({
      displayName: 'Tool Name',
      description: 'Exact tool name from Discover Tools, for example "housing_mortgage_history".',
      required: true,
    }),
    arguments: Property.Json({
      displayName: 'Arguments',
      description: 'The tool arguments as a JSON object, for example {"window": "1y"}. Leave empty for tools that take none.',
      required: false,
      defaultValue: {},
    }),
  },
  async run(context) {
    const args = pipeworxCommon.asRecord({ value: context.propsValue.arguments });
    const result = await pipeworxCommon.request({
      path: `/v1/tools/${encodeURIComponent(context.propsValue.toolName)}`,
      method: HttpMethod.POST,
      apiKey: context.auth?.secret_text,
      body: args,
    });
    return { tool: context.propsValue.toolName, result };
  },
});
