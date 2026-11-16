# Spotify Playlist Curator

A browser-based app that searches the iTunes Search API for songs matching an artist or genre. It lets you build a playlist saved in your browser. Spotify API will be integrated later.

## Features

- Search by artist or genre
- View up to 10 random matching songs
- See album artwork and listen to a preview when available
- Add, remove, or clear songs in your playlist
- Keep your playlist after reloading the page

## How to use 
Type a genre or artist, then click **Create Playlist**, and the suggested songs will show up. Any genre can be searched now and will suggest 10 random songs that will curate your playlist. The suggested songs have an add button so that you can add it into a **My Playlist** section and can be removed if needed. Your My Playlist is saved in the browser, so reloading the page won't remove it. Suggested songs will also show the album art as well as a 30-second audio preview before you add it to your playlist.

## How to run 
Open `index.html` with VS Code's Live Server, or open the file in your browser. No installation is required.

## Limitations

- Search results depend on what the iTunes Search API returns.
- Not every song has a preview.
- Your playlist is saved in this browser and is not synced to a Spotify account.
- Song titles returns nothing
