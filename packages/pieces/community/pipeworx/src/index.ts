import { createPiece, PieceCategory } from '@activepieces/pieces-framework';
import { askPipeworxAction } from './lib/actions/ask-pipeworx';
import { callToolAction } from './lib/actions/call-tool';
import { discoverToolsAction } from './lib/actions/discover-tools';
import { pipeworxAuth } from './lib/auth';

export const pipeworx = createPiece({
  displayName: 'Pipeworx',
  description: 'Live public data for AI agents, with citations',
  auth: pipeworxAuth,
  minimumSupportedRelease: '0.88.2',
  logoUrl: 'https://pipeworx.io/pipeworx-logo-1024.png',
  categories: [PieceCategory.ARTIFICIAL_INTELLIGENCE],
  authors: ['b-gutman'],
  actions: [askPipeworxAction, discoverToolsAction, callToolAction],
  triggers: [],
});
