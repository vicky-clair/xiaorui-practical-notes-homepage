/**
 * 公开访问上报接口：POST /api/visit
 * ------------------------------------------------------------
 * - 过滤常见爬虫 / 自动化监控请求；
 * - 仅从 Vercel 边缘节点读取粗粒度国家/省份头，不解析城市与运营商；
 * - 客户端 IP 仅在内存中单向哈希用于去重，绝不落盘；
 * - 忽略 /admin-stats 自身访问，避免污染统计数据。
 */
import type { APIRoute } from 'astro';
import { formatCoarseRegion } from '../../lib/geo-names';
import { recordVisit } from '../../lib/analytics-store';

export const prerender = false;

const BOT_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|lighthouse|headless|phantom|puppeteer|playwright|curl|wget|python-requests|go-http-client|uptime|pingdom/i;

function extractClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return (
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    '127.0.0.1'
  );
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (!ua || BOT_UA_RE.test(ua)) {
      return new Response(null, {
        status: 204,
        headers: { 'Cache-Control': 'no-store' },
      });
    }

    let rawPath = '/';
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json') || contentType.includes('text/plain')) {
      const text = await request.text();
      if (text) {
        try {
          const parsed = JSON.parse(text) as { path?: unknown };
          if (typeof parsed.path === 'string') {
            rawPath = parsed.path;
          }
        } catch {
          // Ignore malformed body, default to '/'
        }
      }
    }

    // 忽略站长统计页与 API 自身请求
    if (rawPath.startsWith('/admin-stats') || rawPath.startsWith('/api')) {
      return new Response(null, { status: 204 });
    }

    // 仅从 Vercel 边缘请求头读取粗粒度国家/省份信息（不读取城市、街道或运营商）
    const country =
      request.headers.get('x-vercel-ip-country') ||
      request.headers.get('cf-ipcountry');
    const region = request.headers.get('x-vercel-ip-country-region');
    const coarseRegion = formatCoarseRegion(country, region);

    // 原始 IP 仅在内存中参与不可逆哈希计算，不会持久化存储
    const ip = extractClientIp(request);

    await recordVisit({
      path: rawPath,
      coarseRegion,
      ip,
      userAgent: ua,
    });
  } catch {
    // Analytics failure should never break visitor browsing
  }

  return new Response(null, {
    status: 204,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
