import type { Metadata, Viewport } from 'next'
import './globals.css'
import { I18nProvider } from '@/components/i18n-provider'
import { ThemeProvider } from '@/components/theme-provider'
import { getLocale, getMessages } from '@/lib/i18n/server'

export const metadata: Metadata = {
  title: 'GoodCook',
  description: '一起吃饭，一起成长',
  // 声明支持双配色：浏览器原生控件、滚动条、输入框随明暗切换
  colorScheme: 'light dark',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo.webp', type: 'image/webp' },
    ],
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.json',
  // 添加到主屏后：状态栏底色跟随主题，文字保持可读（不用 black-translucent，
  // 那会让状态栏文字强制变白，浅色主题下看不清）
  appleWebApp: {
    capable: true,
    title: 'GoodCook',
    statusBarStyle: 'default',
  },
}

export const viewport: Viewport = {
  // 只输出一条，运行时由 ThemeProvider 改写。
  // 带 media 的多条在部分浏览器（如安卓 Edge）只认第一条，深色下会一直用浅色值。
  themeColor: '#f2f5f1',
  // cover：允许页面延伸到刘海与状态栏区域（配合安全区留白）
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

/** 首帧前同步应用主题，避免暗色用户看到白色闪烁 */
const themeInitScript = `(function(){try{var t=localStorage.getItem('goodcook-theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',d?'#121518':'#f2f5f1');var p=localStorage.getItem('goodcook-palette');if(p)document.documentElement.dataset.theme=p;var sk=localStorage.getItem('goodcook-skin');if(sk&&sk!=='classic')document.documentElement.dataset.skin=sk;var na=localStorage.getItem('goodcook-nav-alpha');if(na)document.documentElement.style.setProperty('--mf-nav-alpha',na+'%');var z=localStorage.getItem('goodcook-scale');if(z)document.documentElement.style.zoom={sm:'0.92',md:'',lg:'1.08'}[z]||''}catch(e){}})()`

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  const messages = getMessages(locale)
  return (
    <html lang={locale === 'zh' ? 'zh-CN' : 'en'} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <I18nProvider locale={locale} messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
