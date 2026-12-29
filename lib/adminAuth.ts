import type { MiddlewareHandler } from "hono";
import { supabase } from "@/lib/supabase";

const getAdminEmails = () =>
  (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

// Supabase は誰でも新規登録できるため、ログイン済みかどうかだけでなく
// ADMIN_EMAILS に載っている確認済みメールアドレスかまで検証する（未設定なら全員拒否）
export const requireAdmin: MiddlewareHandler = async (c, next) => {
  const token = c.req.header("Authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) {
    return c.json({ message: "ログインが必要です" }, 401);
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);
  if (error || !user) {
    return c.json({ message: "ログインが必要です" }, 401);
  }

  const email = user.email_confirmed_at ? user.email?.toLowerCase() : undefined;
  if (!email || !getAdminEmails().includes(email)) {
    return c.json({ message: "管理者権限がありません" }, 403);
  }

  await next();
};
