import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { pipeworxAuth } from '../auth';
import { pipeworxCommon } from '../common';

export const askPipeworxAction = createAction({
  auth: pipeworxAuth,
  name: 'pipeworx_ask',
  classification: 'READ',
  displayName: 'Ask Pipeworx',
  description:
    'Ask a plain-language question and get the answer from live public data, with the source it came from.',
  audience: 'both',
  aiMetadata: {
    description:
      'Answer a factual question about company filings, drugs, economics, patents, weather, government records and other public data. Routes to the right source and returns the data with its source. Use Discover Tools first to check coverage; safe to retry.',
    idempotent: true,
  },
  props: {
    question: Property.LongText({
      displayName: 'Question',
      description: 'For example: "Apple latest 10-K revenue" or "30-year mortgage rate".',
      required: true,
    }),
  },
  async run(context) {
    const body = pipeworxCommon.asRecord({
      value: await pipeworxCommon.request({
        path: '/ask',
        method: HttpMethod.POST,
        apiKey: context.auth?.secret_text,
        body: { question: context.propsValue.question },
      }),
    });
    const items = Array.isArray(body['answer']) ? body['answer'] : [body['answer']];
    const records = items.map((item) => pipeworxCommon.asRecord({ value: item }));
    const routing = pipeworxCommon.asRecord({ value: records[0]?.['ask_pipeworx'] });
    const data = records.filter((record) => !('ask_pipeworx' in record));
    const citations = data.flatMap((record) => {
      const source = record['source'];
      return typeof source === 'string' ? [source] : [];
    });
    return {
      question: body['question'],
      tool_selected: routing['tool_selected'] ?? null,
      pack: routing['pack'] ?? null,
      citations,
      answer: data,
      tier: body['tier'] ?? null,
    };
  },
});
