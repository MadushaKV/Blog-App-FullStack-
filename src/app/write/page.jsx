"use client";

import React, { useState } from "react";
import styles from "./write.module.css";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.bubble.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

// Utility function to convert a string to a URL-friendly slug
const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove all non-word characters (except spaces and hyphens)
    .replace(/[\s_-]+/g, "-") // Replace spaces, underscores, and multiple hyphens with a single hyphen
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens

export default function Write() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    slug: "", 
    desc: "",
    catSlug: "general",
    image: null,
  });

  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  if (status === "loading") return <div>Loading...</div>;
  if (status === "unauthenticated") router.push("/");

  // --- MODIFIED HANDLER ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const newState = { ...prev, [name]: value };

      // If the input changing is 'title', also update the 'slug'
      if (name === "title") {
        newState.slug = slugify(value);
      }
      return newState;
    });
  };
  // -------------------------

  const handleImageChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = "";

      // 1️⃣ UPLOAD IMAGE TO CLOUDINARY
      if (formData.image) {
        const uploadData = new FormData();
        uploadData.append("image", formData.image);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });

        const data = await res.json();
        if (!data.success) throw new Error("Image upload failed");

        imageUrl = data.imageUrl;
      }
      
      // 2️⃣ CREATE POST IN DATABASE
      const postRes = await fetch("/api/posts", {
        method: "POST",
        body: JSON.stringify({
          title: formData.title,
          slug: formData.slug, 
          desc: value,
          catSlug: formData.catSlug,
          img: imageUrl,
          userEmail: session?.user?.email,
        }),
      });

      const postData = await postRes.json();
      if (!postData.success) throw new Error(postData.error);

      router.push(`/posts/${postData.post.slug}`);
    } catch (err) {
      console.log(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        className={styles.input}
        onChange={handleInputChange} 
        value={formData.title} 
        required
      />

      <select
        className={styles.select}
        name="catSlug"
        value={formData.catSlug}
        onChange={handleInputChange}
      >
        <option value="general" disabled hidden>Select Category</option>
        <option value="fashion">Fashion</option>
        <option value="coding">Coding</option>
        <option value="travel">Travel</option>
        <option value="food">Food</option>
        <option value="style">Style</option>
        <option value="culture">Culture</option>
      </select>

      <div className={styles.editor}>
        <input
          type="file"
          id="imageInput"
          accept="image/*"
          name="image"
          onChange={handleImageChange}
          style={{ display: "none" }}
          required
        />

        <label htmlFor="imageInput" className={styles.addButton}>
          +
        </label>

        <ReactQuill
          className={styles.textArea}
          theme="bubble"
          value={value}
          onChange={(content) => setValue(content)}
          placeholder="Tell your story..."
        />
      </div>

      {/* 🚀 MOVED BUTTON HERE 🚀 */}
      <button className={styles.publish} disabled={loading}>
        {loading ? "Publishing..." : "Publish"}
      </button>
      {/* ---------------------- */}
    </form>
  );
}