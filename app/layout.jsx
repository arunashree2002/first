
import './globals.css'
import Link from 'next/link'

export default function RootLayout({children}){
 return(
 <html><body>
 <nav>
   <Link href="/">Home</Link>
   <Link href="/skills">Skills</Link>
   <Link href="/projects">Projects</Link>
   <Link href="/blog">Blog</Link>
 </nav>
 {children}
 </body></html>
 )
}
