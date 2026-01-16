import React from 'react'
import Styles from './page.module.css'
import Image from 'next/image'
import { Menu } from '@/Components/Menu/Menu';
import Coments from '@/Components/Coments/Coments';

const getData = async (slug) => {
  const res = await fetch(`http://localhost:3000/api/posts/${slug}`, {cache: 'no-store'});

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
};

const SinglePage = async({params}) => {
    const slug = params.slug;
    const data = await getData(slug);
  return (
    <div className={Styles.container}>
        <div className={Styles.infoContainer}>
            <div className={Styles.textContainer}>
                <h1 className={Styles.title}>{data?.title}</h1>
                <div className={Styles.user}>
                    {data?.user.image && <div className={Styles.userImageContainer}>
                        <Image src={data?.user.image} alt="" fill className={Styles.avatar}/>
                    </div>}
                    <div className={Styles.userTextContainer}>
                        <span className={Styles.username}>{data?.user.name}</span>
                        <span className={Styles.date}>01.01.2025</span>
                    </div>
                </div>
            </div>

            {data?.img &&<div className={Styles.imageContainer}>
                <Image src={data?.img} alt="" fill className={Styles.image}/>
            </div>}

        </div>
        <div className={Styles.content}>
            <div className={Styles.post}>
                <div className={Styles.desc}  dangerouslySetInnerHTML={{__html: data?.desc}}/>
                    
                <div className={Styles.Coment}>
                    <Coments postSlug={slug}/>
                </div>
            </div>
            <Menu/>
        </div>
    </div>
  )
}

export default SinglePage;