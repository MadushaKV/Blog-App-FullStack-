import React from 'react'
import Styles from './blog.module.css'
import { CardList } from '@/Components/CardList/CardList';
import { Menu } from '@/Components/Menu/Menu';

function BlogPage({searchParams}) {
  const page = searchParams.page || 1;
  const {cat} = searchParams;
  return (
    <div className={Styles.container}>
        <h1 className={Styles.title}>{cat} Blog</h1>
        <div className={Styles.content}>
            <CardList page={page} cat={cat}/>
            <Menu />
        </div>

    </div>
  )
}

export default BlogPage;