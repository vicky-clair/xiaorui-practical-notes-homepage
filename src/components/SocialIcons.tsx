import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * 小瑞实用笔记官方应用图标（取自 WinUI 3 应用正式资源 AppIcon.png）
 */
export function XiaoruiLogo({ className = 'w-7 h-7' }: IconProps) {
  return (
    <img
      src="/app-icon.png"
      alt=""
      width={256}
      height={256}
      decoding="async"
      className={`object-contain select-none ${className}`}
      aria-hidden="true"
    />
  );
}

/** 小红书品牌矢量图标 */
export function XiaohongshuIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="currentColor" />
      <path
        d="M6.4 8.7h2.1v6.6H6.4V8.7Zm3.3 0h4.7v1.7h-1.5v3.2h1.6v1.7H9.6v-1.7h1.5v-3.2H9.7V8.7Zm5.7 0h2.1v2.5h1.1v1.6h-1.1v2.5h-2.1V8.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** 微博品牌矢量图标 */
export function WeiboIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.6 19.6c-4.3 0-7.6-2.1-7.6-5.2 0-1.9 1.1-4.1 3-6 2.5-2.5 5.4-3.6 6.6-2.4.5.5.6 1.3.3 2.3 1.4-.6 2.8-.6 3.5.1.6.6.6 1.6.1 2.7 1.3.7 2.1 1.8 2.1 3.1 0 3.1-3.5 5.4-8 5.4Z"
        fill="currentColor"
      />
      <ellipse cx="9.4" cy="14.9" rx="3.7" ry="2.6" fill="#FFFFFF" />
      <circle cx="8.8" cy="15.1" r="1.45" fill="currentColor" />
      <circle cx="8.3" cy="14.6" r="0.45" fill="#FFFFFF" />
      <path
        d="M15.8 5.4a5.2 5.2 0 0 1 4.5 4.5M15.5 8.1a2.6 2.6 0 0 1 2.2 2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** B站品牌矢量图标 */
export function BilibiliIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 4.5 10.5 7M16 4.5 13.5 7" />
      <rect x="3" y="7" width="18" height="12.5" rx="3.5" />
      <path d="M8.5 12v2.2M15.5 12v2.2" />
    </svg>
  );
}
