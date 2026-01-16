import React from 'react'
import styles from "./navBar.module.css"
import Image from 'next/image'
import Link from 'next/link'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import { AuthLinks } from '../AuthLinks/AuthLinks'

export const NavBar = () => {
  return (
    <div className={styles.container}>
      <div className={styles.social}>
        <Image src="/facebook.png" alt="FaceBook" width={24} height={24}></Image>
        <Image src="/instagram.png" alt="Instergram" width={24} height={24}></Image>
        <Image src="/TikTok.png" alt="TikTok" width={24} height={24}></Image>
        <Image src="/youtube.png" alt="YouTube" width={24} height={24}></Image>
      </div>
      <div className={styles.logo}>
        LamaBlog
      </div>
      <div className={styles.links}>
        <ThemeToggle />
        <Link href="/" className={styles.link}>HomePage</Link>
        <Link href="/about" className={styles.link}>About</Link>
        <Link href="/contact" className={styles.link}>Contact</Link>
        <AuthLinks />
      </div>
    </div>
  )
}
