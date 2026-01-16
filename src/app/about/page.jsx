import React from 'react'
import Style from './about.module.css'

export default function page() {
  return (
    <div>
      <header>
        <h1>About [Your Blog Name]</h1>
      </header>

    <main className={Style.container}>
        <section className={Style.aboutsection}>
            <div className={Style.h2}>Our Story & Mission</div>
            <p>Welcome to **[Your Blog Name]**! We started this platform in **[Year]** with a simple goal: to create a space where **[mention your main topics, e.g., tech enthusiasts, travel lovers, home cooks]** can find valuable insights, engage in thoughtful discussions, and connect with a like-minded community.</p>
            <p>Our mission is to **[State a clear, inspiring mission, e.g., empower our readers with practical knowledge, share authentic travel experiences, provide delicious and easy recipes]** that make your **[e.g., life, next project, kitchen endeavors]** better. We believe in **[mention your core values, e.g., quality content, honest reviews, open communication]**.</p>
        </section>

        <section className={Style.teamsection} >
            <div className={Style.h2}>Meet the Founder: [Your Name]</div>
            <div className={Style.teammember}>
                <p>Hi, I'm **[Your Name]**, the creator and main author behind this blog. I'm a passionate **[Your Profession/Hobby, e.g., software developer, globetrotter, amateur baker]** who loves to **[mention what you do related to the blog content, e.g., explore new coding languages, document local cultures, experiment with sourdough]**. I started blogging to share my **[e.g., journey, expertise, tips]** with the world and foster a community of fellow enthusiasts.</p>
                <p>When I'm not blogging, you can find me **[mention a hobby or activity, e.g., hiking in the mountains, reading a good book, volunteering]**.</p>
            </div>
        </section>

        <section className={Style.ctaSection}>
            <div className={Style.h2}>Join Our Community</div>
            <p>We're more than just a blog—we're a community. Read our latest posts, leave a comment, and let's start a conversation!</p>
            <a href="index.html" className={Style.button}>See Our Latest Posts</a>
        </section>
    </main>
    </div>
  )
}
