"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export interface PartnerInfo {
  id: string;
  name: string;
}

// One request per page load, shared by every avatar that needs the partner.
let partnerRequest: Promise<PartnerInfo | null> | null = null;

function loadPartner(): Promise<PartnerInfo | null> {
  partnerRequest ??= fetch("/api/users/partner-info")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => (data?.id ? { id: data.id, name: data.name ?? "" } : null))
    .catch(() => null)
    .then((info) => {
      // Do not cache a miss: the partner may connect later in the same session.
      if (!info) partnerRequest = null;
      return info;
    });
  return partnerRequest;
}

/** Forget the cached partner, e.g. after the partner id changes in the profile. */
export function resetPartnerCache() {
  partnerRequest = null;
}

export function usePartnerInfo(enabled = true): PartnerInfo | null {
  const [partner, setPartner] = useState<PartnerInfo | null>(null);

  useEffect(() => {
    if (!enabled) {
      setPartner(null);
      return;
    }
    let active = true;
    loadPartner().then((info) => {
      if (active) setPartner(info);
    });
    return () => {
      active = false;
    };
  }, [enabled]);

  return partner;
}

/** The signed-in user's avatar seed: the stable user id, so renaming keeps the face. */
export function useSelfSeed(): string | null {
  const { data: session } = useSession();
  const user = session?.user;
  return user?.id || user?.login || user?.name || null;
}
