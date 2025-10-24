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

  // === MOVIES ===
  const movies = [
    {
      title: "Night of the Living Dead",
      year: "1968",
      genre: "Adventure | Thriller | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BMTNjZWQwNDEtNjg3Ny00Y2MwLWI2ZmEtMzkyMTFlZGJkNTkyXkEyXkFqcGc@._V1_.jpg",
      desc: "Night of the Living Dead is a 1968 independent horror film about seven strangers who take refuge in a rural Pennsylvania farmhouse and must survive the night against a horde of reanimated corpses.",
      trailer: "avatar2.mp4"
    },
    {
      title: "The Little Shop of Horrors",
      year: "1960",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR-PakcYOzW5SISTrt4A1r3Ejq9DFqVBrOZ98zM31EhjcamGJH7WjcK3qpL-nIAWQSL7FlTDA",
      desc: "Roger Corman cult comedy-horror.",
      trailer: "avatar2.mp4"
    },
    {
      title: "Plan 9 from Outer Space",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Plan_9_Alternative_poster.jpg",
      desc: "Ed Wood cult sci-fi.",
      trailer: "oppenheimer.mp4"
    },
    {
      title: "D.O.A.",
      year: "1950",
      genre: "Adventure | Thriller | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BNWEwZmU0MzYtN2RhNC00MDczLThlNTAtOTg5NzNkZGM1M2E2XkEyXkFqcGc@._V1_.jpg",
      desc: "A lone bounty hunter navigates the galaxy.",
      trailer: "mandalorian.mp4"
    },
    {
      title: "Hollow Triumph (The Scar)",
      year: "1948",
      genre: "Adventure | Thriller | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BYWVjMzZiMWMtOWExMS00NWRmLWE1Y2QtZDBkZTExNzJmZDJhXkEyXkFqcGc@._V1_.jpg",
      desc: "Noir with Paul Henreid.",
      trailer: "house-of-dragon.mp4"
    },
    {
      title: "The Amazing Mr. X",
      year: "1948",
      genre: "Adventure | Thriller | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BMWFlMTMyYzAtNDZiYi00MmUxLTgxNzktYTJkMTA0ODMyNzAxXkEyXkFqcGc@._V1_.jpg",
      desc: "Atmospheric thriller.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Meet John Doe",
      year: "1941",
      genre: "Adventure | Thriller | Drama",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/38/Poster_-_Meet_John_Doe_01.jpg",
      desc: "Frank Capra drama.",
      trailer: "insideout2.mp4"
    },
    {
      title: "The Most Dangerous Game",
      year: "1932",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRmLfKYGynNPnAhewj2jXcaSk0MQLGCxd_7Lgs4R6lxNyUp1xyQtIXcDr0G3LBqqxVOF_Fu",
      desc: "Pre-Code adventure.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Penny Serenade",
      year: "1941",
      genre: "Adventure | Thriller | Drama",
      img: "https://cdn.britannica.com/39/178539-050-89C433B6/Irene-Dunne-movie-poster-Cary-Grant-Penny.jpg",
      desc: "Cary Grant/IRENE DUNNE melodrama.",
      trailer: "insideout2.mp4"
    },
    {
      title: "His Girl Friday",
      year: "1940",
      genre: "Adventure | Thriller | Drama",
      img: "https://cdn.chili.com/images/public/cms/00/b5/4f/68/00b54f68-9ad8-4dc2-9d17-f998a6889671.jpg?width=330",
      desc: "Rapid-fire newsroom comedy.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Charade",
      year: "1941",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },

       {
      title: "Topper Returns",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQmHyOT-w7J8CktFQS0Uff4byv0JhxN9UZ-mzR29f-W0aSO4OpAAq5fAOCASQeh055mTKp7",
      desc: "Ghostly comedy-mystery.",
      trailer: "insideout2.mp4"
    },


       {
      title: "The Snows of Kilimanjaro (PD print)",
      year: "1952",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.justwatch.com/poster/284647812/s718/the-snows-of-kilimanjaro.jpg",
      desc: "Gregory Peck adventure (verify edition).",
      trailer: "insideout2.mp4"
    },



       {
      title: "Nosferatu",
      year: "1922",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.justwatch.com/poster/310180895/s718/nosferatu.jpg",
      desc: "Iconic silent horror.",
      trailer: "insideout2.mp4"
    },




       {
      title: "The Hunchback of Notre Dame",
      year: "1923",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTSm8MAAwp-mTcL0SJh4KzkAMPswQChSUnf6l9g_TvyRUQdxHCUu0RoCm4qp4rsZk9XDTmDOA",
      desc: "Lon Chaney silent.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Dr. Jekyll and Mr. Hyde",
      year: "1920",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTMnaKEk_xmfUFHo7mQQ38BbuLXDvsxWZdlqn9SdPJNuPblEPsK94SsDiyw8VuThOwJuzxSPA",
      desc: "Silent horror.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The General",
      year: "1926",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTdgu8D0x4iIqEKhpK-PNUWOFM7HdebTu8mwFsxFItmisq2iDAIq9bIwtutAEhaRdY4IuaCFQ",
      desc: "Buster Keaton masterpiece.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Gold Rush (original)",
      year: "1925",
      genre: "Adventure | Thriller | Drama",
      img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Gold_rush_poster.jpg",
      desc: "Chaplin original cut (PD).",
      trailer: "insideout2.mp4"
    },



       {
      title: "Impact",
      year: "1949",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm-EWviQPXUCPQBmkKtu9wsC8Q5_GK6bvcK3_wIJAAoFDqrimOpkk-9cuYJDPaTd_D8D6t9Q",
      desc: "Noir thriller.",
      trailer: "insideout2.mp4"
    },




       {
      title: "The Big Lift",
      year: "1950",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSbknvohMPlUFhdFW1uzTp6pFgXotyVOzIMf6kzNjNWRrnOV3m0WJ31KXheNAGIdq4V-GSJdw",
      desc: "Postwar drama.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Last Time I Saw Paris (PD print)",
      year: "1954",
      genre: "Adventure | Thriller | Drama",
      img: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/The_Last_Time_I_Saw_Paris_poster.jpg/250px-The_Last_Time_I_Saw_Paris_poster.jpg",
      desc: "Elizabeth Taylor drama (verify edition).",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Bat",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BNjgwMDc3ZTUtMjNiZi00Y2RhLTgzNDItZjZmYjdkZjE2MmVmXkEyXkFqcGc@._V1_.jpg",
      desc: "Agnes Moorehead/Vincent Price mystery.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Gorilla",
      year: "1939",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTbqEtzJAuy3XY3raYqXlvd3Q8EaL8VQKyFT1Cr_P4op0m_JYyPQdqIc4WxEwGCcGY9NHB9cQ",
      desc: "Horror-comedy.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Ape Man",
      year: "1943",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTbxuYQqcNbI4xyREt3WMc1bET7E0_b2aXGu-4cs6XMwZ6Rb76_Fu6XcHxgEtxzggrVBqdDgQ",
      desc: "Bela Lugosi horror.",
      trailer: "insideout2.mp4"
    },



       {
      title: "The Corpse Vanishes",
      year: "1942",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Lugosi horror.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Bluebeard",
      year: "1944",
      genre: "Adventure | Thriller | Drama",
      img: "https://play-lh.googleusercontent.com/proxy/4IHh-FCllyx82lBGpKOhpGuFToHcwx2TozZlld0m8glPsxp0vxmy3lwKKBjIGg4JA65WKSzeYdzSDDm41OD_DwT_LpD5dY_broc0l6mrej4Wsmela7kUyR07CpADt4jRi3-XBlOV7FDWEsBxkFLeVfz_cqshsf4oIy3JNw=w240-h480-rw",
      desc: "John Carradine thriller.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Attack of the Giant Leeches",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "https://upload.wikimedia.org/wikipedia/en/9/99/Giantleeches.jpg",
      desc: "Drive‑in horror.",
      trailer: "insideout2.mp4"
    },


       {
      title: "The Killer Shrews",
      year: "1959",
      genre: "Adventure | Thriller | Drama",
      img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT6Jn1m8uROitnPx63L4zIwW_ttRamJGJhlUnDS8iCFu4SghiBDSL8p5zCHMW0q_WBULimM",
      desc: "Creature feature.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Charade",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Charade",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Charade",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },



       {
      title: "Charade",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },

       {
      title: "Charade",
      year: "1963",
      genre: "Adventure | Thriller | Drama",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    },
  ];

  // === TV SHOWS ===
  const tvshows = [
      {
      title: "Night of the Living Dead",
      year: "1968",
      genre: "Adventure | Thriller | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BMTNjZWQwNDEtNjg3Ny00Y2MwLWI2ZmEtMzkyMTFlZGJkNTkyXkEyXkFqcGc@._V1_.jpg",
      desc: "Night of the Living Dead is a 1968 independent horror film about seven strangers who take refuge in a rural Pennsylvania farmhouse and must survive the night against a horde of reanimated corpses.",
      trailer: "avatar2.mp4"
    },
    {
      title: "The Little Shop of Horrors",
      year: "1960",
      genre: "Comedy | Horror",
      img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR-PakcYOzW5SISTrt4A1r3Ejq9DFqVBrOZ98zM31EhjcamGJH7WjcK3qpL-nIAWQSL7FlTDA",
      desc: "Roger Corman cult comedy-horror.",
      trailer: "avatar2.mp4"
    },
    {
      title: "Plan 9 from Outer Space",
      year: "1959",
      genre: "Sci-Fi | Horror",
      img: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Plan_9_Alternative_poster.jpg",
      desc: "Ed Wood cult sci-fi.",
      trailer: "oppenheimer.mp4"
    },
    {
      title: "D.O.A.",
      year: "1950",
      genre: "Crime | Thriller",
      img: "https://m.media-amazon.com/images/M/MV5BNWEwZmU0MzYtN2RhNC00MDczLThlNTAtOTg5NzNkZGM1M2E2XkEyXkFqcGc@._V1_.jpg",
      desc: "A lone bounty hunter navigates the galaxy.",
      trailer: "mandalorian.mp4"
    },
    {
      title: "Hollow Triumph (The Scar)",
      year: "1948",
      genre: "Noir | Drama",
      img: "https://m.media-amazon.com/images/M/MV5BYWVjMzZiMWMtOWExMS00NWRmLWE1Y2QtZDBkZTExNzJmZDJhXkEyXkFqcGc@._V1_.jpg",
      desc: "Noir with Paul Henreid.",
      trailer: "house-of-dragon.mp4"
    },
    {
      title: "The Amazing Mr. X",
      year: "1948",
      genre: "Mystery | Thriller",
      img: "https://m.media-amazon.com/images/M/MV5BMWFlMTMyYzAtNDZiYi00MmUxLTgxNzktYTJkMTA0ODMyNzAxXkEyXkFqcGc@._V1_.jpg",
      desc: "Atmospheric thriller.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Meet John Doe",
      year: "1941",
      genre: "Drama",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/38/Poster_-_Meet_John_Doe_01.jpg",
      desc: "Frank Capra drama.",
      trailer: "insideout2.mp4"
    },
    {
      title: "The Most Dangerous Game",
      year: "1932",
      genre: "Adventure | Thriller",
      img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRmLfKYGynNPnAhewj2jXcaSk0MQLGCxd_7Lgs4R6lxNyUp1xyQtIXcDr0G3LBqqxVOF_Fu",
      desc: "Pre-Code adventure.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Penny Serenade",
      year: "1941",
      genre: "Romance | Drama",
      img: "https://cdn.britannica.com/39/178539-050-89C433B6/Irene-Dunne-movie-poster-Cary-Grant-Penny.jpg",
      desc: "Cary Grant/IRENE DUNNE melodrama.",
      trailer: "insideout2.mp4"
    },
    {
      title: "His Girl Friday",
      year: "1940",
      genre: "Comedy | Romance",
      img: "https://cdn.chili.com/images/public/cms/00/b5/4f/68/00b54f68-9ad8-4dc2-9d17-f998a6889671.jpg?width=330",
      desc: "Rapid-fire newsroom comedy.",
      trailer: "insideout2.mp4"
    },
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }

    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }



    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }

    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }


    ,
    {
      title: "Charade",
      year: "1963",
      genre: "Mystery | Romance | Comedy",
      img: "https://images.moviesanywhere.com/690ad58b27aa2deb84e6de128f702690/a524d93f-ca1b-45ef-9be4-647a5f7b22f9.jpg",
      desc: "Audrey Hepburn/Cary Grant caper.",
      trailer: "insideout2.mp4"
    }
  ];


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
          <span>${item.year}</span>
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
      aboutBtn.addEventListener("click", () => alert(item.desc));
      commentBtn.addEventListener("click", () => alert("Comments feature coming soon!"));

      wrapper.appendChild(card);
      wrapper.appendChild(controls);
      container.appendChild(wrapper);
    });

    
    const widget = container.closest(".widget-container");
    widget.style.maxHeight = widget.scrollHeight + "px";

  }

  // === MODAL ===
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


  let moviesToShow = 10;
  let tvToShow = 10;

  renderItems(movieGridMovies, movies, moviesToShow);
  renderItems(movieGridTv, tvshows, tvToShow);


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
