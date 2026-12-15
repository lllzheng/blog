// 静态资源与 Next.js 路由使用同一发布目录。
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH}${path}`;
