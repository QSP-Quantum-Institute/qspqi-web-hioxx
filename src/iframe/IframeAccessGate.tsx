import { useEffect, useState, type ReactNode } from "react";
import {
  decideGate,
  isAllowedParentOrigin,
  isEmbedded,
  readTokenFromHash,
  stripTokenFromHash,
} from "./access";
import { getHioxxIframeConfig } from "./config";
import { verifyHioxxJwt } from "./jwt";
import {
  HIOXX_IFRAME_READY,
  HIOXX_IFRAME_TOKEN,
  HIOXX_TOKEN_HASH_KEY,
} from "./protocol";

type Props = {
  children: ReactNode;
};

function referrerMatchesParent(referrer: string, allowedOrigin: string): boolean {
  if (!referrer || !allowedOrigin) {
    return false;
  }
  try {
    return new URL(referrer).origin === allowedOrigin;
  } catch {
    return false;
  }
}

export function IframeAccessGate({ children }: Props) {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    const { secret, allowedParentOrigin } = getHioxxIframeConfig();
    if (!isEmbedded(window)) {
      return;
    }

    let cancelled = false;

    async function considerToken(
      token: string,
      parentOriginAllowed: boolean
    ): Promise<void> {
      if (!secret || cancelled) {
        return;
      }
      const payload = await verifyHioxxJwt({
        token,
        secret,
        expectedParentOrigin: allowedParentOrigin,
      });
      const next = decideGate({
        embedded: true,
        parentOriginAllowed,
        tokenOk: payload !== null,
      });
      if (next === "granted" && !cancelled) {
        setGranted(true);
      }
    }

    const hashToken = readTokenFromHash(
      window.location.hash,
      HIOXX_TOKEN_HASH_KEY
    );
    if (hashToken) {
      const stripped = stripTokenFromHash(
        window.location.hash,
        HIOXX_TOKEN_HASH_KEY
      );
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}${stripped}`
      );
      const parentFromReferrer = referrerMatchesParent(
        document.referrer,
        allowedParentOrigin
      );
      void considerToken(hashToken, parentFromReferrer);
    }

    function onMessage(event: MessageEvent): void {
      if (
        typeof event.data !== "object" ||
        event.data === null ||
        event.data.type !== HIOXX_IFRAME_TOKEN
      ) {
        return;
      }
      const token =
        typeof event.data.token === "string" ? event.data.token : "";
      if (!token) {
        return;
      }
      void considerToken(
        token,
        isAllowedParentOrigin(event.origin, allowedParentOrigin)
      );
    }

    window.addEventListener("message", onMessage);
    if (allowedParentOrigin) {
      window.parent.postMessage({ type: HIOXX_IFRAME_READY }, allowedParentOrigin);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("message", onMessage);
    };
  }, []);

  if (!granted) {
    return <div className="h-full min-h-0 bg-paper" aria-label="Acceso denegado" />;
  }

  return <div className="h-full min-h-0">{children}</div>;
}
