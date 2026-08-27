# Desi Serials - WordPress Theme for Indian TV Shows, Dramas & Episodes Streaming

A modern, high-performance, responsive, SEO-ready WordPress theme built for Indian TV Serials, Hindi Dramas, and Multi-Server Video Episode Streaming.

Built with **PHP, HTML5, CSS3, Vanilla JavaScript, and WordPress Theme API standards** with **zero external frontend framework dependencies** (no React, no Next.js).

---

## 📦 Theme File Structure

```text
desi-serials-theme/
│
├── style.css                  # Theme declaration, variables & base reset
├── functions.php              # Theme setup, post metaboxes, SEO & Schema, AJAX search
├── index.php                  # Default archive & blog loop template
├── header.php                 # Header navigation, live channel bar, search overlay
├── footer.php                 # Footer, disclaimer, quick links & watchlist drawer
├── front-page.php             # Full homepage with Hero, TV categories, popular shows & recent episodes
├── single.php                 # Single episode video streaming player & written updates
├── page.php                   # Static page template
├── category.php               # Category archive hub (Star Plus, Colors TV, Zee TV, Sony, etc.)
├── archive.php                # Generic archives template
├── search.php                 # Live AJAX search results page
├── 404.php                    # 404 Not Found error template
├── sidebar.php                # Trending serials & primetime schedule widgets
├── comments.php               # Discussion & episode fan reactions template
│
├── inc/
│   ├── customizer.php         # Hero background image uploader & Trending Drama auto-query options
│   └── elementor-widget.php   # Elementor native Hero Widget & [desi_hero_banner] shortcode
│
├── assets/
│   ├── css/
│   │   └── custom.css         # Dark streaming UI, red buttons, responsive grid styles
│   └── js/
│       └── main.js            # Video server switching, filter tabs, live search & watchlist (Pure Vanilla JS)
│
└── template-parts/
    ├── hero.php               # Featured episode spotlight banner with dynamic trending drama auto-query
    ├── cards.php              # Episode cards with solid red "Watch Episode" buttons
    └── content.php            # Standard post content template
```

---

## 🚀 How to Add New Video Episodes (Simplified WordPress Workflow)

With the updated streamlined setup, **no custom post types or separate sections are needed**. You publish everything directly from the standard WordPress **Posts** section!

1. **Create Show / Channel Categories**:
   - Go to **Posts** -> **Categories**.
   - Create categories for your channels or shows (e.g., *Star Plus*, *Colors TV*, *Zee TV*, *Anupamaa*, *Bigg Boss 20*).

2. **Add an Episode Post**:
   - Go to **Posts** -> **Add New Post**.
   - Enter your Episode Title (e.g. *Anupamaa 10th August 2026 Full Episode 1245*).
   - In the **Categories** box on the right, check the relevant Show or Channel (e.g. *Star Plus* / *Anupamaa*).
   - Set a **Featured Image** (this will be the thumbnail on the homepage and video card).
   - In the **📺 Episode Video Servers & Streaming Details** meta box below the editor:
     - **Server 1 URL (Primary HD)**: e.g. DailyMotion, YouTube, or direct MP4/embed link.
     - **Server 2, 3, 4 URLs**: Optional mirror backups.
     - **Air Date**: e.g. *10th August 2026*.
     - **Episode Number**: e.g. *1245*.
     - **Hindi / Native Title**: e.g. *अनुपमा*.
     - **Video Duration**: e.g. *45:30*.
     - **Detailed Written Update**: Optional episode story update.
   - Click **Publish**! The episode will immediately appear on the homepage, category pages, and hero spotlight!

---

## 🚀 How to Customize the Hero Section & Background Image

### 1. In WordPress Customizer:
1. Go to **Appearance** -> **Customize** -> **🔥 Hero Section & Trending Drama**.
2. **Hero Background Image**: Upload any custom backdrop banner.
3. **Featured Drama Category**: Select your trending show category (e.g. *Bigg Boss 20*, *Anupamaa*).
   - **Auto-Update**: Whenever you publish a new post/episode in this category, the Hero Banner **automatically updates** with the newest episode, air date, and video!
4. **Flame Badge Text**: Customize the pill text (e.g., `TOP RATED INDIAN TV SHOW`, `TRENDING DRAMA`).
5. **Subtitle / Quality**: Change to `1080p Full HD`, `Live Uncensored`, etc.

---

## 🚀 How to Install in WordPress

1. **Download the ZIP**: Download `desi-serials-theme.zip`.
2. **Upload Theme in WordPress**:
   - Go to your WordPress Admin Dashboard -> **Appearance** -> **Themes**.
   - Click **Add New Theme** -> **Upload Theme**.
   - Choose `desi-serials-theme.zip` and click **Install Now**.
   - Click **Activate**.
3. **Configure Menus**:
   - Go to **Appearance** -> **Menus** and assign your category links to **Primary Header Menu**.
4. **Publish Episodes**:
   - Add new episodes directly in **Posts** -> **Add New Post**!
