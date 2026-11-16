 //Show songs on enter button
    const input = document.getElementById("genre");
    input.addEventListener("keydown", function(event){
        if(event.key === "Enter"){
            CreatePlaylist();
        }
    });
    let myPlaylist = [];
    let currentGenre = "";
    let suggestionButton = {};

    // Loads the saved playlist
    const saved = localStorage.getItem("myPlaylist")
    if(saved){
        myPlaylist = JSON.parse(saved);
        ShowPlaylist();
    }

    //Save the playlist in local storage
    function SavePlaylist(){
        localStorage.setItem("myPlaylist", JSON.stringify(myPlaylist));
    }

    
    //ShowPlaylist() functionc
    function ShowPlaylist(){
        const grab_playlist = document.getElementById("my-playlist")
        grab_playlist.innerHTML = ""
        myPlaylist.forEach(function(song, index){
            const item = document.createElement("li");
            item.textContent = song;
            grab_playlist.appendChild(item)
            const remove_song_button = document.createElement("button");
            remove_song_button.textContent = "Remove"
            remove_song_button.onclick = function() {RemoveFromPlaylist(index)};
            remove_song_button.style.margin = "5px";
            item.appendChild(remove_song_button);
        });
        const count = document.getElementById("playlist-count");
        count.textContent = "Count: " + myPlaylist.length;
    }

    //Changes the add button if remove or clear button was used restoring the add button
    function ResetAddButton(song){
        const lookup = suggestionButton[song];
        if(lookup){
            lookup.textContent = "Add";
            lookup.disabled = false;
        }
    }

    //Remove song from the my playlist
    function RemoveFromPlaylist(index){
        const song_name = myPlaylist[index];
        myPlaylist.splice(index, 1);
        ShowPlaylist();
        SavePlaylist();
        ResetAddButton(song_name);
    }

    // ClearAll() function to clear current My Playlist section
    function ClearAll(){
        myPlaylist.forEach(function(song){
            ResetAddButton(song);
        });
        myPlaylist = [];
        ShowPlaylist();
        SavePlaylist();
    }

    //Add song function
    function AddToPlaylist(song){
        myPlaylist.push(song)
        ShowPlaylist();
        SavePlaylist();
    }
    
    function CreatePlaylist() {
        const input = document.getElementById("genre");
        const search = input.value.toLowerCase().trim();
        const list = document.getElementById("song-suggestions");
        const heading = document.getElementById("results-heading");
        const search_above = document.getElementById("search-above");
        search_above.style.display = "none";
        list.innerHTML = ""
        suggestionButton = {};
        heading.textContent = "Searching...";
        fetch("https://itunes.apple.com/search?term="+search+"&media=music&entity=song&limit=200").then(function(response){return response.json().then(function(data){
            //filtered for artist or genre searches only
            const filtered = data.results.filter(function(result) {
                if(result.artistName.toLowerCase().includes(search) || result.primaryGenreName.toLowerCase().includes(search)){
                    return true;
                }
            });
            filtered.sort(function() { return Math.random() - 0.5});
            const songs = filtered.slice(0, 10);
            if(filtered.length > 0){
                heading.textContent = "Results for " + search;
                currentGenre = search
                songs.forEach(function(result){
                    const song = result.trackName + " - " + result.artistName;
                    const item = document.createElement("li");
                    item.textContent = song;
                    
                    // add image for songs
                    const img = document.createElement("img");
                    img.src = result.artworkUrl100;
                    item.prepend(img);

                    

                    // An add button for each suggested song as well as an add function
                    // grays out and changes to check mark when added
                    const button_add_song = document.createElement("button")
                    button_add_song.textContent = "Add"
                    button_add_song.onclick = function() {AddToPlaylist(song); 
                    button_add_song.textContent = "✔️";
                    button_add_song.disabled = true;}
                    item.appendChild(button_add_song)
                    if(myPlaylist.includes(song)){
                        button_add_song.textContent = "✔️";
                        button_add_song.disabled = true;
                    }
                    button_add_song.style.margin = "5px";

                    //store dictionary of song and button situation as an object, not a copy of it
                    suggestionButton[song] = button_add_song;

                    //add preview for song suggestions
                    const audio = document.createElement("audio");
                    audio.src = result.previewUrl;
                    audio.controls = true;
                    item.appendChild(audio);

                    // display the songs 
                    list.appendChild(item);
                });
        } else{
            heading.textContent = "No songs found";
            const item = document.createElement("li");
            item.textContent = "Sorry, no results for '" + search + "'";
            list.appendChild(item);
        }

        });}).catch(function(error){ heading.textContent = "Couldn't load songs"});
            
    }