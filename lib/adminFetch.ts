"use client";

import { supabase } from "@/lib/supabase";

// 管理者用 API を、ログイン中のアクセストークン付きで呼び出す
export const adminFetch = async (url: string, init: RequestInit = {}) => {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const headers = new Headers(init.headers);
  if (session) headers.set("Authorization", `Bearer ${session.access_token}`);

  return fetch(url, { ...init, headers });
};
