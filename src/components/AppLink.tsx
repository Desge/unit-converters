import NextLink from 'next/link';
import type { ComponentProps } from 'react';

type AppLinkProps = ComponentProps<typeof NextLink>;

/**
 * 统一站内链接封装：默认关闭 Next.js 视口自动预取，
 * 避免页面加载与滚动时产生大量后台 RSC 预取请求，同时保留标准 SSR <a> 标签与点击客户端导航。
 */
export default function AppLink({ prefetch = false, ...props }: AppLinkProps) {
  return <NextLink prefetch={prefetch} {...props} />;
}
