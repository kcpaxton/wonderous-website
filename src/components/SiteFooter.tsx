import Image from 'next/image'
import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <Link href="/" className="site-footer-brand" aria-label="The Wonderous Storybook home">
          <Image
            alt="The Wonderous Storybook"
            className="site-footer-logo"
            height={768}
            src="/logo_white.png"
            width={1566}
          />
        </Link>
        <nav aria-label="Footer navigation" className="site-footer-nav">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <p>&copy; {new Date().getFullYear()} The Wonderous Storybook</p>
      </div>
    </footer>
  )
}
