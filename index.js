document.addEventListener("DOMContentLoaded", () => {
  const movieGridMovies = document.getElementById("movieGridMovies");
  const movieGridTv = document.getElementById("movieGridTv");
  const loadMoreMovies = document.getElementById("loadMoreMovies");
  const loadMoreTv = document.getElementById("loadMoreTv");

  const modal = document.getElementById("movieModal");
  const closeBtn = document.getElementById("closeModal");
  const modalTitle = modal.querySelector(".modal-info h3");
  const modalDesc = modal.querySelector(".modal-info p");
  const modalVideo = modal.querySelector("video");

  // === ABOUT & COMMENT MODALS ===
  const aboutModal = document.getElementById("aboutModal");
  const commentModal = document.getElementById("commentModal");
  const closeAbout = document.getElementById("closeAbout");
  const closeComment = document.getElementById("closeComment");

  function openAboutModal(item) {
    aboutModal.classList.add("active");
    document.getElementById("aboutTitle").textContent = item.title;
    document.getElementById("aboutGenre").textContent = item.genre;
    document.getElementById("aboutDesc").textContent = item.desc;
  }

  function openCommentModal(item) {
    commentModal.classList.add("active");
    document.getElementById("commentTitle").textContent = `${item.title} — Comments`;
  }

  closeAbout.addEventListener("click", () => aboutModal.classList.remove("active"));
  closeComment.addEventListener("click", () => commentModal.classList.remove("active"));

  [aboutModal, commentModal].forEach(modalEl => {
    modalEl.addEventListener("click", e => {
      if (e.target === modalEl) modalEl.classList.remove("active");
    });
  });

   // === MOVIES ===
  const movies = [
    {
      title: "Night of the Living Dead",
      year: "1968",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Night Of The Living Dead (1990).png",
      desc: "Night of the Living Dead is a 1968 independent horror film about seven strangers who take refuge in a rural Pennsylvania farmhouse and must survive the night against a horde of reanimated corpses.",
      trailer: "avatar2.mp4"
    },
    {
      title: "The Little Shop of Horrors",
      year: "1960",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img:"images/The Little Shop of Horrors.jpg",
      desc: "Roger Corman cult comedy-horror.",
      trailer: "avatar2.mp4"
    },
    {
      title: "Plan 9 from Outer Space",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Plan 9 From Outer Space.jpg",
      desc: "Ed Wood cult sci-fi.",
      trailer: "oppenheimer.mp4"
    },
    {
      title: "D.O.A.",
      year: "1950",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/D.O.A._(1950_poster).jpg",
      desc: "A lone bounty hunter navigates the galaxy.",
      trailer: "mandalorian.mp4"
    },
    {
      title: "Hollow Triumph (The Scar)",
      year: "1948",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Hollow Triumph (The Scar).jpg",
      desc: "Noir with Paul Henreid.",
      trailer: "house-of-dragon.mp4"
    },
    {
      title: "The Amazing Mr. X",
      year: "1948",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Amazing Mr. X.jpg",
      desc: "Atmospheric thriller.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Meet John Doe",
      year: "1941",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Meet John Doe.jpg",
      desc: "Frank Capra drama.",
      trailer: "insideout2.mp4"
    },
    {
      title: "The Most Dangerous Game",
      year: "1932",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Most Dangerous Game.jpg",
      desc: "Pre-Code adventure.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Penny Serenade",
      year: "1941",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Penny Serenade.jpg",
      desc: "Cary Grant/IRENE DUNNE melodrama.",
      trailer: "insideout2.mp4"
    },
    {
      title: "His Girl Friday",
      year: "1940",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/His Girl Friday.jpg",
      desc: "Rapid-fire newsroom comedy.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Charade",
      year: "1941",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Charade.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },

       {
      title: "Topper Returns",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Topper Returns.jpg",
      desc: "Ghostly comedy-mystery.",
      trailer: "insideout2.mp4"
    },


       {
      title: "The Snows of Kilimanjaro (PD print)",
      year: "1952",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Snows of Kilimanjaro (PD print).jpg",
      desc: "Gregory Peck adventure (verify edition).",
      trailer: "insideout2.mp4"
    },



       {
      title: "Nosferatu",
      year: "1922",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Nosferatu.jpg",
      desc: "Iconic silent horror.",
      trailer: "insideout2.mp4"
    },




       {
      title: "The Hunchback of Notre Dame",
      year: "1923",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Hunchback of Notre Dame.jpg",
      desc: "Lon Chaney silent.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Dr. Jekyll and Mr. Hyde",
      year: "1920",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Dr. Jekyll and Mr. Hyde.jpg",
      desc: "Silent horror.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The General",
      year: "1926",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The General.png",
      desc: "Buster Keaton masterpiece.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Gold Rush (original)",
      year: "1925",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Gold Rush (original).jpg",
      desc: "Chaplin original cut (PD).",
      trailer: "insideout2.mp4"
    },



       {
      title: "Impact",
      year: "1949",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Impact.jpg",
      desc: "Noir thriller.",
      trailer: "insideout2.mp4"
    },




       {
      title: "The Big Lift",
      year: "1950",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Big Lift.jpg",
      desc: "Postwar drama.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Last Time I Saw Paris",
      year: "1954",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Last Time I Saw Paris film.jpg",
      desc: "Elizabeth Taylor drama (verify edition).",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Bat",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img:"images/The Bat film.jpg",
      desc: "Agnes Moorehead/Vincent Price mystery.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Gorilla",
      year: "1939",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Gorilla.jpg",
      desc: "Horror-comedy.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Ape Man",
      year: "1943",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Ape Man.jpg",
      desc: "Bela Lugosi horror.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Corpse Vanishes",
      year: "1942",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Corpse Vanishes.jpg",
      desc: "Lugosi horror.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Bluebeard",
      year: "1944",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Bluebeard.jpg",
      desc: "John Carradine thriller.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Attack of the Giant Leeches",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/Attack of the Giant Leeches.jpg",
      desc: "Drive‑in horror.",
      trailer: "insideout2.mp4"
    },


       {
      title: "The Killer Shrews",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img:"images/The Killer Shrews.jpg",
      desc: "Creature feature.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Amazing Transparent Man",
      year: "1960",
      genre: "Adventure | Thriller | Drama",
      runtime: "1h 36m",
      img: "images/The Amazing Transparent Man.jpg",
      desc: "Sci‑fi crime.",
      trailer: "insideout2.mp4"
    },



       {
      title: "A Bucket of Blood",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "images/A Bucket of Blood.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Night Tide",
      year: "1961",
      genre: "Adventure | Thriller | Drama",
      img: "images/Night Tide.jpg",
      desc: "Beatnik horror satire.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Voyage to the Planet of Prehistoric Women",
      year: "1968",
      genre: "Adventure | Thriller | Drama",
      img: "images/Voyage to the Planet of Prehistoric Women film.jpg",
      desc: "Dennis Hopper early role.",
      trailer: "insideout2.mp4"
    },

       {
      title: "The Fast and the Furious",
      year: "1954",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Fast and the Furious film.jpg",
      desc: "Roger Corman action (verify edition).",
      trailer: "insideout2.mp4"
    },


    
       {
      title: "The Last Woman on Earth",
      year: "1960",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Last Woman on Earth.jpg",
      desc: "Corman post‑apoc.",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "Hercules",
      year: "1958",
      genre: "Adventure | Thriller | Drama",
      img: "images/Hercules.JPG",
      desc: "Sword‑and‑sandals (English dub avail.).",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "Hercules Unchained",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "images/Hercules Unchained.png",
      desc: "Sequel (English dub avail.)",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "The Man Who Knew Too Much (1934)",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Man Who Knew Too Much (1934).jpg",
      desc: "Hitchcock early thriller",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "The 39 Steps",
      year: "1935",
      genre: "Adventure | Thriller | Drama",
      img: "images/The 39 Steps.jpg",
      desc: "Hitchcock classic",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "The Lady Vanishes",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Lady Vanishes.jpg",
      desc: "Hitchcock suspense",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "The Scarface Connection",
      year: "1970",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Fast and the Furious film.jpg",
      desc: "Crime documentary (English).",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "The Most Dangerous Game",
      year: "1932",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Most Dangerous Game (alt PD page).jpgg",
      desc: "Second transfer.",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "The Strange Love of Martha Ivers",
      year: "1946",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Strange Love of Martha Ivers.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },


    
       {
      title: "A Farewell to Arms",
      year: "1932",
      genre: "Adventure | Thriller | Drama",
      img: "images/A Farewell to Arms.jpg",
      desc: "Hemingway adaptation.",
      trailer: "insideout2.mp4"
    },



    
       {
      title: "Abraham Lincoln",
      year: "1930",
      genre: "Adventure | Thriller | Drama",
      img: "images/Abraham Lincoln.jpg",
      desc: "D.W. Griffith historical.",
      trailer: "insideout2.mp4"
    },




    
       {
      title: "The Last of the Mohicans",
      year: "1920",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Last of the Mohicans.jpg",
      desc: "Silent adventure.",
      trailer: "insideout2.mp4"
    },


    
       {
      title: "The Private Life of Don Juan",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Private Life of Don Juan film.jpg",
      desc: "Douglas Fairbanks vehicle.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Scarlet Pimpernel ",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Scarlet Pimpernel (PD print).jpg",
      desc: "Period adventure",
      trailer: "insideout2.mp4"
    },




     {
      title: "The Private Life of Don Juan",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Fast and the Furious film.jpg",
      desc: "Douglas Fairbanks vehicle.",
      trailer: "insideout2.mp4"
    },



     {
      title: "Bulldog Drummond Comes Back",
      year: "1937",
      genre: "Adventure | Thriller | Drama",
      img: "images/Bulldog Drummond Comes Back (PD).jpg",
      desc: "Period adventure.",
      trailer: "insideout2.mp4"
    },




     {
      title: "Bulldog Drummond Escapes",
      year: "1937",
      genre: "Adventure | Thriller | Drama",
      img: "images/Bulldog Drummond Escapes (PD).jpg",
      desc: "Detective adventure.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Big Fight",
      year: "1972",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Big Fight (PD boxing doc).jpg",
      desc: "Sports documentary.",
      trailer: "insideout2.mp4"
    },




     {
      title: "The Man with the Golden Arm",
      year: "1955",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Man with the Golden Arm (PD print).jpg",
      desc: "Sinatra drama (verify edition).",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Outlaw",
      year: "1943",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Outlaw (edited PD prints).jpg",
      desc: "Western (verify print).",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Private Life of Don Juan",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Fast and the Furious film.jpg",
      desc: "Douglas Fairbanks vehicle.",
      trailer: "insideout2.mp4"
    },




     {
      title: "The Big Show ",
      year: "1936",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Big Show (PD).jpg",
      desc: "Western/musical.",
      trailer: "insideout2.mp4"
    },



     {
      title: "Angel and the Badman",
      year: "1947",
      genre: "Adventure | Thriller | Drama",
      img: "images/Angel and the Badman.jpg",
      desc: "John Wayne western.",
      trailer: "insideout2.mp4"
    },



     {
      title: "Blue Steel",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/Blue Steel.jpg",
      desc: "John Wayne B‑western.",
      trailer: "insideout2.mp4"
    },



     {
      title: "Neath Arizona Skies",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/‘Neath Arizona Skies.jpg",
      desc: "John Wayne B‑western.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Man from Utah",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Man from Utah.jpg",
      desc: "John Wayne B‑western",
      trailer: "insideout2.mp4"
    },






     {
      title: "The Star Packer",
      year: "1934",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Fast and the Furious film.jpg",
      desc: "John Wayne B‑western",
      trailer: "insideout2.mp4"
    },


     {
      title: "Let There Be Light",
      year: "1946",
      genre: "Adventure | Thriller | Drama",
      img: "images/Let There Be Light.jpg",
      desc: "John Huston doc (US gov PD)",
      trailer: "insideout2.mp4"
    },




     {
      title: "Jack and the Beanstalk",
      year: "1952",
      genre: "Adventure | Thriller | Drama",
      img: "images/Jack and the Beanstalk.jpg",
      desc: "Abbott & Costello color feature; PD prints",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Giant of Metropolis (Eng. dub)",
      year: "1961",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Giant of Metropolis film.jpg",
      desc: "Sword‑and‑sandals; English version",
      trailer: "insideout2.mp4"
    },



     {
      title: "Hollow Triumph",
      year: "1948",
      genre: "Adventure | Thriller | Drama",
      img: "images/Hollow Triumph film.jpg",
      desc: "Backup PD source page",
      trailer: "insideout2.mp4"
    },



     {
      title: "Impact",
      year: "1940",
      genre: "Adventure | Thriller | Drama",
      img: "images/Impact film.jpg",
      desc: "Backup PD source page.",
      trailer: "insideout2.mp4"
    },



     {
      title: "Fear in the Night",
      year: "1947",
      genre: "Adventure | Thriller | Drama",
      img: "images/Fear in the Night.jpg",
      desc: "DeForest Kelley noir.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Last Man on Earth",
      year: "1964",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Last Man on Earth (alt).jpg",
      desc: "Alt PD listing.",
      trailer: "insideout2.mp4"
    },


     {
      title: "Indestructible Man",
      year: "1956",
      genre: "Adventure | Thriller | Drama",
      img: "images/Indestructible Man.jpg",
      desc: "Lon Chaney Jr. sci‑fi/noir",
      trailer: "insideout2.mp4"
    },


     {
      title: "The Amazing Mr. X",
      year: "1948",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Amazing Mr. X.jpg",
      desc: "Alt PD listing.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Great St. Louis Bank Robbery",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Great St. Louis Bank Robbery.jpg",
      desc: "Steve McQueen crime film.",
      trailer: "insideout2.mp4"
    },


     {
      title: "The Outlaw ",
      year: "1943",
      genre: "Adventure | Thriller | Drama",
      img: "imagesThe Outlaw (edited PD prints).jpg",
      desc: "Alt PD listing (edited).",
      trailer: "insideout2.mp4"
    },



     {
      title: "One-Eyed Jacks ",
      year: "1961",
      genre: "Adventure | Thriller | Drama",
      img: "images/One-Eyed Jacks (PD print).jpg",
      desc: "Brando western; PD print.",
      trailer: "insideout2.mp4"
    },


     {
      title: "Our Town",
      year: "1940",
      genre: "Adventure | Thriller | Drama",
      img: "images/Our Town.jpg",
      desc: "Wilder adaptation; PD print.",
      trailer: "insideout2.mp4"
    },


     {
      title: "The Most Dangerous Game",
      year: "1932",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Most Dangerous Game (alt PD page).jpg",
      desc: "Alt PD listing",
      trailer: "insideout2.mp4"
    },


     {
      title: "Drums Along the Mohawk",
      year: "1939",
      genre: "Adventure | Thriller | Drama",
      img: "images/Drums Along the Mohawk film.jpg",
      desc: "Wilder adaptation; PD print.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Fast and the Furious",
      year: "1954",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Fast and the Furious (alt).jpg",
      desc: "Wilder adaptation; PD print.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Amazing Transparent Man ",
      year: "1960",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Amazing Transparent Man (alt).jpg",
      desc: "Wilder adaptation; PD print.",
      trailer: "insideout2.mp4"
    },


     {
      title: "The Gorilla",
      year: "1939",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Gorilla.jpg",
      desc: "Wilder adaptation; PD print.",
      trailer: "insideout2.mp4"
    },



     {
      title: "Bluebeard ",
      year: "1944",
      genre: "Adventure | Thriller | Drama",
      img: "images/Bluebeard (alt).jpg",
      desc: "Wilder adaptation; PD print.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Ape (Boris Karloff)",
      year: "1940",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Ape (Boris Karloff).jpg",
      desc: "Horror feature.",
      trailer: "insideout2.mp4"
    },



     {
      title: "The Black Raven",
      year: "1943",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Black Raven.jpg",
      desc: "Mystery thriller.",
      trailer: "insideout2.mp4"
    },


     {
      title: "The Strange Woman",
      year: "1946",
      genre: "Adventure | Thriller | Drama",
      img: "images/The Strange Woman (PD print).jpg",
      desc: "Hedy Lamarr drama.",
      trailer: "insideout2.mp4"
    },



  ];

  // === TV SHOWS ===
  const tvshows = [
      {
      title: "Burns and Allen",
      year: "1950",
      genre: "Comedy | Sitcoms",
      img: "image-tv-shows/Burns and Allen.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



     {
      title: "Life with Elizabeth ",
      year: "1953",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/Life with Elizabeth.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



     {
      title: "Make Room for Daddy ",
      year: "1953",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/Make Room for Daddy.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "Ozzie and Harriet ",
      year: "1952",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/Ozzie and Harriet.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "Private Secretary (Susie)",
      year: "1953",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/Private Secretary (Susie).jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




      {
      title: "The Abbott and Costello Show",
      year: "1952",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/The Abbott and Costello Show.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




      {
      title: "The Beverly Hillbillies ",
      year: "1962",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/The Beverly Hillbillies.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "The Gale Storm Show (Oh! Susanna) ",
      year: "1956",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/The Gale Storm Show (Oh! Susanna).JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




      {
      title: "Life with Elizabeth ",
      year: "1953",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/Life with Elizabeth.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "The Lucy Show ",
      year: "1962",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/The Lucy Show.png",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "The Red Skelton Show ",
      year: "1951",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/The Red Skelton Show.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




      {
      title: "Topper ",
      year: "1953",
      genre: "Comedy | Sitcoms",
        img: "image-tv-shows/Topper.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


      {
      title: "Decoy ",
      year: "1957",
      genre: "Crime | Detective",
        img: "image-tv-shows/Decoy.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "Dragnet (1950s)",
      year: "1951",
      genre: "Crime | Detective",
        img: "image-tv-shows/Dragnet (1950s).jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


      {
      title: "Lock Up ",
      year: "1959",
      genre: "Crime | Detective",
        img: "image-tv-shows/Lock Up.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


      {
      title: "Man with a Camera ",
      year: "1958",
      genre: "Crime | Detective",
        img: "image-tv-shows/Man with a Camera.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "Mr. District Attorney",
      year: "1954",
      genre: "Crime | Detective",
        img: "image-tv-shows/Mr. District Attorney.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "Mr. and Mrs. North",
      year: "1952",
      genre: "Crime | Detective",
        img: "image-tv-shows/Mr. and Mrs. North.jpeg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "New Adventures of Charlie Chan",
      year: "1957",
      genre: "Crime | Detective",
        img: "image-tv-shows/New Adventures of Charlie Chan.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



      {
      title: "Public Defender ",
      year: "1954",
      genre: "Crime | Detective",
        img: "image-tv-shows/Public Defender.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




      {
      title: "Racket Squad",
      year: "1951",
      genre: "Crime | Detective",
        img: "image-tv-shows/Racket Squad.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




      {
      title: "Sherlock Holmes (1954) ",
      year: "1954",
      genre: "Crime | Detective",
        img: "image-tv-shows/Sherlock Holmes (1954).jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },






       {
      title: "Betty Boop",
      year: "1930",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Betty Boop.png",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




       {
      title: "Casper the Friendly Ghost ",
      year: "1945",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Casper the Friendly Ghost.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



       {
      title: "Clutch Cargo",
      year: "1959",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Clutch Cargo.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


       {
      title: "Colonel Bleep",
      year: "1957",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Colonel Bleep.png",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



       {
      title: "Felix the Cat",
      year: "1919",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Felix the Cat.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




       {
      title: "Merrie Melodies / Looney Tunes ",
      year: "1931",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Merrie Melodies -Looney Tunes.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




       {
      title: "Mighty Mouse",
      year: "1942",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Mighty Mouse cartoon.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



       {
      title: "Popeye the Sailor",
      year: "1933",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Popeye the Sailor.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




       {
      title: "Superman (Fleischer/Famous Studios)",
      year: "1941",
      genre: "Cartoons | Animation",
        img: "image-tv-shows/Superman (Fleischer-Famous Studios).png",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




       {
      title: "Captain Gallant of the Foreign Legion",
      year: "1955",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Captain Gallant of the Foreign Legion.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


    
       {
      title: "Dangerous Assignment",
      year: "1952",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Dangerous Assignment.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




    
       {
      title: "Four Star Playhouse",
      year: "1952",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Four Star Playhouse.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




    
       {
      title: "Hudson's Bay",
      year: "1959",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Hudson's Bay 1959.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




    
       {
      title: "Passport to Danger",
      year: "1954",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Passport to Danger.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



    
       {
      title: "Ramar of the Jungle",
      year: "1952",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Ramar of the Jungle.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




    
       {
      title: "Soldiers of Fortune",
      year: "1955",
      genre: "Drama | Anthology",
        img: "image-tv-shows/Soldiers of Fortune.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



    
       {
      title: "The Adventures of Robin Hood",
      year: "1955",
      genre: "Drama | Anthology",
        img: "image-tv-shows/The Adventures of Robin Hood.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




    
       {
      title: "The Buccaneers",
      year: "1955",
      genre: "Drama | Anthology",
        img: "image-tv-shows/The Buccaneers.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




    
       {
      title: "Annie Oakley",
      year: "1954",
      genre: "Westerns",
        img: "image-tv-shows/Annie Oakley.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


         {
      title: "Bonanza",
      year: "1959",
      genre: "Westerns",
        img: "image-tv-shows/Bonanza.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



         {
      title: "Judge Roy Bean",
      year: "1956",
      genre: "Westerns",
        img: "image-tv-shows/Judge Roy Bean.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




         {
      title: "The Adventures of Jim Bowie",
      year: "1956",
      genre: "Westerns",
        img: "image-tv-shows/The Adventures of Jim Bowie.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




         {
      title: "The Adventures of Kit Carson",
      year: "1951",
      genre: "Westerns",
        img: "image-tv-shows/The Adventures of Kit Carson.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



         {
      title: "The Adventures of Long John Silver",
      year: "1955",
      genre: "Westerns",
        img: "image-tv-shows/The Adventures of Long John Silver.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




         {
      title: "The Cisco Kid",
      year: "1950",
      genre: "Westerns",
        img: "image-tv-shows/The Cisco Kid.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



         {
      title: "The Range Rider",
      year: "1951",
      genre: "Westerns",
        img: "image-tv-shows/The Range Rider.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




         {
      title: "The Roy Rogers Show",
      year: "1952",
      genre: "Westerns",
        img: "image-tv-shows/The Roy Rogers Show.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




         {
      title: "Adventures of Sir Lancelot",
      year: "1956",
      genre: "Sci‑Fi | Horror | Fantasy",
        img: "image-tv-shows/Adventures of Sir Lancelot.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


             {
      title: "Captain Video and His Video Rangers",
      year: "1951",
      genre: "Sci‑Fi | Horror | Fantasy",
        img: "image-tv-shows/Captain Video and His Video Rangers.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },





             {
      title: "Captain Z-RO",
      year: "1955",
      genre: "Sci‑Fi | Horror | Fantasy",
        img: "image-tv-shows/Captain Z-RO.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },





             {
      title: "One Step Beyond",
      year: "1959",
      genre: "Sci‑Fi | Horror | Fantasy",
        img: "image-tv-shows/One Step Beyond.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




             {
      title: "Rocky Jones, Space Ranger",
      year: "1954",
      genre: "Sci‑Fi | Horror | Fantasy",
      img: "image-tv-shows/Rocky Jones, Space Ranger.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },





             {
      title: "The Veil",
      year: "1958",
      genre: "Sci‑Fi | Horror | Fantasy",
        img: "image-tv-shows/The Veil.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },




             {
      title: "Ding Dong School",
      year: "1953",
      genre: "Family | Variety | Educational",
        img: "image-tv-shows/Ding Dong School.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


            {
      title: "Howdy Doody",
      year: "1947",
      genre: "Family | Variety | Educational",
        img: "image-tv-shows/Howdy Doody.JPG",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



            {
      title: "Mr. Wizard (Watch Mr. Wizard)",
      year: "1954",
      genre: "Family | Variety | Educational",
        img: "image-tv-shows/Mr. Wizard (Watch Mr. Wizard).jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



            {
      title: "This Is Your Life",
      year: "1952",
      genre: "Family | Variety | Educational",
        img: "image-tv-shows/This Is Your Life.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },



            {
      title: "You Bet Your Life",
      year: "1950",
      genre: "Family | Variety | Educational",
        img: "image-tv-shows/You Bet Your Life.jpg",
      desc: "Series-level PD collection link.",
      trailer: "avatar2.mp4"
    },


      
    
  ];

  // === RENDER FUNCTION ===
  function renderItems(container, data, limit) {
    container.innerHTML = "";
    const visible = data.slice(0, limit);

    visible.forEach(item => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("movie-wrapper");

      const card = document.createElement("div");
      card.classList.add("movie-card");
      card.innerHTML = `
        <img src="${item.img}" alt="${item.title}">
        <div class="movie-info">
          <h4>${item.title}</h4>
          <h6>${item.genre || ""}</h6>
          <span>${item.year}</span> • 
          <h6 class="runtime">${item.runtime || ""}</h6> 
        </div>
      `;

      const controls = document.createElement("div");
      controls.classList.add("movie-controls");
      controls.innerHTML = `
        <button class="watch-btn">Watch</button>
        <div class="movie-buttons">
          <button class="about-btn">About</button>
          <button class="comment-btn">Comments</button>
        </div>
      `;

      const watchBtn = controls.querySelector(".watch-btn");
      const aboutBtn = controls.querySelector(".about-btn");
      const commentBtn = controls.querySelector(".comment-btn");

      watchBtn.addEventListener("click", () => openModal(item));
      aboutBtn.addEventListener("click", () => openAboutModal(item));
      commentBtn.addEventListener("click", () => openCommentModal(item));

      wrapper.appendChild(card);
      wrapper.appendChild(controls);
      container.appendChild(wrapper);
    });
  }

  // === MOVIE MODAL ===
  function openModal(item) {
    modal.classList.add("active");
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalVideo.querySelector("source").src = item.trailer;
    modalVideo.load();
  }

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    modalVideo.pause();
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.remove("active");
      modalVideo.pause();
    }
  });

  // === INITIAL DISPLAY ===
  let moviesToShow = 10;
  let tvToShow = 10;

  renderItems(movieGridMovies, movies, moviesToShow);
  renderItems(movieGridTv, tvshows, tvToShow);

  // === LOAD MORE BUTTONS ===
  loadMoreMovies.addEventListener("click", () => {
    moviesToShow += 3;
    renderItems(movieGridMovies, movies, moviesToShow);
    if (moviesToShow >= movies.length) loadMoreMovies.style.display = "none";
  });

  loadMoreTv.addEventListener("click", () => {
    tvToShow += 2;
    renderItems(movieGridTv, tvshows, tvToShow);
    if (tvToShow >= tvshows.length) loadMoreTv.style.display = "none";
  });
});
