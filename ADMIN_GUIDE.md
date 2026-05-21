# 🚀 SUP Admin Engine: Master Content Administration Guide

Welcome to the **SUP Admin Engine**! This master guide provides step-by-step instructions, best practices, and advanced tips for managing every module of your high-performance Next.js and MongoDB website.

---

## 🔐 1. Accessing & Log In Flow

### Step-by-Step Log In:
1. Navigate to: `https://yourdomain.com/admin` (or `http://localhost:3000/admin` in staging/local development).
2. You will be greeted by the **Secure Authentication Portal** card.
3. Enter your login email and password (defined in your server configuration environment variables under `ADMIN_EMAIL` and `ADMIN_PASSWORD`).
4. Click **Initiate Login**. On success, the secure session token is saved in your browser cookie, and you are redirected to the **Navigation Center** (Dashboard).
5. To log out, click **Sign Out** at the bottom of the left sidebar.

> [!WARNING]
> The admin portal is protected by JWT security middleware. If cookies are cleared or the session expires, you will automatically be redirected back to the login page.

---

## 🖼️ 2. Media Library & File Upload Walkthrough

Whenever you click an **Upload** button in the dashboard, the **Media Asset Manager** popup will appear. It is split into two tabs:

```
[ Upload New ]  <-- Drag & drop or select new assets from your device
[ Gallery ]     <-- Browse and reuse assets that have already been uploaded
```

### Option A: Uploading a New Asset
1. **Drag & Drop** your file (image or video) directly into the dashed box, or click to open your device's file selector.
2. The file will upload directly to **Cloudinary** (ensuring rapid global CDN delivery).
3. **If Uploading a Video**:
   * Set a **Manual Thumbnail (Poster)**. Since browsers block autoplaying videos without a defined poster image, upload a companion image (e.g. JPG) to the "Manual Thumbnail" field. This image displays while the video is loading.
4. Once progress reaches `100%`, the asset URL is automatically populated, and the popup closes.

### Option B: Selecting from the Gallery
1. Click the **Gallery** tab.
2. The popup will load recently uploaded images and videos from your database library.
3. Hover over any video to preview it loop silently.
4. Click on any card to select it and instantly bind it to your field.

---

## 🧭 3. Detailed Customization Manual (Module-by-Module)

---

### 🏠 A. Homepage Editor (`/admin/homepage`)
Controls all primary sections of the homepage landing page.

#### 1. Hero Experience
* **Activation Badge (Text)**: The small badge text at the top of the page (e.g., `"Experts in"`).
* **Main Headline (Line 1)**: First line of the big header.
* **Strikethrough Accent**: The cross-out word for stylistic contrast (e.g., `"brands"`).
* **Main Headline Line 2 (Parts 1, 2, 3)**: Splitting line 2 into pieces allows the code to apply individual animations to each word (e.g., `"Through"`, `"real"`, `"experiences"`).
* **Supporting Subtitle**: Explanatory text beneath the main headline.
* **Primary Action CTA**: Text for the primary button (e.g. `"Schedule a call"`) and the link path.

#### 2. Left & Right Media Carousels
* You have 6 different media carousel positions (Slots 1 to 6).
* Each slot can hold multiple images or videos. If you add more than one, they will rotate like an automatic slider.
* **Layout Switcher**: Choose **9:16 Vertical** (perfect for vertical mobile Reels/shorts) or **4:4 Rectangle** (best for square images/graphics).

#### 3. Overlapping Bubble Avatars
* You can add floating face bubbles in the Hero section.
* **URL**: Image of the person.
* **Text Label**: e.g., `"1K+"`, `"Best"`.
* **Background Color**: Use the color picker to change the background container color behind the avatar.

#### 4. Stats & Metrics
* **Stat Value**: Bold value text (e.g., `"1B+"`, `"3K+"`).
* **Descriptor**: Short label (e.g., `"Organic Views Generated"`).
* **Deep Insight**: Smaller descriptive paragraph text appearing under the stat card.

---

### 📈 B. Case Studies (`/admin/case-studies`)
Manage your portfolio and success stories.

* **Creating a Case Study**:
  1. Click **Add New Case Study** or edit an existing one.
  2. **Slug**: This will be the URL (e.g., entering `sunday-4-paws` creates `yourdomain.com/case-studies/sunday-4-paws`). Keep slugs lowercase with hyphens.
  3. **Showcase On Homepage**: Toggle this switch to feature this case study on the homepage slider.
  4. **Key Metrics**: You have two stat slots (Card 1 and Card 2). Enter a number/percentage (e.g. `90%`) and a description (e.g. `Increase in organic reach`).

---

### 💬 C. Testimonials & Orbit Coordinates (`/admin/testimonials`)
Your website features a stunning, interactive orbiting customer testimonials circle.

```
       [ Outer Orbit Ring ]
    * (Client Logo floats here)
        [ Inner Orbit Ring ]
      * (Client Logo floats here)
           [ Brand Logo ] (Center)
```

#### How to configure Orbit settings for a testimonial:
1. **Full Name & Role**: Client name and title (e.g. `Sarah M. (CMO)`).
2. **Visual Theme**: Select a backdrop gradient color (`purple` or `green`).
3. **Orbit Ring Selection**:
   * **None**: Testimonial displays only in standard lists.
   * **Inner Orbit**: Testimonial logo floats on the closer circle around the center.
   * **Outer Orbit**: Testimonial logo floats on the outer circle.
4. **Orbit Icon**: Upload a transparent logo (PNG) of the client's company (e.g., boAt, Swiggy, Myntra).
5. **Orbit Angle (Degrees)**:
   * Input a number from `0` to `360` to place where the logo sits on the ring.
   * *Examples*: `0` (top), `90` (right), `180` (bottom), `270` (left). By adjusting angles, you prevent logos from overlapping.
6. **Orbit Size**: Adjust width (W) and height (H) in pixels (e.g. `56px` x `56px`).

---

### 📝 D. Blog Creator (`/admin/blogs`)
Publish articles to boost organic search presence.

#### How to Create & Layout a Blog Post:
1. **Title**: The headline of the article.
2. **System Path (Slug)**: Automatically generated from the title (e.g. `future-of-ugc-marketing`).
3. **Excerpt**: A brief 2-sentence summary shown on the blog listings page cards.
4. **Publication Status**: Set to `Production (Visible)` to publish immediately, or `Ghost (Staging)` to keep it as a draft.
5. **Cover Image**: The main banner image of the article.
6. **Page Layout Header**: Choose titles (Line 1, Cross Word, Line 2) to build a custom title banner when the user opens the article.
7. **Body Structure**:
   * **Intro**: Heading + intro paragraph.
   * **Inline Media 1**: Upload an image to display in the middle of the blog post.
   * **Section 1**: Subheading + paragraph body.
   * **Pull-Quote**: Blockquote text + author attribution (adds a large stylistic quote block).
   * **Section 2**: Second subheading + paragraph body.
   * **Inline Media 2**: Second middle image.
   * **Conclusion**: Summary header + closing remarks.

---

### 🔗 E. Landing Pages (`/admin/landing-pages`)
Build fully custom, dynamic landing pages (e.g. `/lp/brandkit`) for specific ad campaigns.

1. **Custom Slugs**: Create pages at any path (e.g. entering `brandkit` makes the page available at `yourdomain.com/lp/brandkit`).
2. **Hero Media Slots**: Configurable vertically or in square boxes, supporting up to 4 individual media items.
3. **Why Us Bento Box**: Add a highlight icon and custom key performance stats.
4. **Custom Case Studies**: Select which case studies show up on this specific landing page, or write custom briefs.
5. **Video Reels Grid**: Add vertical videos that playback in a responsive grid.
6. **Contact Settings**: Customize the header text, form button labels, and embed a Calendly link directly.

---

## ⚡ 4. SEO & Cache Management

### 🔍 Search Engine Optimization (SEO)
At the bottom of every editor (Homepage, About Us, Blogs, Landing Pages), you will find the **SEO Metadata** section:
* **Meta Title**: The title that appears in Google search results and browser tabs. *Best practice: Keep it between 50-60 characters.*
* **Meta Description**: The snippet of text displayed under your title in search results. *Best practice: Keep it between 150-160 characters and include key search phrases.*

### 🚀 Cache Revalidation Details
This website uses **Incremental Static Regeneration (ISR)**. When a visitor opens the website, pages are served instantly from a global cache.
* When you click **Commit Changes** or **Save** in the Admin panel, the server saves the new data to the MongoDB database.
* The system automatically fires a cache-clearing hook (e.g., `/api/revalidate?tag=homepage`).
* The cache is updated instantly. The next time anyone visits your site, they will see the fresh content without any delay.

---
