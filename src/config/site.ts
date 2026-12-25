/**
 * 小瑞实用笔记-日记笔记小说写作一站式工具 · 站点全局配置中心
 * ------------------------------------------------------------
 * 所有外部链接、版本号、官方社媒地址与邮件配置均集中在此文件。
 * 页面展示文案（简体中文 / English / 日本語）统一维护在 `src/i18n/translations.ts`。
 */

export const SITE_CONFIG = {
  /** 品牌短名 */
  brandName: '小瑞实用笔记',
  /** 完整软件名称（与 Microsoft Store 上架名称保持一致） */
  fullTitle: '小瑞实用笔记-日记笔记小说写作一站式工具',
  /** 英文品牌名 */
  brandEn: 'XiaoRui Practical Notes',
  /** 当前展示版本号 */
  version: 'v1.3.1',
  /** 版权年份 */
  releaseDate: '2026',
  /** 支持平台说明 */
  platform: 'Windows 10 / 11 (x64) · 原生 WinUI 3',

  /** 官方社交媒体与联系方式 */
  socials: {
    xiaohongshu: {
      name: '小红书',
      url: 'https://www.xiaohongshu.com/user/profile/5bd711a0cb19f40001fd8b06',
    },
    bilibili: {
      name: 'B站',
      url: 'https://space.bilibili.com/1522750716',
    },
    weibo: {
      name: '微博',
      url: 'https://weibo.com/u/1465038293',
    },
    github: {
      name: 'GitHub',
      url: 'https://github.com/vicky-clair/xiaorui-mknote',
    },
    /** 作者联系邮箱（点击发邮件功能会直接拉起用户本机邮箱客户端） */
    email: 'cmhujunrui@126.com',
    /** 客服 / 交流群微信号（定价弹窗内支持一键复制） */
    wechatId: 'xiaorui_notes_kf',
  },

  /**
   * 生成带预填主题与正文的 mailto 链接，点击后可直接拉起系统默认邮箱客户端
   */
  getMailtoHref(
    subject = '【小瑞实用笔记】使用咨询与建议反馈',
    body = '你好小瑞，关于「小瑞实用笔记」我想咨询：\n\n'
  ) {
    const params = new URLSearchParams({ subject, body });
    return `mailto:${this.socials.email}?${params.toString().replace(/\+/g, '%20')}`;
  },

  /** 官方下载通道（唯一官方分发渠道：Microsoft Store 微软应用商店） */
  downloads: {
    microsoftStore: 'https://apps.microsoft.com/detail/9NMZJ78TTWFV',
  },
};
