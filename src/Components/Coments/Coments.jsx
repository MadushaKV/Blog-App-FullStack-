"use client";

import React, { useState } from 'react'
import Styles from './coments.module.css'
import Link from 'next/link';
import Image from 'next/image';
import  useSWR  from 'swr';
import { useSession } from 'next-auth/react';

const fetcher = async (url) => {
  const res = await fetch(url);

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.message);
    throw error;
    
  }

  return data;
}


const Coments = ({ postSlug }) => {
  const {status} = useSession();

  const {data, mutate, isLoading} = useSWR(`/api/comments?postSlug=${postSlug}` , fetcher);

  const [desc, setDesc] = useState("");

  const handleSubmit = async () => {
    await fetch('/api/comments', {
      method: 'POST',
      body: JSON.stringify({ desc, postSlug}),
    });
    mutate();
  }

  return (
    <div className={Styles.container}>
        <h1 className={Styles.title}>Coments</h1>
        {status === "authenticated" ? (
            <div className={Styles.write}>
                <textarea placeholder='Write a comment...' className={Styles.input} onChange={e=>setDesc(e.target.value)}/>
                <button className={Styles.button} onClick={handleSubmit}>Send</button>
            </div>
        ) : (
            <Link href="/login">Login to write a comment.</Link>
        )}
        <div className={Styles.comments}>
          { isLoading ? "Loading..." : data?.map((item) => (

            <div className={Styles.coment} key={item.id}>
              <div className={Styles.user}>
                {item?.user.image && <Image src={item.user.image} alt="" width={50} height={50} className={Styles.image}/>}
                <div className={Styles.userInfo}>
                  <span className={Styles.username}>{item.user.name}</span>
                  <span className={Styles.date}>{item.createdAt}</span>
                </div>
              </div>
              <p className={Styles.desc}>
                {item.desc}
              </p>
            </div>

          ))}
        
        </div>
    </div>
  )
}

export default Coments;