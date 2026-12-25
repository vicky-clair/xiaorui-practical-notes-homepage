/**
 * 粗粒度地理区域名称映射（仅精确到「国家 / 省份」级）
 * ------------------------------------------------------------
 * 出于隐私克制原则，本模块刻意不解析也不展示原始 IP、区县街道、运营商或经纬度，
 * 仅将 Vercel 边缘节点注入的国家/省份代码转换为可读中文标签。
 */

const COUNTRY_NAMES: Record<string, string> = {
  CN: '中国大陆',
  HK: '中国香港',
  TW: '中国台湾',
  MO: '中国澳门',
  US: '美国',
  JP: '日本',
  SG: '新加坡',
  GB: '英国',
  CA: '加拿大',
  AU: '澳大利亚',
  DE: '德国',
  FR: '法国',
  KR: '韩国',
  NL: '荷兰',
  MY: '马来西亚',
  TH: '泰国',
  VN: '越南',
  IN: '印度',
  RU: '俄罗斯',
  BR: '巴西',
  CH: '瑞士',
  SE: '瑞典',
  ES: '西班牙',
  IT: '意大利',
  NZ: '新西兰',
  IE: '爱尔兰',
  ID: '印度尼西亚',
  PH: '菲律宾',
  AE: '阿联酋',
};

/**
 * 同时兼容 ISO 3166-2:CN 字母省份码（如 BJ/GD/ZJ）
 * 与 Vercel Edge 边缘头常用的数字行政区划码（如 11/44/33）
 */
const CN_PROVINCE_NAMES: Record<string, string> = {
  BJ: '北京',
  '11': '北京',
  TJ: '天津',
  '12': '天津',
  HE: '河北',
  '13': '河北',
  SX: '山西',
  '14': '山西',
  NM: '内蒙古',
  '15': '内蒙古',
  LN: '辽宁',
  '21': '辽宁',
  JL: '吉林',
  '22': '吉林',
  HL: '黑龙江',
  '23': '黑龙江',
  SH: '上海',
  '31': '上海',
  JS: '江苏',
  '32': '江苏',
  ZJ: '浙江',
  '33': '浙江',
  AH: '安徽',
  '34': '安徽',
  FJ: '福建',
  '35': '福建',
  JX: '江西',
  '36': '江西',
  SD: '山东',
  '37': '山东',
  HA: '河南',
  '41': '河南',
  HB: '湖北',
  '42': '湖北',
  HN: '湖南',
  '43': '湖南',
  GD: '广东',
  '44': '广东',
  GX: '广西',
  '45': '广西',
  HI: '海南',
  '46': '海南',
  CQ: '重庆',
  '50': '重庆',
  SC: '四川',
  '51': '四川',
  GZ: '贵州',
  '52': '贵州',
  YN: '云南',
  '53': '云南',
  XZ: '西藏',
  '54': '西藏',
  SN: '陕西',
  '61': '陕西',
  GS: '甘肃',
  '62': '甘肃',
  QH: '青海',
  '63': '青海',
  NX: '宁夏',
  '64': '宁夏',
  XJ: '新疆',
  '65': '新疆',
};

/**
 * 将 Vercel 边缘节点地理请求头格式化为粗粒度地域名称
 * - 中国大陆：显示「中国 · 省份」（若无省份码则仅显示「中国大陆」）
 * - 其他国家/地区：仅显示国家或地区名，不暴露城市与具体 IP
 */
export function formatCoarseRegion(
  rawCountry?: string | null,
  rawRegion?: string | null
): string {
  const country = (rawCountry || '').trim().toUpperCase();
  const region = (rawRegion || '').trim().toUpperCase();

  if (!country) {
    return '本地 / 未知区域';
  }

  if (country === 'CN') {
    const prov = CN_PROVINCE_NAMES[region];
    return prov ? `中国 · ${prov}` : '中国大陆';
  }

  const countryLabel = COUNTRY_NAMES[country];
  if (countryLabel) {
    return countryLabel;
  }

  return `海外 (${country})`;
}
