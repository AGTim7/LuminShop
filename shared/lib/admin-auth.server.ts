import "server-only";

import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { z } from "zod";
import { getPrisma } from "@/prisma/prisma-client";

const sessionCookie = "lumin_admin_session";
const sessionHours = 8;
const attemptLimit = 8;
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/admin",
} as const;
const credentialsSchema = z.object({
  login: z.string().trim().min(1).max(64),
  password: z.string().min(15).max(256),
});

type Credentials = z.infer<typeof credentialsSchema>;

function configuredCredentials() {
  if (!process.env.DATABASE_URL) return null;
  const parsed = credentialsSchema.safeParse({
    login: process.env.LUMIN_ADMIN_LOGIN,
    password: process.env.LUMIN_ADMIN_PASSWORD,
  });
  return parsed.success ? parsed.data : null;
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

function sessionHash(token: string, credentials: Credentials) {
  // Binding the token to the configured credentials invalidates sessions on rotation.
  return createHmac("sha256", credentials.password)
    .update(JSON.stringify([credentials.login, token]))
    .digest("hex");
}

export const getAdminSession = cache(async () => {
  const credentials = configuredCredentials();
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!credentials || !token || !/^[a-f0-9]{64}$/.test(token)) return null;

  const session = await getPrisma().adminSession.findFirst({
    where: { tokenHash: sessionHash(token, credentials), expiresAt: { gt: new Date() } },
    select: { expiresAt: true },
  });
  return session ? { login: credentials.login } : null;
});

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/");
  return session;
}

async function reserveLoginAttempt() {
  const requestHeaders = await headers();
  const vercelIp = process.env.VERCEL === "1" ? requestHeaders.get("x-vercel-forwarded-for") : null;
  const scope = digest(vercelIp && isIP(vercelIp) ? vercelIp : "shared").toString("hex");
  const [row] = await getPrisma().$queryRaw<{ attempts: number }[]>`
    INSERT INTO admin_login_attempts (scope, attempts, reset_at)
    VALUES (${scope}, 1, now() + interval '15 minutes')
    ON CONFLICT (scope) DO UPDATE SET
      attempts = CASE WHEN admin_login_attempts.reset_at <= now() THEN 1
        ELSE LEAST(admin_login_attempts.attempts + 1, ${attemptLimit + 1}) END,
      reset_at = CASE WHEN admin_login_attempts.reset_at <= now() THEN EXCLUDED.reset_at
        ELSE admin_login_attempts.reset_at END
    RETURNING attempts
  `;
  return row.attempts <= attemptLimit ? scope : null;
}

export async function startAdminSession(form: FormData) {
  const credentials = configuredCredentials();
  if (!credentials) return "Вход пока не настроен.";

  const parsed = credentialsSchema.safeParse({
    login: form.get("login"),
    password: form.get("password"),
  });
  const invalid = "Неверный логин или пароль.";
  if (!parsed.success) return invalid;

  try {
    const scope = await reserveLoginAttempt();
    if (!scope) return "Слишком много попыток. Попробуйте через 15 минут.";
    const valid = timingSafeEqual(digest(JSON.stringify([parsed.data.login, parsed.data.password])),
      digest(JSON.stringify([credentials.login, credentials.password])));
    if (!valid) return invalid;

    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + sessionHours * 60 * 60 * 1000);
    const prisma = getPrisma();
    await prisma.$transaction([
      prisma.adminSession.deleteMany({ where: { expiresAt: { lte: new Date() } } }),
      prisma.adminLoginAttempt.deleteMany({
        where: { OR: [{ scope }, { resetAt: { lte: new Date() } }] },
      }),
      prisma.adminSession.create({ data: { tokenHash: sessionHash(token, credentials), expiresAt } }),
    ]);
    (await cookies()).set(sessionCookie, token, { ...cookieOptions, expires: expiresAt });
    return null;
  } catch {
    return "Не удалось выполнить вход. Попробуйте ещё раз.";
  }
}

export async function endAdminSession() {
  const cookieStore = await cookies();
  const credentials = configuredCredentials();
  const token = cookieStore.get(sessionCookie)?.value;
  if (credentials && token && /^[a-f0-9]{64}$/.test(token)) {
    await getPrisma().adminSession.deleteMany({ where: { tokenHash: sessionHash(token, credentials) } });
  }
  cookieStore.set(sessionCookie, "", { ...cookieOptions, maxAge: 0 });
}
