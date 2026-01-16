import React from 'react'
import styles from './Menu.module.css'
// import Link from 'next/link'
import { MenuPost } from '../MenuPosts/MenuPost'
// import { MenuCategory } from '../MenuCategory/MenuCategory'

export const Menu = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.subTittle}>{"What's hot"}</h2>
      <h1 className={styles.tittle}>Most popular</h1>
      <MenuPost withImage={true}/>

      {/* <h2 className={styles.subTittle}>Chosen by the editor</h2>
      <h1 className={styles.tittle}>Editors pick</h1>

      <MenuCategory/>

      <h2 className={styles.subTittle}>Chosen by the editor</h2>
      <h1 className={styles.tittle}>Editors pick</h1>
      <MenuPost withImage={true}/> */}

    </div>

    
    
  )
}
