# Merry Christmas Loveeeey — Music & Photobooth Upgrade

## What's upgraded
- Christmas music starts when Loveeeey clicks **Open your present** on the welcome page.
- Music can be paused/resumed with the Music control in the top bar.
- A live audio visualizer animates with the song when browser audio analysis is available, with an animated fallback.
- The photobooth is now a single large portrait photo slot, keeping the same framed photobooth look. Replace `photobooth.jpg` with your one complete photobooth picture.
- Photobooth frames and the letter's photo cards open in the existing full-screen photo viewer.
- Existing pages, Potato + Kuromi companions, gift reveal, wishes, keyboard navigation, and mobile swipe navigation are preserved.

## Required files
Keep these files in the same folder:
- `index.html`
- `style.css`
- `script.js`
- `Mistletoe.mp3` (the music file; exact spelling and capitalization)
- `kuromi-christmas.png`
- `potato-me.png`
- `photobooth.jpg` (your single photobooth picture)
- Your existing photo files: `IMG_1250.jpeg`, `IMG_1085.jpeg`, `IMG_1030.jpeg`, `IMG_1029.jpeg`, `IMG_1019.jpeg`, `IMG_0710.jpeg`

The uploaded ZIP contained the website source files but did not include the referenced images or MP3. Keep your original assets in the folder when replacing the website files.

## Publish
Upload all files together to the root of your GitHub Pages repository. If GitHub Pages is already enabled, the updated website will publish after the commit finishes.

## Audio note
Browsers block sound from starting without a user gesture. This version starts the song immediately when the visitor clicks **Open your present**, which is the first-page interaction. It cannot start sound before that click.
