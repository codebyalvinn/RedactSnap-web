"use client";

import { useSyncExternalStore } from "react";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Polar adds ?checkout_id= to the Success URL. Shown as plain text only, and only if it looks like an id. */
function read() {
  const id = new URLSearchParams(window.location.search).get("checkout_id") ?? "";
  return UUID.test(id) ? id : "";
}

const never = () => () => {};

export function OrderReference() {
  const id = useSyncExternalStore(never, read, () => "");
  return id && <p className="mt-4 text-caption break-all text-ink/70">Order reference: {id}</p>;
}
