import { useState, useMemo, useRef, useEffect } from 'react';
import {
  FaFilm, FaTv, FaHouse, FaStar, FaLock, FaCrown, FaCheck,
  FaGear, FaArrowRightFromBracket, FaMagnifyingGlass, FaBars,
  FaChevronLeft, FaChevronRight, FaRegFolder, FaPencil,
  FaYoutube, FaGlobe, FaCirclePlay, FaCircleInfo, FaMobileScreenButton, FaGooglePlay,
  FaArrowRight
} from "react-icons/fa6";
import {
  MdMovie, MdOutlineShortText, MdOutlineScience, MdAnimation, MdSportsSoccer,
  MdQuestionMark, MdPrivacyTip, MdDescription, MdCookie, MdPerson
} from "react-icons/md";
import './App.css';
import OzbekTV from "./assets/ChatGPT Image 28 апр. 2026 г., 12_18_37.png"

// ─── Movie Database (poster paths from TMDB public CDN) ───
const ALL_MOVIES = [
  { id: 1, title: "Dune: Part Two", release_date: "2024-03-01", vote_average: 8.2, genre_ids: [878, 12], poster: "https://image.tmdb.org/t/p/original/m6Fu76ShQLEjYrjCaA5jbaX7uzq.jpg", backdrop: "https://image.tmdb.org/t/p/original/uhUO7vQQKvCTfQWubOt5MAKokbL.jpg", overview: "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family." },
  { id: 2, title: "Oppenheimer", release_date: "2023-07-19", vote_average: 8.1, genre_ids: [18, 36], poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb." },
  { id: 3, title: "The Batman", release_date: "2022-03-01", vote_average: 7.7, genre_ids: [80, 53], poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg", overview: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption." },
  { id: 4, title: "Spider-Man: Across the Spider-Verse", release_date: "2023-05-31", vote_average: 8.4, genre_ids: [16, 28, 12], poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", backdrop: "https://image.tmdb.org/t/p/original/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", overview: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence." },
  { id: 5, title: "Barbie", release_date: "2023-07-19", vote_average: 7.0, genre_ids: [35, 12], poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", overview: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land." },
  { id: 6, title: "Killers of the Flower Moon", release_date: "2023-10-18", vote_average: 7.5, genre_ids: [80, 18, 36], poster: "https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg", overview: "When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one." },
  { id: 7, title: "Poor Things", release_date: "2023-12-07", vote_average: 7.9, genre_ids: [878, 35, 18], poster: "https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg", overview: "The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant Dr. Godwin Baxter." },
  { id: 8, title: "Wonka", release_date: "2023-12-06", vote_average: 7.1, genre_ids: [35, 10751, 14], poster: "https://image.tmdb.org/t/p/w500/qhb1qOilapbapxWQn9jtRCMwXJF.jpg", overview: "Willy Wonka – chock-full of ideas and determined to change the world one delectable bite at a time." },
  { id: 9, title: "Interstellar", release_date: "2014-11-05", vote_average: 8.4, genre_ids: [878, 18, 12], poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
  { id: 10, title: "The Dark Knight", release_date: "2008-07-16", vote_average: 8.5, genre_ids: [28, 80, 18], poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg", overview: "Batman raises the stakes in his war on crime, facing off against the Joker, a criminal mastermind who wants to plunge Gotham into anarchy." },
  { id: 11, title: "Inception", release_date: "2010-07-15", vote_average: 8.4, genre_ids: [28, 878, 12], poster: "https://image.tmdb.org/t/p/w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg", overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO." },
  { id: 12, title: "Parasite", release_date: "2019-05-30", vote_average: 8.5, genre_ids: [35, 53, 18], poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", overview: "All unemployed, Ki-taek and his family take a peculiar interest in the wealthy and glamorous Parks, as they ingratiate themselves into their lives." },
  { id: 13, title: "Everything Everywhere All at Once", release_date: "2022-03-24", vote_average: 7.8, genre_ids: [28, 12, 878], poster: "https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg", overview: "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes." },
  { id: 14, title: "Top Gun: Maverick", release_date: "2022-05-24", vote_average: 8.2, genre_ids: [28, 18], poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg", overview: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell is where he belongs, pushing the envelope as a courageous test pilot." },
  { id: 15, title: "John Wick: Chapter 4", release_date: "2023-03-22", vote_average: 7.7, genre_ids: [28, 53, 80], poster: "https://media-cache.cinematerial.com/p/500x/tzij2ug6/john-wick-chapter-4-movie-poster.jpg?v=1719548432", overview: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table." },
  { id: 16, title: "The Shawshank Redemption", release_date: "1994-09-23", vote_average: 8.7, genre_ids: [18, 80], poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", overview: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison." },
  { id: 17, title: "The Godfather", release_date: "1972-03-14", vote_average: 8.7, genre_ids: [18, 80], poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family." },
  { id: 18, title: "Pulp Fiction", release_date: "1994-09-10", vote_average: 8.5, genre_ids: [53, 80], poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", overview: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper." },
  { id: 19, title: "Fight Club", release_date: "1999-10-15", vote_average: 8.4, genre_ids: [18, 53], poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", overview: "A ticking-Loss insurance clerk forms an underground fight club that evolves into something much more." },
  { id: 20, title: "Forrest Gump", release_date: "1994-06-23", vote_average: 8.5, genre_ids: [35, 18, 10749], poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", overview: "A man with a low IQ has accomplished great things in his life and been present during significant historic events." },
  { id: 21, title: "The Matrix", release_date: "1999-03-30", vote_average: 8.2, genre_ids: [28, 878], poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", overview: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth." },
  { id: 22, title: "Gladiator", release_date: "2000-05-01", vote_average: 8.2, genre_ids: [28, 18, 12], poster: "https://www.originalfilmart.com/cdn/shop/products/gladiator_2000_teaser_original_film_art_5000x.jpg?v=1610420463", overview: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family." },
  { id: 23, title: "The Lord of the Rings: The Return of the King", release_date: "2003-12-01", vote_average: 8.5, genre_ids: [12, 14, 28], poster: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg", overview: "Aragorn leads the forces of good against Sauron's evil army in order to distract attention from Frodo and Sam as they approach Mount Doom." },
  { id: 24, title: "Avengers: Endgame", release_date: "2019-04-24", vote_average: 8.3, genre_ids: [12, 878, 28], poster: "https://imageio.forbes.com/blogs-images/markhughes/files/2019/04/AVENGERS-ENDGAME-poster-2-1200x1823.jpg?height=1080&width=711&fit=bounds", overview: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance." },
  { id: 25, title: "Joker", release_date: "2019-10-01", vote_average: 8.2, genre_ids: [80, 53, 18], poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", overview: "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City." },
  { id: 26, title: "Whiplash", release_date: "2014-10-10", vote_average: 8.4, genre_ids: [18, 10402], poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg", overview: "A promising young drummer enrolls at a cut-throat music conservatory where dreams of greatness are mentored by an instructor who will stop at nothing." },
  { id: 27, title: "Mad Max: Fury Road", release_date: "2015-05-13", vote_average: 7.6, genre_ids: [28, 12, 878], poster: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg", overview: "In a post-apocalyptic wasteland, Max teams up with a mysterious woman, Furiosa, to try and survive." },
  { id: 28, title: "The Grand Budapest Hotel", release_date: "2014-02-26", vote_average: 8.0, genre_ids: [35, 18], poster: "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg", overview: "The adventures of Gustave H, a legendary concierge at a famous European hotel, and Zero Moustafa, a lobby boy who becomes his most trusted friend." },
  { id: 29, title: "La La Land", release_date: "2016-11-29", vote_average: 7.9, genre_ids: [35, 18, 10749, 10402], poster: "https://image.tmdb.org/t/p/original/p9w2CJtA1EmOQDwluWEmMshFY8N.jpg", overview: "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs." },
  { id: 30, title: "Get Out", release_date: "2017-02-24", vote_average: 7.6, genre_ids: [27, 53, 9648], poster: "https://m.media-amazon.com/images/M/MV5BOGMzMjFiMDUtZWQ5Ny00MTUyLWEyYzItMzcwNzJjNzBmMjI4XkEyXkFqcGc@._V1_.jpg", overview: "Chris and his girlfriend Rose go upstate to visit her parents for the weekend. At first, Chris reads the family's overly accommodating behavior as nervous attempts to deal with their daughter's interracial relationship." },
  { id: 31, title: "Blade Runner 2049", release_date: "2017-10-04", vote_average: 7.5, genre_ids: [878, 18], poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg", overview: "Officer K, a new blade runner, unearths a long-buried secret that has the potential to plunge what's left of society into chaos." },
  { id: 32, title: "1917", release_date: "2019-12-25", vote_average: 7.9, genre_ids: [10752, 18], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5IBbL4nbQvJQmJcOeTK7sLKJ_M9jlMIRbbQ&s", overview: "Two young British soldiers during the First World War are given an impossible mission: deliver a message deep in enemy territory." },
  { id: 33, title: "Guardians of the Galaxy Vol. 3", release_date: "2023-05-03", vote_average: 8.0, genre_ids: [878, 12, 28], poster: "https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg", overview: "Peter Quill must rally his team around him to defend the universe along with protecting one of their own." },
  { id: 34, title: "The Holdovers", release_date: "2023-10-27", vote_average: 7.8, genre_ids: [35, 18], poster: "https://image.tmdb.org/t/p/w500/VHSzNBTwxV8vh7wylo7O9CLdac.jpg", overview: "A curmudgeonly instructor at a remote prep school is forced to remain on campus over the holidays with a student who has no place to go." },
  { id: 35, title: "Anatomy of a Fall", release_date: "2023-08-23", vote_average: 7.7, genre_ids: [18, 53], poster: "https://image.tmdb.org/t/p/original/1ho0d4LNZw3Y0voeKmSvPSgJOJ2.jpg", overview: "A woman is suspected of her husband's murder, and their blind son faces a moral dilemma as the sole witness." },
  { id: 36, title: "Godzilla Minus One", release_date: "2023-11-03", vote_average: 7.8, genre_ids: [878, 28, 18], poster: "https://image.tmdb.org/t/p/w500/hkxxMIGaiCTmrEArK7J56JTKUlB.jpg", overview: "Postwar Japan is at its lowest point when a new crisis emerges in the form of a giant monster." },
  { id: 37, title: "The Super Mario Bros. Movie", release_date: "2023-04-05", vote_average: 7.6, genre_ids: [16, 12, 10751, 35], poster: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg", overview: "While working underground to fix a water main, Brooklyn plumbers Mario and Luigi are transported through a mysterious pipe into a magical new world." },
  { id: 38, title: "Mission: Impossible - Dead Reckoning Part One", release_date: "2023-07-08", vote_average: 7.6, genre_ids: [28, 53], poster: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg", overview: "Ethan Hunt and his IMF team must track down a dangerous weapon before it falls into the wrong hands." },
  { id: 39, title: "Past Lives", release_date: "2023-06-02", vote_average: 7.8, genre_ids: [18, 10749], poster: "https://image.tmdb.org/t/p/original/4vYiIKmn2i7i29FFupYV0OMjGwg.jpg", overview: "Nora and Hae Sung, two deeply connected childhood friends, are wrest apart after Nora's family emigrates from South Korea." },
  { id: 40, title: "Furiosa: A Mad Max Saga", release_date: "2024-05-22", vote_average: 7.6, genre_ids: [28, 12, 878], poster: "https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg", overview: "As the world fell, young Furiosa is snatched from the Green Place of Many Mothers and falls into the hands of a great Biker Horde led by the Warlord Dementus." },
  { id: 41, title: "Inside Out 2", release_date: "2024-06-11", vote_average: 7.6, genre_ids: [16, 10751, 12, 35], poster: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg", overview: "Riley enters puberty, and a new set of emotions take over headquarters." },
  { id: 42, title: "Deadpool & Wolverine", release_date: "2024-07-24", vote_average: 7.7, genre_ids: [28, 35, 878], poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg", overview: "Deadpool is offered a place in the Marvel Cinematic Universe by the Time Variance Authority but instead recruits a variant of Wolverine." },
  { id: 43, title: "Alien: Romulus", release_date: "2024-08-13", vote_average: 7.2, genre_ids: [27, 878], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS256EpV6KqUKsD2Pu_CtqQYKyCPbZ0jOwt-g&s", overview: "While scavenging the deep ends of a derelict space station, a group of young space colonizers come face to face with the most terrifying life form in the universe." },
  { id: 44, title: "Gladiator II", release_date: "2024-11-22", vote_average: 6.8, genre_ids: [28, 12, 18], poster: "https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg", overview: "Years after witnessing the death of the revered hero Maximus, Lucius is forced to enter the Colosseum as a gladiator." },
  { id: 45, title: "Civil War", release_date: "2024-04-10", vote_average: 7.0, genre_ids: [10752, 28, 18], poster: "https://image.tmdb.org/t/p/w500/sh7Rg8Er3tFcN9BpKIPOMvALgZd.jpg", overview: "In the near future, a group of war journalists attempt to survive while reporting the truth as the United States stands on the brink of civil war." },
  { id: 46, title: "Wicked", release_date: "2024-11-22", vote_average: 7.5, genre_ids: [18, 14, 10402], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv0EMTjUsTGE72xZRHaBH3_Te0bb7Go98QiA&s", overview: "Elphaba, a misunderstood young woman because of her unusual green skin, and Glinda, a popular girl, become unlikely friends at Shiz University in the Land of Oz." },
  { id: 47, title: "The Wild Robot", release_date: "2024-09-27", vote_average: 8.3, genre_ids: [16, 878, 10751], poster: "https://image.tmdb.org/t/p/w500/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg", backdrop: "https://image.tmdb.org/t/p/original/9mJ9dxCGpudxyBtlC0M9Y4pTyXN.jpg", overview: "After a shipwreck, an intelligent robot called Roz is stranded on an uninhabited island. To survive, Roz bonds with the island's animals." },
  { id: 48, title: "A Quiet Place: Day One", release_date: "2024-06-26", vote_average: 6.8, genre_ids: [27, 878, 53], poster: "https://image.tmdb.org/t/p/w500/yrpPYKijwdMHyTGIOd1iK1h0Xno.jpg", overview: "As New York City is invaded by alien creatures who hunt by sound, a woman named Sam fights to survive." },
  { id: 49, title: "Challengers", release_date: "2024-04-18", vote_average: 7.4, genre_ids: [18, 10749], poster: "https://image.tmdb.org/t/p/original/H6vke7zGiuLsz4v4RPeReb9rsv.jpg", overview: "Tennis player turned coach Tashi has taken her husband from a talented player to a world-famous champion." },
  { id: 50, title: "The Substance", release_date: "2024-09-07", vote_average: 7.3, genre_ids: [27, 878, 18], poster: "https://image.tmdb.org/t/p/w500/lqoMzCcZYEFK729d6qzt349fB4o.jpg", overview: "A fading celebrity decides to use a black market drug that temporarily creates a younger, better version of herself." },
  { id: 51, title: "Anora", release_date: "2024-10-18", vote_average: 7.3, genre_ids: [18, 35, 10749], poster: "https://image.tmdb.org/t/p/w500/7MrgIUeq0DD2iF7GR6wqJfYZNeC.jpg", backdrop: "https://image.tmdb.org/t/p/original/6v6v6v6v6v6v6v6v6v6v6v6v6v6v6v6v.jpg", overview: "Anora, a young sex worker from Brooklyn, gets her chance at a Cinderella story when she meets the son of an oligarch." },
  { id: 52, title: "Nosferatu", release_date: "2024-12-25", vote_average: 7.2, genre_ids: [27, 14], poster: "https://image.tmdb.org/t/p/original/d0B8xDdqBZlzlPEzES8lu5LlNQn.jpg", overview: "A gothic tale of obsession between a haunted young woman and the terrifying vampire infatuated with her." },
  { id: 53, title: "The Brutalist", release_date: "2024-12-20", vote_average: 7.3, genre_ids: [18], poster: "https://www.burgkino.at/sites/default/files/styles/movie_poster_teaser/public/posters/2024/brutalist-poster-15466.jpg?itok=nemVWgHk", overview: "An architect flees Europe after WWII for America to rebuild his legacy in this epic tale about the cost of artistry." },
  { id: 54, title: "A Complete Unknown", release_date: "2024-12-25", vote_average: 7.5, genre_ids: [18, 10402], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGu2WeP4wL_TPKk4Mr48mdiUp65PD3aN9zRw&s", overview: "Set in the 1960s New York music scene, this film follows Bob Dylan's rise from unknown folk singer to cultural icon." },
  { id: 55, title: "The Maze Runner", release_date: "2014-09-10", vote_average: 7.2, genre_ids: [28, 53, 878, 9648], poster: "https://image.tmdb.org/t/p/w500/ode14q7WtDugFDp78fo9lCsmay9.jpg", overview: "Thomas is deposited in a community of boys after his memory is erased, soon learning they're all trapped in a maze that will require him to join forces with fellow runners to escape." },
  { id: 56, title: "Hereditary", release_date: "2018-06-07", vote_average: 7.3, genre_ids: [27, 18, 9648], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkoYajcG7noTYhsDHDeyBZLTkuDDBsBz1EQA&s", overview: "When the matriarch of the Graham family passes away, her daughter's family begins to unravel cryptic and increasingly terrifying secrets about their ancestry." },
  { id: 57, title: "Jojo Rabbit", release_date: "2019-10-18", vote_average: 8.0, genre_ids: [35, 18, 10752], poster: "https://media.themoviedb.org/t/p/w500/7GsM4mtM0worCtIVeiQt28HieeN.jpg", overview: "A young boy in Hitler's army finds out his mother is hiding a Jewish girl in their home." },
  { id: 58, title: "Knives Out", release_date: "2019-11-27", vote_average: 7.8, genre_ids: [35, 80, 9648], poster: "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg", overview: "When renowned crime novelist Harlan Thrombey is found dead at his estate, Detective Blanc is enlisted to investigate." },
  { id: 59, title: "The Conjuring", release_date: "2013-07-19", vote_average: 7.5, genre_ids: [27, 53], poster: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg", overview: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse." },
  { id: 60, title: "Coco", release_date: "2017-10-27", vote_average: 8.2, genre_ids: [16, 10751, 35, 14], poster: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg", overview: "Miguel dreams of becoming a musician like his idol and enters the Land of the Dead to find him." },
  { id: 61, title: "Arrival", release_date: "2016-11-10", vote_average: 7.6, genre_ids: [18, 878], poster: "https://m.media-amazon.com/images/M/MV5BMTExMzU0ODcxNDheQTJeQWpwZ15BbWU4MDE1OTI4MzAy._V1_.jpg", overview: "A linguist is recruited by the military to assist in translating alien communications." },
  { id: 62, title: "The Revenant", release_date: "2015-12-25", vote_average: 7.5, genre_ids: [12, 18, 10752], poster: "https://image.tmdb.org/t/p/original/mlexvVL41DlVlLoKzw5757kAA9F.jpg", overview: "Frontiersman Hugh Glass is left for dead after a brutal bear attack, and must navigate the wilderness to find redemption." },
  { id: 63, title: "Moonlight", release_date: "2016-10-21", vote_average: 7.4, genre_ids: [18], poster: "https://image.tmdb.org/t/p/w500/4911T5FbJ9eD2Faz5Z8cT3SUhU3.jpg", overview: "A chronicle of the childhood, adolescence and burgeoning adulthood of a young, African-American, gay man growing up in a rough neighborhood of Miami." },
  { id: 64, title: "Logan", release_date: "2017-02-28", vote_average: 7.8, genre_ids: [28, 18, 878], poster: "https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg", overview: "In the near future, a weary Logan cares for an ailing Professor X in a hideout on the Mexican border." },
  { id: 65, title: "Dunkirk", release_date: "2017-07-19", vote_average: 7.5, genre_ids: [10752, 18, 28], poster: "https://image.tmdb.org/t/p/w500/ebSnODDg9lbsMIaWg2uAbjn7TO5.jpg", overview: "The story of the Allied soldiers evacuated from the beaches and harbor of Dunkirk, France, during World War II." },
  { id: 66, title: "A Minecraft Movie", release_date: "2025-04-02", vote_average: 6.2, genre_ids: [10751, 35, 12, 14], poster: "https://m.media-amazon.com/images/M/MV5BYzFjMzNjOTktNDBlNy00YWZhLWExYTctZDcxNDA4OWVhOTJjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", overview: "Four misfits are pulled into the bizarre and beautiful world of Minecraft, where they must master this world to protect it from the evil threat." },
  { id: 67, title: "Mickey 17", release_date: "2025-03-07", vote_average: 7.0, genre_ids: [878, 35, 18], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW4LMg_bxDeex0ZdO7ZG8peLhOC4YTI8HJiA&s", overview: "Mickey 17 is an expendable worker sent to colonize an ice planet. After one too many deaths, a duplicate is made and things get complicated." },
  { id: 68, title: "Captain America: Brave New World", release_date: "2025-02-12", vote_average: 6.1, genre_ids: [28, 878, 53], poster: "https://m.media-amazon.com/images/M/MV5BNDRjY2E0ZmEtN2QwNi00NTEwLWI3MWItODNkMGYwYWFjNGE0XkEyXkFqcGc@._V1_.jpg", overview: "Sam Wilson, the new Captain America, finds himself in the middle of an international incident and must discover the motive behind a nefarious global plot." },
  { id: 69, title: "Snow White", release_date: "2025-03-19", vote_average: 4.5, genre_ids: [14, 10751, 10402], poster: "https://m.media-amazon.com/images/M/MV5BY2UwOGUxMzEtMzEyZi00NjEwLTkxOTMtYTljOWEzYjYyMWNjXkEyXkFqcGc@._V1_.jpg", overview: "Live-action reimagining of the 1937 Disney classic, featuring Snow White's journey beyond the original story." },
  { id: 70, title: "Paddington in Peru", release_date: "2025-01-30", vote_average: 7.3, genre_ids: [10751, 35, 12], poster: "https://image.tmdb.org/t/p/original/aKFDfk3pLUDAsy7PZjP3z9dFLbV.jpg", overview: "Paddington returns to Peru to visit Aunt Lucy, but a mystery leads the Bear family on an unexpected adventure." },
  { id: 71, title: "Sinners", release_date: "2025-04-17", vote_average: 7.8, genre_ids: [27, 18, 53], poster: "https://www.sinnersmovie.com/assets/images/fullbanner.jpg", backdrop: "https://image.tmdb.org/t/p/original/wHhXxZcmF29hZUoRsUOqmGdNNma.jpg", overview: "Twin brothers return to their southern hometown to start a new life, only to discover that an even greater evil is waiting to welcome them back." },
  { id: 72, title: "Thunderbolts*", release_date: "2025-04-30", vote_average: 7.3, genre_ids: [28, 878], poster: "https://image.tmdb.org/t/p/w500/hqcexYHbiTBfDIdDWxrxPtVndBX.jpg", overview: "A group of antiheroes is recruited and assembled to go on a dangerous mission." },
  { id: 73, title: "Black Bag", release_date: "2025-03-14", vote_average: 6.9, genre_ids: [53, 18], poster: "https://www.movieposters.com/cdn/shop/files/black-bag_ntykezqf_1024x1024.jpg?v=1762979029", overview: "When a spy is suspected of being compromised, their partner must choose between love and duty." },
  { id: 74, title: "The Accountant 2", release_date: "2025-04-23", vote_average: 7.0, genre_ids: [28, 53, 80], poster: "https://c7.alamy.com/comp/3A14CM4/the-accountant-2-2025-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3A14CM4.jpg", overview: "Christian Wolff returns with new threats and alliances in this action-packed thriller sequel." },
  { id: 75, title: "Companion", release_date: "2025-01-31", vote_average: 7.2, genre_ids: [53, 878, 27], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXGWRbJ3r-vPYxWaoOqGIY6ZoCXQcbGmGtuw&s", overview: "After a weekend trip goes wrong, a young woman must confront uncomfortable truths about her relationship." },
  { id: 76, title: "Dog Man", release_date: "2025-01-23", vote_average: 7.5, genre_ids: [16, 35, 10751], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGa9g33o1jFyu4xTGTrzQ-g1w39j_ft4Yl4Q&s", backdrop: "https://image.tmdb.org/t/p/original/pJJIOHeJgYMu4sezHzom4Tjq9dw.jpg", overview: "A loyal police dog and his best friend, a cop, get into an accident that changes their lives forever when they're combined into one being." },
  { id: 77, title: "The Shining", release_date: "1980-05-23", vote_average: 8.2, genre_ids: [27, 53], poster: "https://image.tmdb.org/t/p/w500/nRj5511mZdTl4saWEPoj9QroTIu.jpg", overview: "A family heads to an isolated hotel for the winter where an evil and spiritual presence influences the father into violence." },
  { id: 78, title: "Schindler's List", release_date: "1993-11-30", vote_average: 8.6, genre_ids: [18, 36, 10752], poster: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg", overview: "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Holocaust." },
  { id: 79, title: "Spirited Away", release_date: "2001-07-20", vote_average: 8.5, genre_ids: [16, 10751, 14], poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg", overview: "During her family's move to the suburbs, a young girl wanders into a world ruled by gods, witches, and spirits." },
  { id: 80, title: "Your Name.", release_date: "2016-08-26", vote_average: 8.5, genre_ids: [16, 10749, 18], poster: "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg", overview: "Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart?", type: "anime" },
  { id: 81, title: "Attack on Titan: The Final Season", release_date: "2023-11-04", vote_average: 9.0, genre_ids: [16, 28, 18], poster: "https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg", backdrop: "https://image.tmdb.org/t/p/original/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg", overview: "Eren's war against the Titans reaches its epic conclusion as humanity's fate hangs in the balance.", type: "anime" },
  { id: 82, title: "Demon Slayer: Mugen Train", release_date: "2020-10-16", vote_average: 8.2, genre_ids: [16, 28, 14], poster: "https://image.tmdb.org/t/p/w500/h8Rb9gBr48ODIwYUttZNYeMWeUU.jpg", overview: "Tanjiro and his friends board the Mugen Train to assist the Flame Hashira Rengoku in hunting a demon.", type: "anime" },
  { id: 83, title: "My Hero Academia: Two Heroes", release_date: "2018-08-03", vote_average: 7.5, genre_ids: [16, 28, 12], poster: "https://media.themoviedb.org/t/p/w500/hC4nTxdhXqFWzgqynGvvXVMiMNp.jpg", overview: "Deku and All Might travel to a floating city where they must fight a villain threatening the hero community.", type: "anime" },
  { id: 84, title: "Weathering with You", release_date: "2019-07-19", vote_average: 8.3, genre_ids: [16, 18, 10749, 14], poster: "https://image.tmdb.org/t/p/w500/qgrk7r1fV4IjuoeiGS5HOhXNdLJ.jpg", overview: "A high school boy who has run away to Tokyo befriends a girl who can manipulate the weather.", type: "anime" },
  { id: 85, title: "A Silent Voice", release_date: "2016-09-17", vote_average: 8.1, genre_ids: [16, 18, 10749], poster: "https://image.tmdb.org/t/p/w500/tuFaWiqX0TXoWu7DGNcmX3UW7sT.jpg", overview: "A young man seeks to atone for bullying a deaf girl as a child by reconnecting with her years later.", type: "anime" },
  { id: 86, title: "One Piece Film: Red", release_date: "2022-08-06", vote_average: 7.0, genre_ids: [16, 28, 12, 14], poster: "https://image.tmdb.org/t/p/w500/m80kPdrmmtEh9wlLroCp0bwUGH0.jpg", overview: "The Straw Hat Pirates attend a concert by the famous diva Uta, only to discover a sinister plot.", type: "anime" },
  { id: 87, title: "Jujutsu Kaisen 0", release_date: "2021-12-24", vote_average: 8.0, genre_ids: [16, 28, 14], poster: "https://image.tmdb.org/t/p/w500/23oJaeBh0FDk2mQ2P240PU9Xxfh.jpg", overview: "Yuta Okkotsu joins Tokyo Jujutsu High to learn how to control the cursed spirit of his childhood friend.", type: "anime" },
  { id: 88, title: "Grave of the Fireflies", release_date: "1988-04-16", vote_average: 8.5, genre_ids: [16, 18, 10752], poster: "https://image.tmdb.org/t/p/w500/qG3RYlIVpTYclR9TYIsy8p7m7AT.jpg", overview: "A devastating World War II story of two siblings struggling to survive in the Japanese countryside.", type: "anime" },
  { id: 89, title: "Princess Mononoke", release_date: "1997-07-12", vote_average: 8.3, genre_ids: [16, 12, 14], poster: "https://image.tmdb.org/t/p/w500/jHWmNr7m544fJ8eItsfNk8fs2Ed.jpg", overview: "A prince infected with a curse sets out to find a cure and becomes embroiled in a conflict between forest gods and mining colonists.", type: "anime" },
  { id: 90, title: "Akira", release_date: "1988-07-16", vote_average: 8.0, genre_ids: [16, 878, 28], poster: "https://image.tmdb.org/t/p/original/a1Wd3yxM8CwhPvedSuNAXBYIQEk.jpg", overview: "A biker gang member must save his friend who develops telekinetic powers that threaten to destroy Neo-Tokyo.", type: "anime" },
  { id: 91, title: "Dragon Ball Super: Broly", release_date: "2018-12-14", vote_average: 7.7, genre_ids: [16, 28, 878], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPterGzJbOw5lupis779Al6sDR6XcdhCF-ow&s", overview: "Goku and Vegeta face a powerful new Saiyan warrior, Broly, whose strength could destroy the universe.", type: "anime" },
  { id: 92, title: "Suzume", release_date: "2022-11-11", vote_average: 7.8, genre_ids: [16, 12, 14], poster: "https://image.tmdb.org/t/p/original/x5CrIflmv8WZJeLv7V611aRGbPs.jpg", overview: "A teenage girl must close mysterious doors across Japan to prevent catastrophic disasters.", type: "anime" },
  { id: 93, title: "Howl's Moving Castle", release_date: "2004-11-20", vote_average: 8.4, genre_ids: [16, 14, 10749], poster: "https://image.tmdb.org/t/p/w500/TkTPELv4kC3u1lkloush8skOjE.jpg", overview: "A young woman cursed with old age enters a magical moving castle owned by the mysterious wizard Howl.", type: "anime" },
  { id: 94, title: "Cowboy Bebop: The Movie", release_date: "2001-09-01", vote_average: 7.6, genre_ids: [16, 28, 878, 53], poster: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg", overview: "The crew of the spaceship Bebop chase a terrorist who has unleashed a deadly virus on Mars.", type: "anime" },
  { id: 95, title: "Neon Genesis Evangelion: The End of Evangelion", release_date: "1997-07-19", vote_average: 8.1, genre_ids: [16, 878, 18], poster: "https://media.themoviedb.org/t/p/w500/j6G24dqI4WgUtChhWjfnI4lnmiK.jpg", overview: "Shinji must make a final choice as SEELE launches an attack and the Human Instrumentality Project begins.", type: "anime" },
  { id: 96, title: "Ghost in the Shell", release_date: "1995-11-18", vote_average: 7.9, genre_ids: [16, 878, 28], poster: "https://media.themoviedb.org/t/p/w500/zCtL3UBgCoZzd7XTVGhvl6XY75E.jpg", overview: "A cyborg policewoman hunts a mysterious hacker known as the Puppet Master in a futuristic cyberpunk world.", type: "anime" },
  { id: 97, title: "The Boy and the Heron", release_date: "2023-07-14", vote_average: 7.4, genre_ids: [16, 14, 12], poster: "https://image.tmdb.org/t/p/original/4GKye5dR4uJyYbcyTveSue1gATD.jpg", overview: "A young boy grieving his mother's death follows a mysterious heron into a fantastical world.", type: "anime" },
  { id: 98, title: "Violet Evergarden: The Movie", release_date: "2020-09-18", vote_average: 8.4, genre_ids: [16, 18, 10749], poster: "https://m.media-amazon.com/images/M/MV5BOWUyNDFjOWUtNGM5MS00YTUzLWFhYzYtZDg5NDNjMWJiY2MyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", overview: "Violet continues her journey of understanding love through letters, uncovering her connection to Major Gilbert.", type: "anime" },
  { id: 99, title: "Naruto the Last: The Movie", release_date: "2014-12-06", vote_average: 7.5, genre_ids: [16, 28, 10749], poster: "https://image.tmdb.org/t/p/original/p7cf5jz1BQ8OdwUMKN8q8uWpi3J.jpg", overview: "Naruto must save Hinata and stop the moon from crashing into Earth in this epic ninja adventure.", type: "anime" },
  { id: 100, title: "My Neighbor Totoro", release_date: "1988-04-16", vote_average: 8.1, genre_ids: [16, 14, 10751], poster: "https://image.tmdb.org/t/p/w500/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg", overview: "Two young girls discover friendly forest spirits called Totoros when they move to the countryside with their father.", type: "anime" },
  // ─── Serials ───
  { id: 101, title: "Breaking Bad", release_date: "2008-01-20", vote_average: 9.5, genre_ids: [80, 18, 53], poster: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", overview: "A chemistry teacher becomes a methamphetamine manufacturer.", type: "serial" },
  { id: 102, title: "Stranger Things", release_date: "2016-07-15", vote_average: 8.7, genre_ids: [18, 878, 9648], poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", overview: "Kids uncover supernatural mysteries in their small town.", type: "serial" },
  { id: 103, title: "Game of Thrones", release_date: "2011-04-17", vote_average: 8.4, genre_ids: [14, 18, 28], poster: "https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg", overview: "Noble families fight for the Iron Throne in Westeros.", type: "serial" },
  { id: 104, title: "Squid Game", release_date: "2021-09-17", vote_average: 7.8, genre_ids: [18, 53, 28], poster: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg", overview: "Desperate contestants compete in deadly children's games.", type: "serial" },
  { id: 105, title: "The Last of Us", release_date: "2023-01-15", vote_average: 8.8, genre_ids: [18, 878, 28], poster: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg", overview: "A smuggler escorts a girl across post-apocalyptic America.", type: "serial" },
  { id: 106, title: "The Witcher", release_date: "2019-12-20", vote_average: 8.0, genre_ids: [14, 28, 18], poster: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg", overview: "A mutated monster hunter struggles in a world of humans.", type: "serial" },
  { id: 107, title: "Severance", release_date: "2022-02-18", vote_average: 8.7, genre_ids: [18, 878, 53], poster: "https://image.tmdb.org/t/p/original/lFf6LLrQjYldcZItzOkGmMMigP7.jpg", overview: "Workers discover truths after a procedure splits their memories.", type: "serial" },
  { id: 108, title: "Wednesday", release_date: "2022-11-23", vote_average: 8.1, genre_ids: [35, 9648, 14], poster: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg", overview: "Wednesday Addams investigates murders at Nevermore Academy.", type: "serial" },
  { id: 109, title: "The Bear", release_date: "2022-06-23", vote_average: 8.6, genre_ids: [18, 35], poster: "https://image.tmdb.org/t/p/original/i6sJI3O1874FBdDtM0jn6fpPE0x.jpg", overview: "A chef returns to Chicago to run his family's sandwich shop.", type: "serial" },
  { id: 110, title: "Dark", release_date: "2017-12-01", vote_average: 8.8, genre_ids: [878, 18, 9648], poster: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg", overview: "A missing child sets four families on a journey through time.", type: "serial" },
  { id: 111, title: "House of the Dragon", release_date: "2022-08-21", vote_average: 8.4, genre_ids: [14, 18, 28], poster: "https://image.tmdb.org/t/p/w500/z2yahl2uefxDCl0nogcRBstwruJ.jpg", overview: "The Targaryen civil war tears the Seven Kingdoms apart.", type: "serial" },
  { id: 112, title: "Succession", release_date: "2018-06-03", vote_average: 8.9, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg", overview: "The Roy family battles for control of their media empire.", type: "serial" },
  // ─── Short Films ───
  { id: 113, title: "Hair Love", release_date: "2019-08-14", vote_average: 7.8, genre_ids: [16, 10751], poster: "https://m.media-amazon.com/images/M/MV5BODdiMTE5MDgtMjg3Mi00NzQ2LThiYzktZGYyYTJhZjVhOWUyXkEyXkFqcGc@._V1_.jpg", overview: "A father learns to do his daughter's hair for the first time.", type: "short_film" },
  { id: 114, title: "The Neighbors' Window", release_date: "2019-10-10", vote_average: 7.5, genre_ids: [18], poster: "https://resizing.flixster.com/rbJycvCSL4AIo_P2nKDCMQv5kXg=/fit-in/352x330/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p17134315_v_v12_aa.jpg", overview: "A couple spies on their younger neighbors across the street.", type: "short_film" },
  { id: 115, title: "Skin", release_date: "2018-09-08", vote_average: 7.2, genre_ids: [18, 53], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcXJXfvTzAOJwEIwfUmUORNl7UJIs-nAekcQ&s", overview: "A supermarket incident spirals into shocking violence.", type: "short_film" },
  { id: 116, title: "Two Distant Strangers", release_date: "2020-11-20", vote_average: 6.9, genre_ids: [18, 878], poster: "https://m.media-amazon.com/images/M/MV5BZTUzOWY4NjAtZTY5ZC00NDk5LWJhZDUtZTdlNDgxNWIxYTc4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", overview: "A man relives the same fatal encounter in a time loop.", type: "short_film" },
  { id: 117, title: "An Irish Goodbye", release_date: "2022-03-12", vote_average: 7.7, genre_ids: [35, 18], poster: "https://media.themoviedb.org/t/p/w500/vOIJ9C9SwAxVd3BLCJDLge26TVg.jpg", overview: "Two estranged brothers reunite after their mother's death.", type: "short_film" },
  { id: 118, title: "The Windshield Wiper", release_date: "2021-06-11", vote_average: 7.0, genre_ids: [16], poster: "https://m.media-amazon.com/images/M/MV5BNmU1M2Y0MzUtN2ViYS00ZjFjLTg1YzEtN2YwYmRjZWZmN2Y3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", overview: "An animated exploration of the question: What is love?", type: "short_film" },
  { id: 119, title: "Stutterer", release_date: "2015-09-15", vote_average: 7.4, genre_ids: [18, 10749], poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS_R5L4ita4_NZjovprCUuqLxv0QrSuK0U1g&s", overview: "A young man with a severe stutter navigates online dating.", type: "short_film" },
  { id: 120, title: "The Silent Child", release_date: "2017-01-22", vote_average: 7.6, genre_ids: [18], poster: "https://a.ltrbxd.com/resized/film-poster/4/2/2/6/4/7/422647-the-silent-child-0-230-0-345-crop.jpg?v=4628f8f9d8", overview: "A deaf girl bonds with a social worker who teaches her sign language.", type: "short_film" },
  { id: 121, title: "The Long Goodbye", release_date: "2020-09-01", vote_average: 7.1, genre_ids: [18, 53], poster: "https://image.tmdb.org/t/p/original/xnKmIJ2iluUKDNOSjuDsqF0ATfx.jpg", overview: "A family's lunch is disrupted by a nightmarish attack.", type: "short_film" },
  { id: 122, title: "Curfew", release_date: "2012-01-23", vote_average: 7.3, genre_ids: [18, 35], poster: "https://media.themoviedb.org/t/p/w500/4AUbCdE6TtIeuqVEk1LVFxH5tKY.jpg", overview: "A man at his lowest gets a call to babysit his niece.", type: "short_film" },
  // ─── Reality Shows ───
  { id: 123, title: "Survivor", release_date: "2000-05-31", vote_average: 7.2, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/aeWQXWeAmKNmzYaf42JMwznbjf0.jpg", overview: "Contestants compete in challenges in remote locations.", type: "reality_show" },
  { id: 124, title: "MasterChef", release_date: "2010-07-27", vote_average: 6.9, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/42gO1qCC6GPtHKNXvOdhunhzyS3.jpg", overview: "Home cooks compete for the title of MasterChef.", type: "reality_show" },
  { id: 125, title: "Shark Tank", release_date: "2009-08-09", vote_average: 7.4, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/8V99ds4Wo6OFuDIIeCnvE1murQ6.jpg", overview: "Entrepreneurs pitch business ideas to wealthy investors.", type: "reality_show" },
  { id: 126, title: "The Amazing Race", release_date: "2001-09-05", vote_average: 7.3, genre_ids: [12], poster: "https://image.tmdb.org/t/p/original/6XFQuWxZtvLQ72ePKaV21phgw2l.jpg", overview: "Teams race around the world completing challenges.", type: "reality_show" },
  { id: 127, title: "RuPaul's Drag Race", release_date: "2009-02-02", vote_average: 7.5, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/lgJvUN66DXJZyZjfYzbkwMAi1iI.jpg", overview: "Drag queens compete in charisma, uniqueness, nerve, and talent.", type: "reality_show" },
  { id: 128, title: "The Great British Bake Off", release_date: "2010-08-17", vote_average: 7.8, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/xvYFLSi5CeEP7Ll9imCnQHSJy7P.jpg", overview: "Amateur bakers compete showcasing their skills week by week.", type: "reality_show" },
  { id: 129, title: "Queer Eye", release_date: "2018-02-07", vote_average: 8.1, genre_ids: [18], poster: "https://lh6.googleusercontent.com/proxy/sScn-uR09JN5oiCpSOiEwRCzR_PXl4H23TLPWpmlor6pdGvv9BPsBbQvrY1UvsZKwAuAWWNEW7OxHUAvzm-FZqOUr0ASmTN9x-ZlQXQ", overview: "Five experts transform lives, one makeover at a time.", type: "reality_show" },
  { id: 130, title: "The Circle", release_date: "2020-01-01", vote_average: 7.0, genre_ids: [18], poster: "https://m.media-amazon.com/images/M/MV5BMjY2OTM2Njc3Ml5BMl5BanBnXkFtZTgwNDgzODU3MTI@._V1_.jpg", overview: "Players compete through a social media platform.", type: "reality_show" },
  { id: 131, title: "Love Island", release_date: "2015-06-07", vote_average: 6.3, genre_ids: [18, 10749], poster: "https://image.tmdb.org/t/p/original/8lkytocF9AzcCQlCq58sK4ogP0X.jpg", overview: "Singles couple up in a villa competing for a cash prize.", type: "reality_show" },
  { id: 132, title: "Big Brother", release_date: "2000-07-05", vote_average: 5.9, genre_ids: [18], poster: "https://image.tmdb.org/t/p/original/z6Y6uQn2fORr7o43EggQrTsp08o.jpg", overview: "Strangers live under constant surveillance, competing to win.", type: "reality_show" },
  // ─── Uzbek TV Channels ───
  { id: 201, title: "Uzbekiston TV", vote_average: 7.0, genre_ids: [18], poster: OzbekTV, overview: "The main state television channel of Uzbekistan, broadcasting news, entertainment, and cultural programs.", type: "uzbek_tv", website: "https://tvcom.uz/channel/49/ozbekiston", schedule: ["08:00 — Morning News", "10:00 — Hayot Tarzi", "14:00 — Afternoon Film", "18:00 — Akhborot (News)", "20:00 — Drama Serial", "22:00 — Night Talk Show"], billboard: "🔴 LIVE: Akhborot — Breaking News Coverage" },
  { id: 202, title: "Milliy TV", vote_average: 7.2, genre_ids: [18], poster: "https://aicdn.picsart.com/6a1e705b-43ec-4b13-b617-78fb893997d9.jpg", overview: "National television channel focused on Uzbek culture, traditions, and entertainment.", type: "uzbek_tv", website: "https://tvcom.uz/channel/65/milliy-tv", schedule: ["09:00 — Cultural Morning", "12:00 — Milliy Taomlar", "15:00 — Documentary", "19:00 — Evening Concert", "21:00 — National Drama"], billboard: "📺 Tonight: Milliy Meros — Cultural Heritage Special" },
  { id: 203, title: "Zo'r TV", vote_average: 7.5, genre_ids: [35, 18], poster: "https://tas-ix.media/uploads/posts/2017-09/1506611863_zrtv.jpg", overview: "Popular Uzbek entertainment channel featuring shows, music, and comedy programs.", type: "uzbek_tv", website: "https://tvcom.uz/channel/48/zor-tv", schedule: ["10:00 — Comedy Show", "13:00 — Music Hour", "16:00 — Reality Show", "19:00 — Zo'r Kecha", "21:00 — Stand-Up Night"], billboard: "🎭 NEW: Zo'r Kecha Season 5 Premieres Friday!" },
  { id: 204, title: "My5 TV", vote_average: 7.3, genre_ids: [35, 18], poster: "https://aicdn.picsart.com/5a36b35f-e689-44c6-8666-3ffc59794806.jpg", overview: "Youth-oriented Uzbek channel with modern entertainment, reality shows, and music.", type: "uzbek_tv", website: "https://tvcom.uz/channel/59/mening-yurtim", schedule: ["08:00 — Morning Vibes", "11:00 — Music Hits", "14:00 — Reality Challenge", "18:00 — Youth News", "20:00 — Evening Show"], billboard: "🎵 My5 Music Awards — Vote for your favorite!" },
  { id: 205, title: "Sevimli TV", vote_average: 7.1, genre_ids: [18, 10751], poster: "https://aicdn.picsart.com/096ed38e-fb1b-4e9a-a222-d7d44bb59616.jpg", overview: "Family-friendly Uzbek channel with dramas, comedies, and lifestyle programs.", type: "uzbek_tv", website: "https://tvcom.uz/channel/63/sevimli", schedule: ["09:00 — Family Morning", "12:00 — Cooking Show", "15:00 — Turkish Drama", "18:00 — Sevimli Serial", "21:00 — Family Movie"], billboard: "❤️ Sevimli Drama Marathon this weekend!" },
  { id: 206, title: "Yoshlar TV", vote_average: 6.9, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/YOSHLAR.jpg/960px-YOSHLAR.jpg", overview: "Uzbek youth television channel with educational and entertainment content.", type: "uzbek_tv", website: "https://tvcom.uz/channel/50/yoshlar", schedule: ["08:00 — Campus News", "11:00 — Education Hour", "14:00 — Student Life", "17:00 — Sports Digest", "20:00 — Youth Forum"], billboard: "🎓 Special: University Application Guide 2026" },
  { id: 207, title: "Mahalla TV", vote_average: 6.8, genre_ids: [18], poster: "https://uzdtv.uz/images/channel_1606478000.png", overview: "Community-focused Uzbek channel covering local news and social programs.", type: "uzbek_tv", website: "https://tvcom.uz/channel/60/mahalla", schedule: ["07:00 — Local News", "10:00 — Community Talks", "13:00 — Social Programs", "16:00 — Regional Report", "19:00 — Evening Digest"], billboard: "🏘️ Mahalla Heroes — Community Award Ceremony Tonight" },
  { id: 208, title: "Navo TV", vote_average: 7.0, genre_ids: [10402, 18], poster: "https://aicdn.picsart.com/b8363513-c53a-4e58-bc24-5f04bbe0007a.png", overview: "Uzbek music and cultural channel featuring concerts, music videos, and artistic programs.", type: "uzbek_tv", website: "https://tvcom.uz/channel/56/navo", schedule: ["09:00 — Classical Melodies", "12:00 — Pop Hits", "15:00 — Music Video Mix", "18:00 — Live Concert", "21:00 — Artist Spotlight"], billboard: "🎶 LIVE Concert: Yulduz Usmonova — Tonight at 9PM" },
  // ─── Sport TV Channels ───
  { id: 301, title: "Uzreport Sport", vote_average: 7.8, genre_ids: [18], poster: "https://uzbekclub.xn--h28h.uz/media/cache/b4/ab/b4abc055e10503d9fa60f92951109d13.jpg", overview: "Uzbekistan's premier sports channel covering football, boxing, and local sports events.", type: "sport_tv", website: "https://tvcom.uz/channel/61/uzreport", schedule: ["10:00 — Super League Match", "14:00 — Boxing Classics", "17:00 — Football Highlights", "20:00 — LIVE: Uzbekistan vs Korea", "23:00 — Sports News"], billboard: "⚽ LIVE: AFC Champions League — Pakhtakor vs Al-Hilal" },
  { id: 302, title: "Sport TV Uzbekistan", vote_average: 7.5, genre_ids: [18], poster: "https://uzdtv.uz/images/channel_1606476999.png", overview: "Dedicated Uzbek sports channel with live broadcasts of football, tennis, and combat sports.", type: "sport_tv", website: "https://tvcom.uz/channel/52/sport", schedule: ["09:00 — Morning Fitness", "12:00 — Tennis Open", "15:00 — MMA Fights", "18:00 — Football LIVE", "21:00 — Sports Talk"], billboard: "🥊 Hasanboy Dusmatov — Championship Fight This Saturday" },
  { id: 303, title: "Match Planet", vote_average: 7.6, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Match_TV.svg/600px-Match_TV.svg.png", overview: "Russia's main sports channel broadcasting football, hockey, MMA, and international sporting events.", type: "sport_tv", website: "https://tvcom.uz/channel/251/match-planeta", schedule: ["10:00 — RPL Match Day", "13:00 — Hockey KHL", "16:00 — MMA Bellator", "19:00 — Champions League", "22:00 — Sports Review"], billboard: "🏒 KHL Playoffs — CSKA vs SKA LIVE Tonight" },
  { id: 304, title: "Eurosport", vote_average: 7.9, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Eurosport_2015_logo.svg/600px-Eurosport_2015_logo.svg.png", overview: "Pan-European sports channel featuring cycling, tennis, winter sports, and Olympic coverage.", type: "sport_tv", website: "https://tvcom.uz/channel/6/eurosport-1", schedule: ["08:00 — Tour de France Stage", "11:00 — Roland Garros", "14:00 — Cycling Classics", "17:00 — Swimming WC", "20:00 — Snooker Masters"], billboard: "🚴 Tour de France — Stage 14 Mountain Finish LIVE" },
  { id: 305, title: "ESPN", vote_average: 8.2, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_wordmark.svg/600px-ESPN_wordmark.svg.png", overview: "The worldwide leader in sports, covering NFL, NBA, MLB, soccer, and more.", type: "sport_tv", website: "https://www.espn.com", schedule: ["07:00 — SportsCenter", "10:00 — NBA Playoffs", "13:00 — MLB Game Day", "16:00 — NFL Draft", "21:00 — Monday Night Football"], billboard: "🏀 NBA Playoffs — Lakers vs Celtics Game 7 TONIGHT" },
  { id: 306, title: "beIN Sports", vote_average: 7.7, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/BeIN_Sports_logo_%282017%29.svg/600px-BeIN_Sports_logo_%282017%29.svg.png", overview: "Global sports network covering football leagues, tennis, and motorsports worldwide.", type: "sport_tv", website: "https://www.beinsports.com", schedule: ["10:00 — La Liga Match", "13:00 — Ligue 1", "16:00 — Serie A", "19:00 — UCL Match Night", "22:00 — Post-Match Analysis"], billboard: "⚽ El Clásico — Real Madrid vs Barcelona THIS SUNDAY" },
  { id: 307, title: "Sky Sports", vote_average: 8.0, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5d/Sky_Sports_logo_2020.svg/600px-Sky_Sports_logo_2020.svg.png", overview: "Premier British sports broadcaster featuring Premier League, F1, cricket, and golf.", type: "sport_tv", website: "https://www.skysports.com", schedule: ["08:00 — Cricket Test Match", "12:00 — Premier League", "15:00 — F1 Grand Prix", "18:00 — Golf Masters", "21:00 — Super Sunday"], billboard: "🏎️ F1 British Grand Prix — Qualifying LIVE Saturday" },
  { id: 308, title: "DAZN", vote_average: 7.4, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/DAZN_logo.svg/600px-DAZN_logo.svg.png", overview: "Global sports streaming platform with boxing, MMA, football, and motorsport coverage.", type: "sport_tv", website: "https://www.dazn.com", schedule: ["10:00 — Bundesliga Highlights", "13:00 — Boxing Card", "16:00 — J-League Live", "19:00 — MMA Fight Night", "22:00 — Darts Premier League"], billboard: "🥊 Canelo vs Crawford — PPV Event Sept 14th!" },
  // ─── Russian TV Channels ───
  { id: 401, title: "Первый Канал", vote_average: 7.0, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Perviy_kanal_logo_%282024%29.svg/600px-Perviy_kanal_logo_%282024%29.svg.png", overview: "Russia's primary television channel with news, talk shows, drama series, and entertainment.", type: "russian_tv", website: "https://www.1tv.ru", schedule: ["06:00 — Доброе утро", "09:00 — Новости", "12:00 — Давай поженимся!", "15:00 — Время покажет", "18:00 — Вечерние Новости", "21:00 — Время"], billboard: "📺 Премьера: Новый сезон «Голос» — Пятница 21:00" },
  { id: 402, title: "Россия-1", vote_average: 6.8, genre_ids: [18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Russia-1_logo.svg/600px-Russia-1_logo.svg.png", overview: "Major Russian state channel featuring news, films, and popular entertainment programs.", type: "russian_tv", website: "https://russia.tv", schedule: ["07:00 — Утро России", "10:00 — О самом главном", "14:00 — Судьба человека", "17:00 — Андрей Малахов", "20:00 — Вести", "21:30 — Сериал вечера"], billboard: "🎬 Премьера сериала «Склифосовский» — новый сезон!" },
  { id: 403, title: "НТВ", vote_average: 7.2, genre_ids: [18, 80], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/NTV_logo.svg/600px-NTV_logo.svg.png", overview: "Russian television network known for crime dramas, detective series, and investigative journalism.", type: "russian_tv", website: "https://www.ntv.ru", schedule: ["08:00 — Деловое утро", "10:00 — Суд присяжных", "13:00 — Место встречи", "16:00 — ЧП", "19:00 — Итоги дня", "21:00 — Детективный сериал"], billboard: "🔍 Новые серии «Мухтар. Новый след» — каждый будний день" },
  { id: 404, title: "СТС", vote_average: 7.4, genre_ids: [35, 18], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/STS_logo_%282023%29.svg/600px-STS_logo_%282023%29.svg.png", overview: "Popular Russian entertainment channel with comedies, sitcoms, and family shows.", type: "russian_tv", website: "https://ctc.ru", schedule: ["07:00 — Мультфильмы", "10:00 — Комедийный сериал", "13:00 — Кино", "16:00 — Шоу «Уральские пельмени»", "19:00 — Воронины", "21:00 — Вечерний фильм"], billboard: "😂 Марафон «Уральские пельмени» — всю субботу!" },
  { id: 405, title: "ТНТ", vote_average: 7.3, genre_ids: [35], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/TNT_logo_%282017%29.svg/600px-TNT_logo_%282017%29.svg.png", overview: "Russian entertainment channel famous for comedy shows, stand-up, and original series.", type: "russian_tv", website: "https://tnt-online.ru", schedule: ["09:00 — Comedy Батл", "12:00 — Однажды в России", "15:00 — Stand Up", "18:00 — Импровизация", "20:00 — Шоу «Маска»", "22:00 — Comedy Club"], billboard: "🎤 Comedy Club — Новый выпуск в пятницу 22:00!" },
  { id: 406, title: "РЕН ТВ", vote_average: 6.5, genre_ids: [18, 53], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/REN_TV_logo.svg/600px-REN_TV_logo.svg.png", overview: "Russian TV channel with documentaries, mystery shows, and popular entertainment programs.", type: "russian_tv", website: "https://ren.tv", schedule: ["08:00 — Новости", "11:00 — Тайны Чапман", "14:00 — Документальный проект", "17:00 — Засекреченные списки", "20:00 — Военная тайна с И. Прокопенко"], billboard: "🌀 «Засекреченные списки» — специальный выпуск воскресенье" },
  { id: 407, title: "ТВ-3", vote_average: 6.7, genre_ids: [27, 9648], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/TV-3_logo.svg/600px-TV-3_logo.svg.png", overview: "Russian channel specializing in mystical, horror, and supernatural entertainment content.", type: "russian_tv", website: "https://tv3.ru", schedule: ["09:00 — Мистические истории", "12:00 — Гадалка", "15:00 — Экстрасенсы", "18:00 — Слепая", "20:00 — Мистический фильм", "22:00 — Ужасы ночи"], billboard: "👻 Ночь ужасов на ТВ-3 — каждую субботу с 23:00" },
  { id: 408, title: "Звезда", vote_average: 6.6, genre_ids: [18, 10752], poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Zvezda_Logo.svg/600px-Zvezda_Logo.svg.png", overview: "Russian military-patriotic channel with documentaries, war films, and historical programs.", type: "russian_tv", website: "https://tvzvezda.ru", schedule: ["07:00 — Новости", "10:00 — Военный фильм", "13:00 — Документальный фильм", "16:00 — Легенды армии", "19:00 — Новости дня", "21:00 — Военная драма"], billboard: "⭐ «Легенды армии» — новый сезон с понедельника!" },
];

function MovieBanner({ movies, onSelect }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [movies.length]);

  if (!movies.length) return null;

  const movie = movies[current];
  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '0.0';

  return (
    <div className="movie-banner" onClick={() => onSelect(movie)}>
      <div className="banner-bg-wrapper">
        {movies.map((m, i) => (
          <div
            key={m.id}
            className={`banner-bg ${i === current ? 'active' : ''}`}
            style={{ backgroundImage: `url(${m.backdrop || m.poster})` }}
          />
        ))}
      </div>
      <div className="banner-overlay" />
      <div className="banner-content">
        <div className="banner-info">
          <span className="banner-tag">Top Trending</span>
          <h1 className="banner-title">{movie.title}</h1>
          <div className="banner-meta">
            <span className="banner-rating">★ {rating}</span>
            <span className="banner-year">{year}</span>
            <span className="banner-type">{getContentType(movie).replace('_', ' ')}</span>
          </div>
          <p className="banner-overview">{movie.overview}</p>
          <div className="banner-actions">
            <button className="banner-btn-play">▶ Watch Trailer</button>
            <button className="banner-btn-info">View Details</button>
          </div>
        </div>
        <div className="banner-dots">
          {movies.map((_, i) => (
            <div
              key={i}
              className={`banner-dot ${i === current ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Content type mapping for original items (ids 1-78) ───
const CONTENT_TYPE_MAP = {};
[2, 6, 7, 12, 16, 17, 18, 19, 20, 25, 26, 28, 29, 30, 34, 35, 39, 51, 53, 54, 57, 63, 78].forEach(id => CONTENT_TYPE_MAP[id] = 'film');
[1, 3, 4, 5, 8, 10, 14, 15, 22, 23, 24, 33, 37, 38, 40, 41, 42, 44, 45, 46, 48, 49, 52, 55, 56, 58, 59, 60, 62, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77].forEach(id => CONTENT_TYPE_MAP[id] = 'movie');
[9, 11, 13, 21, 27, 31, 32, 36, 43, 47, 50, 61, 64].forEach(id => CONTENT_TYPE_MAP[id] = 'science');
[79, 80].forEach(id => CONTENT_TYPE_MAP[id] = 'anime');



// Genre map (kept for modal display)
const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime',
  99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History',
  27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  53: 'Thriller', 10752: 'War', 37: 'Western',
};

function getExternalLinks(title) {
  const q = encodeURIComponent(title);
  return [
    { label: 'YouTube', icon: <FaYoutube />, url: `https://www.youtube.com/results?search_query=${q}+official+trailer`, cls: 'link-youtube' },
    { label: 'TMDB', icon: <MdMovie />, url: `https://www.themoviedb.org/search?query=${q}`, cls: 'link-tmdb' },
    { label: 'IMDB', icon: <FaStar />, url: `https://www.imdb.com/find/?q=${q}`, cls: 'link-imdb' },
    { label: 'Netflix', icon: <FaFilm />, url: `https://www.netflix.com/search?q=${q}`, cls: 'link-netflix' },
    { label: 'Kinopoisk', icon: <FaFilm />, url: `https://www.kinopoisk.ru/index.php?kp_query=${q}`, cls: 'link-kinopoisk' },
  ];
}

function getRatingClass(rating) {
  if (rating >= 7.5) return 'rating-green';
  if (rating >= 5) return 'rating-yellow';
  return 'rating-red';
}

function MovieModal({ movie, onClose }) {
  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '0.0';
  const links = getExternalLinks(movie.title);
  const genreNames = movie.genre_ids.map(id => GENRE_MAP[id]).filter(Boolean);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {movie.poster && (
          <img className="modal-poster" src={movie.poster} alt={movie.title} />
        )}
        <div className="modal-details">
          <button className="modal-close" onClick={onClose}>✕</button>
          <h2 className="modal-title">{movie.title}</h2>
          <div className="modal-meta">
            <span className="modal-year"><FaRegFolder /> {year}</span>
            <span className={`modal-rating-badge ${getRatingClass(movie.vote_average)}`}>
              <FaStar /> {rating}
            </span>
          </div>
          {genreNames.length > 0 && (
            <div className="modal-genres">
              {genreNames.map(g => <span key={g} className="modal-genre-tag">{g}</span>)}
            </div>
          )}
          {movie.overview && <p className="modal-overview">{movie.overview}</p>}
          <span className="modal-links-title">Watch & Explore</span>
          <div className="modal-links">
            {links.map(l => (
              <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className={`modal-link ${l.cls}`}>
                {l.icon} {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MovieCard({ movie, index, onSelect }) {
  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '0.0';

  return (
    <div
      className="movie-card"
      style={{ animationDelay: `${(index % 20) * 0.04}s` }}
      onClick={() => onSelect(movie)}
    >
      {movie.poster ? (
        <img
          className="movie-card-bg"
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
        />
      ) : (
        <div className="no-poster">No Poster</div>
      )}
      <div className="movie-card-overlay" />
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div className="movie-card-meta">
          <span className="movie-card-year">{year}</span>
          <span className={`movie-card-rating ${getRatingClass(movie.vote_average)}`}>
            <span className="star">★</span> {rating}
          </span>
        </div>
        {movie.overview && (
          <p className="movie-card-overview">{movie.overview}</p>
        )}
      </div>
    </div>
  );
}

function TVChannelCard({ channel }) {
  const topSchedule = channel.schedule ? channel.schedule.slice(-3) : [];
  return (
    <div className="kp-tv-card">
      <div className="kp-tv-now">{channel.billboard}</div>
      <div className="kp-tv-main">
        <div className="kp-tv-logo-wrap">
          {channel.poster && <img src={channel.poster} alt={channel.title} className="kp-tv-logo" loading="lazy" />}
        </div>
        <div className="kp-tv-info">
          <h3 className="kp-tv-name">{channel.title}</h3>
          <p className="kp-tv-desc">{channel.overview}</p>
        </div>
      </div>
      <div className="kp-tv-schedule">
        {topSchedule.map((item, i) => (
          <div key={i} className="kp-tv-schedule-row">{item}</div>
        ))}
      </div>
      <a href={channel.website} target="_blank" rel="noreferrer" className="kp-tv-link">
        Watch on {new URL(channel.website).hostname} <FaArrowRight />
      </a>
    </div>
  );
}

function SportChannelCard({ channel }) {
  const topSchedule = channel.schedule ? channel.schedule.slice(0, 3) : [];
  return (
    <div className="kp-sport-card">
      <div className="kp-sport-live">{channel.billboard}</div>
      <div className="kp-sport-main">
        <div className="kp-tv-logo-wrap">
          {channel.poster && <img src={channel.poster} alt={channel.title} className="kp-tv-logo" loading="lazy" />}
        </div>
        <div className="kp-tv-info">
          <h3 className="kp-tv-name">{channel.title}</h3>
          <p className="kp-tv-desc">{channel.overview}</p>
        </div>
      </div>
      <div className="kp-sport-events">
        {topSchedule.map((item, i) => (
          <div key={i} className="kp-sport-event">{item}</div>
        ))}
      </div>
      <a href={channel.website} target="_blank" rel="noreferrer" className="kp-tv-link kp-sport-link">
        Watch on {new URL(channel.website).hostname} <FaArrowRight />
      </a>
    </div>
  );
}

function PremiumModal({ onClose, setIsPremium, setShowPremiumActivated }) {
  const [step, setStep] = useState('choice'); // 'choice' -> 'number' -> 'code'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const codeInputs = useRef([]);

  const handlePlanSelect = (plan) => {
    setStep('number');
  };

  const handleNumberSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 7) {
      setStep('code');
    }
  };

  const handleCodeChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    // Auto-focus next
    if (value && index < 5) {
      codeInputs.current[index + 1]?.focus();
    }

    // Check if complete
    if (newCode.every(digit => digit !== '')) {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setIsPremium(true);
    localStorage.setItem('cv_is_premium', 'true');
    setShowPremiumActivated(true);
    onClose();
  };

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="premium-choice-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {step === 'choice' && (
          <div className="premium-choice-content">
            <div className="premium-choice-header">
              <span className="premium-crown"><FaCrown /></span>
              <h2>Choose Your Plan</h2>
              <p>Unlock exclusive Russian TV and premium features</p>
            </div>

            <div className="premium-plans-grid">
              <div className="premium-plan-card" onClick={() => handlePlanSelect('monthly')}>
                <div className="plan-badge">Monthly</div>
                <div className="plan-price">$9.99<span>/mo</span></div>
                <ul className="plan-features">
                  <li><FaCheck /> All TV Channels</li>
                  <li><FaCheck /> No priority ads</li>
                  <li><FaCheck /> Full HD Streaming</li>
                </ul>
                <button className="plan-btn">Choose Monthly</button>
              </div>

              <div className="premium-plan-card featured" onClick={() => handlePlanSelect('yearly')}>
                <div className="plan-badge yearly">Best Value</div>
                <div className="plan-price">$89.99<span>/yr</span></div>
                <div className="plan-savings">Save 25%</div>
                <ul className="plan-features">
                  <li><FaCheck /> All TV Channels</li>
                  <li><FaCheck /> No priority ads</li>
                  <li><FaCheck /> Full HD Streaming</li>
                  <li><FaCheck /> Early access to now</li>
                </ul>
                <button className="plan-btn">Choose Yearly</button>
              </div>
            </div>
            <p className="premium-disclaimer">Cancel anytime. Secure payment processing.</p>
          </div>
        )}

        {step === 'number' && (
          <div className="premium-step-content">
            <div className="premium-choice-header">
              <span className="premium-crown"><FaMobileScreenButton /></span>
              <h2>Enter Phone Number</h2>
              <p>We'll send a code to verify your subscription</p>
            </div>
            <form className="premium-step-form" onSubmit={handleNumberSubmit}>
              <input
                type="tel"
                placeholder="+998 (99) 999 99 99"
                className="premium-input serious"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                autoFocus
                required
              />
              <button type="submit" className="plan-btn">Continue</button>
            </form>
          </div>
        )}

        {step === 'code' && (
          <div className="premium-step-content">
            <div className="premium-choice-header">
              <span className="premium-crown"><FaLock /></span>
              <h2>Verify Code</h2>
              <p>Enter the 6-digit code sent to {phoneNumber}</p>
            </div>
            <div className="premium-code-grid">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={el => codeInputs.current[i] = el}
                  type="text"
                  maxLength="1"
                  className="premium-code-input"
                  value={digit}
                  onChange={(e) => handleCodeChange(i, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !digit && i > 0) {
                      codeInputs.current[i - 1]?.focus();
                    }
                  }}
                />
              ))}
            </div>
            <p className="premium-disclaimer">Any 6 digits will work for this demo.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileModal({ onClose, profileName, setProfileName, profilePicture, setProfilePicture, isPremium, setIsPremium }) {
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(profileName);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result);
        localStorage.setItem('cv_profile_pic', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveName = () => {
    setProfileName(tempName.trim() || 'Guest User');
    localStorage.setItem('cv_profile_name', tempName.trim() || 'Guest User');
    setEditingName(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ backdropFilter: 'blur(16px)' }}>
      <div className="profile-modal serious-v2" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="profile-modal-grid">
          <aside className="profile-sidebar">
            <div className="profile-avatar-section">
              <div className="profile-avatar-lg" onClick={() => fileInputRef.current?.click()}>
                {profilePicture ? (
                  <img src={profilePicture} alt="Profile" className="profile-avatar-img" />
                ) : (
                  <span className="profile-avatar-icon-lg"><MdPerson /></span>
                )}
                <div className="avatar-edit-overlay"><FaGear /></div>
              </div>
              <input type="file" accept="image/*" ref={fileInputRef} style={{ display: 'none' }} onChange={handlePhotoChange} />
              <div className="profile-status">
                {isPremium ? (
                  <span className="status-badge premium"><FaStar /> Premium Member</span>
                ) : (
                  <span className="status-badge free">Free Plan</span>
                )}
              </div>
            </div>

            <nav className="profile-nav">
              <button className="profile-nav-item active"><FaRegFolder /> Account Info</button>
              <button className="profile-nav-item"><FaStar /> Subscription</button>
              <button className="profile-nav-item"><FaGear /> Settings</button>
            </nav>

            <button className="profile-logout-btn" onClick={onClose}>
              <FaArrowRightFromBracket /> Sign Out
            </button>
          </aside>

          <main className="profile-details">
            <header className="details-header">
              <h2>Account Settings</h2>
              <p>Manage your account details and preferences</p>
            </header>

            <section className="details-section">
              <label>Profile Name</label>
              {editingName ? (
                <div className="profile-input-group">
                  <input className="profile-input" value={tempName} onChange={(e) => setTempName(e.target.value)} autoFocus onKeyDown={(e) => e.key === 'Enter' && handleSaveName()} />
                  <button className="profile-action-btn primary" onClick={handleSaveName}><FaCheck /> Save</button>
                </div>
              ) : (
                <div className="profile-display-group">
                  <span className="display-text">{profileName}</span>
                  <button className="profile-action-btn" onClick={() => { setTempName(profileName); setEditingName(true); }}><FaPencil /> Edit</button>
                </div>
              )}
            </section>

            <section className="details-section">
              <label>Subscription Status</label>
              <div className="subscription-card">
                <div className="sub-info">
                  <strong>{isPremium ? 'CineVault Premium' : 'Free Access'}</strong>
                  <span>{isPremium ? 'Active until 2025' : 'Limited features'}</span>
                </div>
                {isPremium ? (
                  <button className="sub-btn secondary">Manage</button>
                ) : (
                  <button className="sub-btn primary">Upgrade Now</button>
                )}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

const DROPDOWN_ITEMS = [
  { key: 'all', label: 'All', icon: <FaHouse /> },
  { key: 'film', label: 'Films', icon: <FaFilm /> },
  { key: 'movie', label: 'Movies', icon: <MdMovie /> },
  { key: 'serial', label: 'Serials', icon: <FaTv /> },
  { key: 'anime', label: 'Anime', icon: <MdAnimation /> },
  { key: 'short_film', label: 'Short Films', icon: <MdOutlineShortText /> },
  { key: 'reality_show', label: 'Reality Shows', icon: <MdSportsSoccer /> },
  { key: 'science', label: 'Science', icon: <MdOutlineScience /> },
];

const TV_ITEMS = [
  { key: 'uzbek_tv', label: 'Uzbek TV', icon: <span style={{ fontSize: '0.8em' }}>🇺🇿</span> }, // Keeping flags as emojis is often cleaner
  { key: 'sport_tv', label: 'Sport TV', icon: <MdSportsSoccer /> },
  { key: 'russian_tv', label: 'Russian TV', icon: <span style={{ fontSize: '0.8em' }}>🇷🇺</span>, premium: true },
];

const GENRE_ITEMS = [
  { id: 28, label: 'Action', icon: <FaCirclePlay /> },
  { id: 12, label: 'Adventure', icon: <FaGlobe /> },
  { id: 16, label: 'Animation', icon: <MdAnimation /> },
  { id: 35, label: 'Comedy', icon: <FaStar /> },
  { id: 18, label: 'Drama', icon: <FaFilm /> },
  { id: 14, label: 'Fantasy', icon: <FaCrown /> },
  { id: 27, label: 'Horror', icon: <FaLock /> },
  { id: 878, label: 'Sci-Fi', icon: <MdOutlineScience /> },
  { id: 53, label: 'Thriller', icon: <FaFilm /> },
];

const TV_TYPES = ['uzbek_tv', 'sport_tv', 'russian_tv'];

const ALL_NAV_ITEMS = [...DROPDOWN_ITEMS, ...TV_ITEMS];

function getCategoryLabel(keyOrId) {
  if (keyOrId === 'all') return 'All';
  const cat = ALL_NAV_ITEMS.find(n => n.key === keyOrId);
  if (cat) return cat.label;
  const genre = GENRE_ITEMS.find(g => g.id === keyOrId);
  if (genre) return genre.label;
  return '';
}

function getContentType(m) {
  if (!m) return 'movie';
  if (m.type) return m.type;
  if (CONTENT_TYPE_MAP[m.id]) return CONTENT_TYPE_MAP[m.id];
  if (m.genre_ids?.includes(16)) return 'anime';
  if (m.genre_ids?.includes(10751)) return 'movie'; // General movies
  if (m.genre_ids?.includes(18)) return 'film'; // Drama/Films
  if (m.genre_ids?.includes(35)) return 'movie'; // Comedy
  return 'movie';
}

function Footer({ setActiveCategory }) {
  const handleNav = (cat) => {
    setActiveCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">🎬 CineVault</div>
          <p className="footer-tagline">Your ultimate destination for premium cinematic entertainment. Stream thousands of movies and live TV channels anytime, anywhere.</p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-column">
            <h3>Explore</h3>
            <button onClick={() => handleNav('all')}>Home</button>
            <button onClick={() => handleNav('movie')}>Movies</button>
            <button onClick={() => handleNav('serial')}>Serials</button>
            <button onClick={() => handleNav('anime')}>Anime</button>
          </div>

          <div className="footer-column">
            <h3>TV Channels</h3>
            <button onClick={() => handleNav('uzbek_tv')}>Uzbek TV</button>
            <button onClick={() => handleNav('sport_tv')}>Sport TV</button>
            <button onClick={() => handleNav('russian_tv')}>Russian TV</button>
          </div>

          <div className="footer-column">
            <h3>Company</h3>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press Kit</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-column">
            <h3>Support</h3>
            <a href="#">Help Center</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 CineVault Streaming Service. All rights reserved.</p>
        <div className="social-links">
          <span><FaMobileScreenButton /> App Store</span>
          <span><FaGooglePlay /> Play Store</span>
        </div>
      </div>
    </footer>
  );
}

function MovieCarousel({ title, movies, onSelect }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left'
        ? scrollLeft - clientWidth * 0.8
        : scrollLeft + clientWidth * 0.8;

      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="movie-carousel-section">
      <div className="carousel-header">
        <h2 className="section-title">{title}</h2>
        <div className="carousel-nav">
          <button className="nav-btn" onClick={() => scroll('left')}><FaChevronLeft /></button>
          <button className="nav-btn" onClick={() => scroll('right')}><FaChevronRight /></button>
        </div>
      </div>
      <div className="carousel-viewport" ref={scrollRef}>
        <div className="carousel-track">
          {movies.map(movie => (
            <div key={movie.id} className="carousel-item">
              <MovieCard movie={movie} onClick={onSelect} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(20);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showPremiumActivated, setShowPremiumActivated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    if (showPremiumActivated) {
      const timer = setTimeout(() => {
        setShowPremiumActivated(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showPremiumActivated]);
  const [dropdownOpen, setDropdownOpen] = useState(true);
  const [profileName, setProfileName] = useState(() => localStorage.getItem('cv_profile_name') || 'Guest User');
  const [profilePicture, setProfilePicture] = useState(() => localStorage.getItem('cv_profile_pic') || '');
  const [isPremium, setIsPremium] = useState(() => JSON.parse(localStorage.getItem('cv_is_premium') || 'false'));
  const inputRef = useRef(null);

  // Filter + sort movies: newest to oldest
  const filteredMovies = useMemo(() => {
    let result = ALL_MOVIES;

    // Category or Genre filter
    if (activeCategory !== 'all') {
      if (typeof activeCategory === 'number') {
        // Genre filter - exclude TV
        result = result.filter((m) => !TV_TYPES.includes(m.type) && m.genre_ids?.includes(activeCategory));
      } else {
        // Specific category filter
        result = result.filter((m) => getContentType(m) === activeCategory);
      }
    } else {
      // Home / All mode - exclude TV from general list
      result = result.filter((m) => !TV_TYPES.includes(m.type));
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((m) =>
        m.title.toLowerCase().includes(q)
      );
    }

    // Sort newest → oldest
    result = [...result].sort((a, b) => {
      const dateA = a.release_date || '0000';
      const dateB = b.release_date || '0000';
      return dateB.localeCompare(dateA);
    });

    return result;
  }, [searchQuery, activeCategory]);

  const topMovies = useMemo(() => {
    // Only rank categorized movies/films, excluding TV channels
    return [...ALL_MOVIES]
      .filter(m => !TV_TYPES.includes(m.type))
      .sort((a, b) => {
        const yearA = a.release_date ? parseInt(a.release_date.split('-')[0]) : 1900;
        const yearB = b.release_date ? parseInt(b.release_date.split('-')[0]) : 1900;
        const scoreA = (yearA - 1900) + (a.vote_average * 1.5);
        const scoreB = (yearB - 1900) + (b.vote_average * 1.5);
        return scoreB - scoreA;
      })
      .slice(0, 5);
  }, []);

  const latestMovies = useMemo(() => {
    return [...ALL_MOVIES]
      .filter(m => m.release_date && !TV_TYPES.includes(m.type))
      .sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
      .slice(0, 15);
  }, []);

  const highestRatedMovies = useMemo(() => {
    return [...ALL_MOVIES]
      .filter(m => !TV_TYPES.includes(m.type))
      .sort((a, b) => b.vote_average - a.vote_average)
      .slice(0, 15);
  }, []);

  const homeTV = useMemo(() => {
    return ALL_MOVIES.filter(m => TV_TYPES.includes(m.type)).slice(0, 15);
  }, []);

  const moviesToShow = filteredMovies.slice(0, visibleCount);
  const hasMore = visibleCount < filteredMovies.length;

  // Reset visible count on filter change
  useEffect(() => {
    setVisibleCount(20);
  }, [searchQuery, activeCategory]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 20);
  };

  const catLabel = getCategoryLabel(activeCategory);
  const isTVCategory = ['uzbek_tv', 'sport_tv', 'russian_tv'].includes(activeCategory);
  const sectionLabel = searchQuery.trim()
    ? `Results for "${searchQuery}"`
    : activeCategory !== 'all'
      ? `${catLabel}`
      : 'Latest Movies';

  const isLockedCategory = activeCategory === 'russian_tv' && !isPremium;
  const tvChannels = isTVCategory ? ALL_MOVIES.filter(m => m.type === activeCategory) : [];

  return (
    <div className="app">
      <aside className={`sidebar-nav ${sidebarOpen ? 'open' : ''}`}>
        <button
          className={`sidebar-item ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
        >
          <span className="sidebar-item-icon"><FaHouse /></span>
          <span className="sidebar-item-label">Home</span>
        </button>

        <div className="sidebar-section-title"><FaRegFolder /> Genres</div>
        {GENRE_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`sidebar-item ${activeCategory === item.id ? 'active' : ''}`}
            onClick={() => { setActiveCategory(item.id); setSearchQuery(''); }}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            <span className="sidebar-item-label">{item.label}</span>
          </button>
        ))}

        <div className="sidebar-section-title"><FaTv /> TV Channels</div>
        {TV_ITEMS.map((item) => (
          <button
            key={item.key}
            className={`sidebar-item ${activeCategory === item.key ? 'active' : ''}`}
            onClick={() => { setActiveCategory(item.key); setSearchQuery(''); }}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            <span className="sidebar-item-label">{item.label}</span>
            {item.premium && !isPremium && <span className="sidebar-lock"><FaLock /></span>}
            {item.premium && isPremium && <span className="sidebar-premium-star"><FaStar /></span>}
          </button>
        ))}
      </aside>

      <div className="main-content-wrapper">
        <header className="header" id="header">
          <div className="header-inner">
            <button className="sidebar-toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)} title="Menu">
              <FaBars />
            </button>
            <div className="logo"><FaFilm color='#7c3aed' /> CineVault</div>
            <div className="search-wrapper">
              <span className="search-icon"><FaMagnifyingGlass /></span>
              <input
                id="search-input"
                className="search-input"
                type="text"
                placeholder="Search movies by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                ref={inputRef}
              />
            </div>
            {(showPremiumActivated || !isPremium) && (
              <button
                className={`header-premium-btn ${isPremium ? 'activated' : ''}`}
                onClick={() => !isPremium && setShowPremiumModal(true)}
              >
                {isPremium ? <><FaCheck /> Premium activated</> : <><FaStar /> Upgrade PREMIUM</>}
              </button>
            )}
            <div className="profile-btn-wrapper">
              <button className="profile-btn" onClick={() => setShowProfile(true)} title="Profile">
                {profilePicture ? (
                  <img src={profilePicture} alt="" className="profile-btn-img" />
                ) : (
                  <span className="profile-btn-icon"><MdPerson /></span>
                )}
              </button>
              {isPremium && <span className="profile-crown-badge"><FaCrown /></span>}
              <div className="profile-hover-tooltip">
                <strong>{profileName}</strong>
                <span>{isPremium ? <><FaStar /> Premium</> : 'Free Plan'}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          {activeCategory === 'all' && !searchQuery.trim() && (
            <>
              <MovieBanner movies={topMovies} onSelect={setSelectedMovie} />
              <MovieCarousel
                title="Latest Releases"
                movies={latestMovies}
                onSelect={setSelectedMovie}
              />
              <MovieCarousel
                title="Highest Rated"
                movies={highestRatedMovies}
                onSelect={setSelectedMovie}
              />
              <MovieCarousel
                title="Live TV Channels"
                movies={homeTV}
                onSelect={setSelectedMovie}
              />
            </>
          )}

          {activeCategory !== 'all' || searchQuery.trim() ? (
            <h2 className="section-title">
              {sectionLabel}
              {!isTVCategory && (
                <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem', marginLeft: '12px' }}>
                  ({filteredMovies.length} titles)
                </span>
              )}
            </h2>
          ) : null}

          {/* Main Content */}
          {isLockedCategory ? (
            <div className="premium-locked-message">
              <span className="locked-icon"><FaLock /></span>
              <h3>Premium Content</h3>
              <p>Russian TV channels are available for Premium members only.</p>
              <button className="profile-premium-btn" onClick={() => setShowPremiumModal(true)}><FaStar /> Go Premium</button>
            </div>
          ) : isTVCategory ? (
            <div className={`tv-channels-grid ${activeCategory === 'sport_tv' ? 'sport-grid' : ''}`}>
              {tvChannels.map(ch =>
                activeCategory === 'sport_tv'
                  ? <SportChannelCard key={ch.id} channel={ch} />
                  : <TVChannelCard key={ch.id} channel={ch} />
              )}
            </div>
          ) : moviesToShow.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><FaFilm /></span>
              <span className="empty-text">No content found. Try a different search or category.</span>
            </div>
          ) : (activeCategory !== 'all' || searchQuery.trim()) ? (
            <>
              <div className="movies-grid" id="movies-grid">
                {moviesToShow.map((movie, i) => (
                  <MovieCard key={movie.id} movie={movie} index={i} onSelect={setSelectedMovie} />
                ))}
              </div>

              {hasMore && (
                <div className="load-more-wrapper">
                  <button className="load-more-btn" onClick={handleLoadMore}>
                    Load More
                  </button>
                </div>
              )}
            </>
          ) : null}
        </main>

        <Footer setActiveCategory={setActiveCategory} />
      </div>

      {/* Modal */}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}

      {/* Profile Modal */}
      {showProfile && (
        <ProfileModal
          onClose={() => setShowProfile(false)}
          profileName={profileName}
          setProfileName={setProfileName}
          profilePicture={profilePicture}
          setProfilePicture={setProfilePicture}
          isPremium={isPremium}
          setIsPremium={setIsPremium}
        />
      )}

      {/* Premium Modal */}
      {showPremiumModal && (
        <PremiumModal
          onClose={() => setShowPremiumModal(false)}
          setIsPremium={setIsPremium}
          setShowPremiumActivated={setShowPremiumActivated}
        />
      )}

      {/* Modals are outside main content for z-index purposes */}

    </div>
  );
}

