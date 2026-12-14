# pieces-pipeworx

Live public data for AI agents, with citations. Wraps the public [Pipeworx](https://pipeworx.io) gateway at `https://gateway.pipeworx.io`.

Authentication is optional. Without an API key the gateway serves anonymous calls at its anonymous daily limit; add a Pipeworx API key (sent in the `X-API-Key` header) to raise it.

## Building

Run `turbo run build --filter=@activepieces/piece-pipeworx` to build the library.
