# Wrong Way Highway: launch and maintenance

The site is plain HTML, CSS, and JavaScript. Upload the repository's site files and assets; no build step is required. The CNAME, canonical URLs, and sitemap use wrongwayhighway.com.

## Pages
- index.html: main landing page
- ios-beta.html: download links for visitors with older beta bookmarks
- press.html: press information and ZIP download
- support.html: player support, troubleshooting, and contact resources
- showcase.html: secondary preview, intentionally excluded from search indexing
- privacy-policy.html: game privacy policy

## Store links
Both platforms are released. Keep the SVGs and listing URLs in site-config.js and the static pages in sync. The old beta URL now provides both downloads. Refresh the press ZIP when editing its fact sheet.

## Analytics integration
Analytics is deliberately disabled at the owner’s request. No third-party tracking, cookies, or analytics network collection is installed. Store, TestFlight, trailer, and press actions dispatch `game:engagement` with only `{ name, page }`. Set `GAME_SITE.analytics` in site-config.js to a function for your chosen analytics provider after configuring the provider and appropriate privacy disclosures. Events are not stored or sent anywhere by default. A store click is not a completed pre-registration.

## Media
The 15-second hero loop is a separate compressed H.264 file with no audio and fast-start metadata. The original video is preserved. Gallery thumbnails use responsive JPEG sizes; home lightbox links always use compressed images. The original assets are only in the downloadable press kit and the existing showcase lightbox.

## Content still needing confirmed information
Do not invent price, offline support, control schemes, reviews, or testimonials. Add these to the FAQ or supporting sections once confirmed. User-supplied 50M+ download history is explicitly attributed to Extreme Balancer 3.
