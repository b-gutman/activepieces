import { PieceAuth } from '@activepieces/pieces-framework';

export const pipeworxAuth = PieceAuth.SecretText({
  displayName: 'API Key (optional)',
  description: `Pipeworx works without a key at the anonymous daily limit. To raise the limit, create a free key at [pipeworx.io](https://pipeworx.io) and paste it here. Leave this connection out to call Pipeworx anonymously.`,
  required: false,
});
