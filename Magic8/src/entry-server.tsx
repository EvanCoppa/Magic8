// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

import type { JSX } from "solid-js";

interface DocumentProps {
  assets: JSX.Element;
  children: JSX.Element;
  scripts: JSX.Element;
}

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }: DocumentProps) => (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
