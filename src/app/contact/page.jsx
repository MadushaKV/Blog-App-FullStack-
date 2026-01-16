import React from 'react'
import Style from './contact.module.css'

export default function page() {
  return (
    <div>

    <header className={Style.headerTitle}>
        <h1 className={Style.h100}>Get in Touch</h1>
    </header>

    <main className={Style.container}>
        <section className={Style.contactinfo}>
            <div className={Style.h2}>We'd Love to Hear From You!</div>
            <p>Have a question, a suggestion for a blog topic, or interested in a collaboration? Fill out the form below or use one of our direct contact methods.</p>

            <div className={Style.h3}>Direct Contact</div>
            <ul>
                <li>**General Inquiries:** <a href="mailto:info@[yourdomain.com]">info@[yourdomain.com]</a></li>
                <li>**Collaboration/Partnerships:** <a href="mailto:partners@[yourdomain.com]">partners@[yourdomain.com]</a></li>
                <li>**Social Media:** <a href="[Link to your preferred social media]">@YourSocialHandle</a> on X/Instagram/etc.</li>
            </ul>
        </section>

        <section className={Style.contactformsection}>
            <div className={Style.h2}>Send Us a Message</div>
            <form action="[A server-side script or service to handle form submission]" method="POST" className={Style.contactform}>
                <div className={Style.formgroup}>
                    <label htmlFor="name">Your Name:</label>
                    <input className={Style.input} type="text" id="name" name="name" required/>
                </div>
                <div className={Style.formgroup}>
                    <label htmlFor="email">Your Email:</label>
                    <input type="email" id="email" name="email" className={Style.input} required/>
                </div>
                <div className={Style.formgroup}>
                    <label htmlFor="subject">Subject:</label>
                    <input type="text" id="subject" name="subject" className={Style.input} required/>
                </div>
                <div className={Style.formgroup}>
                    <label htmlFor="message">Message:</label>
                    <textarea id="message" name="message" rows="6" className={Style.input} required></textarea>
                </div>
                <div className={Style.buttonContainer}>
                  <button type="submit" className={Style.button}>Submit Message</button>
                </div>
            </form>
        </section>
    </main>

    </div>
  )
}
