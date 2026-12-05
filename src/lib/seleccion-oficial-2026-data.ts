export type Pelicula2026 = {
  slug: string;
  title: string;
  categoryId: string;
  directors: string;
  countries: string;
  year: string;
  duration: string;
  synopsis?: string;
  image?: string;
  poster?: string;
  trailerUrl?: string;
  trailerLabel?: "Tráiler" | "Clip";
  presentedBy?: "Filma Jalisco";
};

export const PREVIEW_FILM_BASE = "/programacion-2026-preview/peliculas";
export const PREVIEW_SELECTION_URL = "/programacion-2026-preview/seleccion-oficial";
export const PUBLIC_FILM_BASE = "/programacion-2026/peliculas";

export const programasPeliculas2026 = [
  { id: "seleccion", title: "Muestra Oficial", href: PREVIEW_SELECTION_URL, categoryIds: ["marejada-nacional", "marejada-internacional"] },
  { id: "la-baja-inspira", title: "La Baja Inspira", href: "/programacion-2026-preview/la-baja-inspira", categoryIds: ["la-baja-inspira"] },
  // Preview: micrositio de FoN; en público, el catálogo de sus películas.
  { id: "frequencies-of-now", title: "Frequencies of Now", href: "/programacion-2026-preview/frequencies-of-now", categoryIds: ["frequencies-of-now"] },
  { id: "animacion", title: "Animación", href: "/programacion-2026-preview/animacion", categoryIds: ["animacion"] },
  { id: "next-wave", title: "The Next Wave — Emerging Filmmakers Panel", href: "/programacion-2026-preview/panel-the-next-wave", categoryIds: ["next-wave"] },
];

// Liberados el 6 de noviembre de 2026: Animación y parte de la Selección oficial.
// La Baja Inspira y The Next Wave, el 19 de noviembre (comentarios de Mafer en el doc).
// Frequencies of Now, pestaña después de La Baja Inspira (Mafer, 26-nov).
export const programasPublicos2026 = programasPeliculas2026
  .filter((programa) => ["animacion", "seleccion", "la-baja-inspira", "frequencies-of-now", "next-wave"].includes(programa.id))
  .map((programa) =>
    // The Next Wave: la pestaña lleva a las proyecciones, no al micrositio del panel (audio de Mafer, 19-nov).
    programa.id === "next-wave"
      ? { ...programa, title: "The Next Wave", href: "/programacion-2026/the-next-wave" }
      : { ...programa, href: programa.href.replace("/programacion-2026-preview", "/programacion-2026") },
  );

// De la Selección oficial solo se liberan estas películas; el resto sigue en el preview.
export const peliculasSeleccionLiberadas2026 = [
  "6-meses-en-el-edificio-rosa-con-azul",
  "hijas-del-bosque",
  "jaripeo",
  "la-peluca",
  "elsinore",
  "love-lessons",
  "nina-roza",
  "we-are-all-strangers",
  "nuisance-bear",
  "i-deserve-a-lover-whose-every-rise-sets-fiery-dooms-raging-across-the-skies",
  "nagi-notes",
  "el-partido",
  "heil-jupiter",
  "los-mariachis-perdidos",
  "los-nuevos",
  "santitos",
  "memorex-rexsexex-y-mas",
  "odisea-nacional",
  "cameron-winter-at-carnegie-hall",
  "sentimental",
  "rehearsals-for-a-revolution",
  "wishful-thinking",
  "the-only-living-pickpocket-in-new-york",
  "tender-loving-care",
];

// Selección Oficial 2026: contenido y materiales proporcionados en el documento.
// https://docs.google.com/document/d/1e56bhRB7ubZZOMVvUfl_ZXcR5tYcK8T77ctQyn6hbRc/edit?tab=t.u81o9exgnzci
// Los materiales pendientes se omiten hasta contar con una fuente confirmada.
export const categorias2026: { id: string; label: string; color: string }[] = [
  {
    "id": "marejada-nacional",
    "label": "Marejada: Muestra de Largometrajes Nacionales",
    "color": "#A3CDD5"
  },
  {
    "id": "marejada-internacional",
    "label": "Marejada: Muestra de Largometrajes Internacionales",
    "color": "#0A1E23"
  },
  {
    "id": "next-wave",
    "label": "The Next Wave",
    "color": "#E5AC82"
  },
  {
    "id": "animacion",
    "label": "Animación",
    "color": "#90A79C"
  },
  {
    "id": "proyecciones-especiales",
    "label": "Proyección especial",
    "color": "#ECE8DF"
  },
  {
    "id": "la-baja-inspira",
    "label": "La Baja Inspira",
    "color": "#BDC957"
  },
  {
    "id": "homenaje",
    "label": "Homenaje a Dolores Heredia",
    "color": "#886D5E"
  },
  {
    "id": "frequencies-of-now",
    "label": "Frequencies of Now",
    "color": "#FF4F5E"
  }
];

export const peliculas2026: Pelicula2026[] = [
  {
    "slug": "albatross",
    "title": "Albatross",
    "categoryId": "next-wave",
    "directors": "Amandine Thomas",
    "countries": "Estados Unidos, México",
    "year": "2026",
    "duration": "14’",
    "synopsis": "María, abrumada por el cuidado de su esposo enfermo, es invitada a una fiesta.",
    "image": "/images/seleccion-oficial-2026/albatross-still.jpg",
    "poster": "/images/seleccion-oficial-2026/albatross-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1m_Q74rB4HyVRvG7FLEHL5d4cpiZMUTVt/view?usp=drive_link"
  },
  {
    "slug": "angeles-fc",
    "title": "Ángeles FC",
    "categoryId": "la-baja-inspira",
    "directors": "Roberto Ortiz",
    "countries": "México",
    "year": "2025",
    "duration": "102’",
    "synopsis": "Cristian es un hombre que, tras dejar el crimen organizado, busca redirigir su vida a través del fútbol, buscando devolver a su comunidad lo que alguna vez les arrebató. Para ello, crea Ángeles Soccer, un equipo donde entrena a niños, niñas y mujeres de diversas edades en un terreno baldío que antes era un foco de delincuencia en Ángeles de Puebla, una de las zonas más peligrosas de Mexicali, en la frontera noroeste de México con Estados Unidos.\n\nLa película sigue la historia de lucha de Cristian y las jugadoras, dentro y fuera de la cancha, mostrando cómo un ex criminal ofrece la posibilidad de generar espacios seguros para las mujeres, niñas y niños de la comunidad que él afectó en su pasado.",
    "image": "/images/seleccion-oficial-2026/angeles-fc-still.jpg",
    "poster": "/images/seleccion-oficial-2026/angeles-fc-poster.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=D6bCphRV1-A"
  },
  {
    "slug": "angels-egg-4k-restoration",
    "title": "Angel's Egg (4K Restoration)",
    "categoryId": "animacion",
    "directors": "Mamoru Oshii",
    "countries": "Japón",
    "year": "1985",
    "duration": "71’",
    "synopsis": "En una ciudad sumergida, una joven continúa cuidando un enorme huevo que sostiene con celo entre sus brazos. Ella cree que es el huevo de un ángel. Un chico con un enorme fusil desciende de un carro peculiar. Está buscando al ave que vio en sus sueños. En una ciudad abandonada, parece haber surgido una leve simpatía entre los dos. Sin embargo, una noche, el chico destruye el huevo de la joven.",
    "image": "/images/seleccion-oficial-2026/angels-egg-4k-restoration-still.jpg",
    "poster": "/images/seleccion-oficial-2026/angels-egg-4k-restoration-poster.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=4X9LM3aTiyY"
  },
  {
    "slug": "azul-la-ultima-semilla",
    "title": "Azul: La última semilla",
    "categoryId": "animacion",
    "presentedBy": "Filma Jalisco",
    "directors": "Aline Romero",
    "countries": "México, España",
    "year": "2026",
    "duration": "9’",
    "synopsis": "Han pasado años desde las últimas lluvias. Las semillas mueren y con ellas, la vida. Los pocos supervivientes emigran al norte buscando agua. Pero Azul, joven guardiana, imagina un futuro diferente. Con su mejor amigo, Tlacu, emprende un peligroso viaje para proteger la última semilla, la única esperanza para la vida que les queda.",
    "image": "/images/seleccion-oficial-2026/azul-la-ultima-semilla-still.jpg",
    "poster": "/images/seleccion-oficial-2026/azul-la-ultima-semilla-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1k_8DYP0EO5R1iM-xwucqU4OqUYvMxcpM/view?usp=drive_link"
  },
  {
    "slug": "azul-vivo",
    "title": "Azul Vivo",
    "categoryId": "la-baja-inspira",
    "directors": "Fernando Castanier",
    "countries": "México",
    "year": "2025",
    "duration": "17’",
    "synopsis": "En las aguas de Baja California Sur, una comunidad pesquera ha encontrado una manera de preservar su oficio mientras transforma la forma en que entiende y maneja lo que obtiene del mar. Azul Vivo acompaña a los pescadores de San Evaristo y explora prácticas de pesca responsable, trazabilidad y técnicas de manejo como el Ikejime, que permiten elevar la calidad del producto desde el momento de la captura hasta su llegada a la cocina. A través de una mirada cinematográfica e íntima, el documental conecta territorio, oficio y alimento para mostrar que la calidad de un producto no comienza en el plato, sino mucho antes: en la forma en que se pesca, se cuida y se respeta su origen.",
    "image": "/images/seleccion-oficial-2026/azul-vivo-still.jpg",
    "poster": "/images/seleccion-oficial-2026/azul-vivo-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1-DM8wyig5bYi_XI2QGwgfoNbwSNUmmNO/view"
  },
  {
    "slug": "baja-viva",
    "title": "BAJA VIVA",
    "categoryId": "la-baja-inspira",
    "directors": "Cristian Cortizo Perez",
    "countries": "México",
    "year": "2026",
    "duration": "42’",
    "synopsis": "Baja California Sur alberga uno de los territorios con mayor biodiversidad del planeta y enfrenta transformaciones que marcarán su futuro. A través de voces que revelan distintas maneras de habitar la península, Baja Viva invita a descubrir su complejidad y a reflexionar sobre la posibilidad de construir un equilibrio entre el desarrollo y la conservación.",
    "image": "/images/seleccion-oficial-2026/baja-viva-still.jpg",
    "poster": "/images/seleccion-oficial-2026/baja-viva-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1cKlU2FcbDqkRDXQFGMa0Ae9Nk11zTt6O/view"
  },
  {
    "slug": "blaise",
    "title": "Blaise",
    "categoryId": "animacion",
    "directors": "Dimitri Planchon, Jean-Paul Guigue",
    "countries": "Francia",
    "year": "2026",
    "duration": "82’",
    "synopsis": "En una familia obsesionada por agradar a los demás, un introvertido adolescente termina involucrado, por pura complacencia, en una improvisada y violenta cruzada revolucionaria.",
    "image": "/images/seleccion-oficial-2026/blaise-still.jpg",
    "poster": "/images/seleccion-oficial-2026/blaise-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1akamxtWBPhQQ52GfhCqz8QBWoxJ8AA_Z/view?usp=drive_link"
  },
  {
    "slug": "cameron-winter-at-carnegie-hall",
    "title": "Cameron Winter At Carnegie Hall",
    "categoryId": "marejada-internacional",
    "directors": "Paul Thomas Anderson",
    "countries": "Estados Unidos",
    "year": "2026",
    "duration": "71’",
    "synopsis": "El 11 de diciembre de 2025, el cantante estadounidense Cameron Winter, vocalista principal de la banda Geese, ofreció un concierto inolvidable en el Carnegie Hall de Nueva York. Un recital íntimo en el que se acompañó a sí mismo al piano de cola Steinway, el espectáculo consolidó el estatus de Winter como un baladista de cabaret y art-pop único en su clase, con su vibrato sublime resonando por todo un recinto famoso por su legendaria acústica. La película del concierto fue filmada y dirigida por Paul Thomas Anderson en formato de 35 mm y 16 mm durante una función en solitario con entradas agotadas.",
    "image": "/images/seleccion-oficial-2026/cameron-winter-at-carnegie-hall-still.jpg"
  },
  {
    "slug": "circo-de-loy",
    "title": "Circo de Loy",
    "categoryId": "next-wave",
    "directors": "Diego Gaxiola",
    "countries": "España, México",
    "year": "2026",
    "duration": "15’",
    "synopsis": "En un precario circo de los Andes, la obsesión de un artista por crear un espectáculo legendario culmina en un acto final que quiebra las reglas de la realidad.",
    "image": "/images/seleccion-oficial-2026/circo-de-loy-still.jpg",
    "poster": "/images/seleccion-oficial-2026/circo-de-loy-poster.jpg"
  },
  {
    "slug": "como-si-la-tierra-se-las-hubiera-tragado",
    "title": "Como si la tierra se las hubiera tragado",
    "categoryId": "next-wave",
    "directors": "Natalia León",
    "countries": "México",
    "year": "2024",
    "duration": "14’",
    "synopsis": "Olivia, una joven que vive en el extranjero, regresa a su ciudad natal, en México, con la esperanza de reconectarse con su pasado. Pero la violencia de la que fue testigo en su infancia no ha disminuido, y este viaje reaviva recuerdos con los que le resulta imposible reconciliarse.",
    "image": "/images/seleccion-oficial-2026/como-si-la-tierra-se-las-hubiera-tragado-still.jpg",
    "poster": "/images/seleccion-oficial-2026/como-si-la-tierra-se-las-hubiera-tragado-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/19iNPehmOPsNvS-N1h0LN1f3JPXD4XfCL/view?usp=drive_link"
  },
  {
    "slug": "dolores",
    "title": "Dolores",
    "categoryId": "animacion",
    "presentedBy": "Filma Jalisco",
    "directors": "Cecilia Andalon",
    "countries": "México",
    "year": "2025",
    "duration": "10’",
    "synopsis": "Dolores solo quiere jugar, huye de un demonio de fuego y accidentalmente cae en una tumba. Ahí conoce a dos siniestros cráneos de cáscara de maíz que quieren que se quede con ellos y un curioso armadillo que intenta sacarla a toda costa.",
    "image": "/images/seleccion-oficial-2026/dolores-still.jpg",
    "poster": "/images/seleccion-oficial-2026/dolores-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/15Vmz_e8Ro0yyjgnZy4oq0ii-EJdC1OKz/view?usp=drive_link"
  },
  {
    "slug": "el-partido",
    "title": "El Partido",
    "categoryId": "marejada-internacional",
    "directors": "Juan Cabral, Santiago Franco",
    "countries": "Argentina",
    "year": "2026",
    "duration": "91’",
    "synopsis": "El partido rememora el mítico encuentro que tuvo lugar entre Inglaterra y Argentina en el Estadio Azteca de la Ciudad de México durante el Mundial de 1986, utilizando imágenes de archivo excepcionales, que incluyen el gol de la “Mano de Dios” de Maradona, para tejer una potente reconstrucción del evento. Esta película va más allá del terreno de juego y recorre más de dos siglos de conflicto entre ambas naciones, desde los primeros enfrentamientos hasta la Guerra de las Malvinas. Replantea el partido como un hito deportivo que es eco de una rivalidad histórica más profunda, un encuentro entre la belleza del fútbol y la sinrazón de la guerra.",
    "image": "/images/seleccion-oficial-2026/el-partido-still.jpg",
    "poster": "/images/seleccion-oficial-2026/el-partido-poster.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=Y5q_fAffnv4"
  },
  {
    "slug": "elsinore",
    "title": "Elsinore",
    "categoryId": "marejada-internacional",
    "directors": "Simon Stone",
    "countries": "Reino Unido, Estados Unidos e Italia",
    "year": "2026",
    "duration": "111’",
    "synopsis": "La historia real, profundamente emotiva e inspiradora de Ian Charleson, un actor de gran talento cuyo mayor reto se convierte en su mayor triunfo. Enfrentando su propia mortalidad con una inquebrantable honestidad, ingenio y gracia, Charleson ofrece una valiente actuación que se convierte en una fuente de sanación e inspiración para aquellos que lo rodean.",
    "image": "/images/seleccion-oficial-2026/elsinore-still.jpg",
    "poster": "/images/seleccion-oficial-2026/elsinore-poster.jpg"
  },
  {
    "slug": "fiesta-en-la-mision",
    "title": "Fiesta en la misión",
    "categoryId": "la-baja-inspira",
    "directors": "Alexandra Hernandez Borja",
    "countries": "México",
    "year": "2025",
    "duration": "38’",
    "synopsis": "La Fiesta en La Misión se lleva a cabo en Baja California desde el año 1979. Esta celebración es el medio principal de transmisión de conocimientos sobre el pasado, tanto distante como inmediato, en donde la participación colectiva, el respeto a la nación y tradiciones vaqueras como el rodeo y los bailes calabaceados, sustentan la memoria y la identidad de la comunidad. El 6 de marzo del 2026, la Fiesta en La Misión fue declarada como Patrimonio Cultural del Estado de Baja California.",
    "image": "/images/seleccion-oficial-2026/fiesta-en-la-mision-still.jpg",
    "poster": "/images/seleccion-oficial-2026/fiesta-en-la-mision-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1xL2iMl0twhhbGOBYLtpWnqRrFlMsnFx2/view"
  },
  {
    "slug": "guardianes-del-golfo-from-sand-to-sea",
    "title": "Guardianes Del Golfo: From Sand to Sea",
    "categoryId": "la-baja-inspira",
    "directors": "Nicolas Diaz-Magaloni",
    "countries": "México",
    "year": "2026",
    "duration": "18’",
    "synopsis": "Guardianes del Golfo acompaña las voces de las comunidades pesqueras de Puerto Libertad y de las comunidades Comca'ac. El corto traza una historia de resistencia contra los megaproyectos fósiles, subrayando la importancia de la cultura, el arraigo territorial y el amor en la resistencia al desarrollo de expansión fósil.",
    "image": "/images/seleccion-oficial-2026/guardianes-del-golfo-from-sand-to-sea-still.jpg",
    "poster": "/images/seleccion-oficial-2026/guardianes-del-golfo-from-sand-to-sea-poster.jpg",
    "trailerUrl": "https://vimeo.com/1222525365"
  },
  {
    "slug": "hasta-pronto",
    "title": "Hasta pronto",
    "categoryId": "animacion",
    "presentedBy": "Filma Jalisco",
    "directors": "Jennifer Skarbnik López",
    "countries": "México",
    "year": "2025",
    "duration": "14’",
    "synopsis": "Un cortometraje animado inspirado en hechos reales. La carta de mi abuelo Ruwen le revela a su hermana menor Haneczka la tragedia que sufrió su familia en un acontecimiento histórico que marcó a la humanidad. La esperanza y el anhelo de reunirse y reconstruir sus vidas, es su mayor fuerza de supervivencia.",
    "image": "/images/seleccion-oficial-2026/hasta-pronto-still.jpg",
    "poster": "/images/seleccion-oficial-2026/hasta-pronto-poster.jpg",
    "trailerUrl": "https://vimeo.com/1077366960?share=copy"
  },
  {
    "slug": "heil-jupiter",
    "title": "Heil Jupiter!",
    "categoryId": "marejada-nacional",
    "directors": "Carlos Reygadas",
    "countries": "México, Polonia, Portugal, Noruega, Suecia",
    "year": "2026",
    "duration": "156’",
    "synopsis": "En medio de olas rompientes y rocas monumentales en una costa lejana, dos parejas jóvenes abren un reino de realidades cambiantes. Sin que ellas lo sepan, una misteriosa entidad observa desde las alturas con un juicio divino. Entre estos espacios existe un mundo en equilibrio al borde de lo moderno y lo primitivo, lo tecnológico y lo rural, lo corpóreo y lo mítico.\n\nEste asombro onírico de Carlos Reygadas es una obra de expresión cinematográfica indómita, espléndida en sus placeres elementales, los cuales coexisten en un profundo y desafiante contraste con su retrato de la brutalidad autoritaria.",
    "image": "/images/seleccion-oficial-2026/heil-jupiter-still.jpg",
    "poster": "/images/seleccion-oficial-2026/heil-jupiter-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/18c-CK4SiHWh6_f3Kz6hWi-2tPZoh4geM/view"
  },
  {
    "slug": "hijas-del-bosque",
    "title": "Hijas del bosque",
    "categoryId": "marejada-nacional",
    "directors": "Otilia Portillo Padua",
    "countries": "México",
    "year": "2026",
    "duration": "95’",
    "synopsis": "Hijas del bosque entrelaza conocimiento generacional y ciencia occidental, lo visible y lo invisible, lo humano y lo no humano. Con destellos de ciencia ficción este documental sigue a Eliseete y Julieta, dos jóvenes biólogas del Estado de México y Oaxaca que mantienen una relación profunda con los hongos. Entre la deforestación y la falta de oportunidades, sus vidas, guiadas por el micelio, reflejan nuevas posibilidades de coexistencia en tiempos de crisis.",
    "image": "/images/seleccion-oficial-2026/hijas-del-bosque-still.jpg",
    "poster": "/images/seleccion-oficial-2026/hijas-del-bosque-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1eIZGAugqs3uEySA_IgIVjYb5eUhcTjHC/view?usp=drive_link"
  },
  {
    "slug": "i-deserve-a-lover-whose-every-rise-sets-fiery-dooms-raging-across-the-skies",
    "title": "I Deserve a Lover Whose Every Rise Sets Fiery Dooms Raging Across the Skies",
    "categoryId": "marejada-internacional",
    "directors": "Mani Haghighi",
    "countries": "Irán",
    "year": "2026",
    "duration": "76’",
    "synopsis": "Ambientada entre Tabriz y Teherán en las semanas previas al conflicto posterior entre Irán, Israel y Estados Unidos tras la Guerra de los Doce Días, esta película sigue a dos artistas iraníes cuyas vidas se han vuelto inseparables de un vasto archivo privado reunido a lo largo de décadas: fotografías, documentos, objetos desechados y rastros de vidas anónimas. En un punto intermedio entre el coleccionismo, la acumulación, la conservación y la obsesión, han creado un museo improvisado de vidas olvidadas, donde trabajadoras sexuales, jóvenes soldados, niños trabajadores y familias comunes emergen a través de álbumes abandonados, pertenencias deterioradas y fragmentos de memoria relegados por la historia.",
    "image": "/images/seleccion-oficial-2026/i-deserve-a-lover-whose-every-rise-sets-fiery-dooms-raging-across-the-skies-still.jpg",
    "poster": "/images/seleccion-oficial-2026/i-deserve-a-lover-whose-every-rise-sets-fiery-dooms-raging-across-the-skies-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1WK1OZxD-yUKGqXQauzk_BZeex263KPbr/view?usp=drive_link"
  },
  {
    "slug": "in-praise-of-shadows",
    "title": "In Praise of Shadows",
    "categoryId": "la-baja-inspira",
    "directors": "Minori Murakami, Zoren Gold",
    "countries": "México",
    "year": "2026",
    "duration": "10’",
    "synopsis": "Vicente y Mari viven tranquilamente en una remota zona montañosa de Baja California Sur, rodeados de sus animales y de un jardín lleno de vida. Su casa está construida con materiales naturales: madera, piedra y barro recolectados de los alrededores. Vicente tardó varios años en construirla con sus propias manos, mientras Mari guiaba el diseño y la distribución de los espacios.\n\nSus días transcurren a un ritmo pausado, y la honesta sencillez de su vida evoca algo cada vez más raro, pero profundamente familiar. In Praise of Shadows es un ensayo visual, un retrato íntimo de una vida en estrecha relación con la naturaleza, donde la gracia, la belleza y el valor de la vida emergen sutilmente de las sombras.",
    "image": "/images/seleccion-oficial-2026/in-praise-of-shadows-still.jpg",
    "poster": "/images/seleccion-oficial-2026/in-praise-of-shadows-poster.jpg",
    "trailerUrl": "https://vimeo.com/1233510155"
  },
  {
    "slug": "iron-boy",
    "title": "Iron Boy",
    "categoryId": "animacion",
    "directors": "Louis Clichy",
    "countries": "Francia, Bélgica",
    "year": "2026",
    "duration": "90’",
    "synopsis": "Obligado a dejar las tareas de la granja tras ponerse un corsé médico, un niño de 11 años transforma su vida al descubrir el deporte, la música y nuevas amistades.",
    "image": "/images/seleccion-oficial-2026/iron-boy-still.jpg"
  },
  {
    "slug": "isme",
    "title": "Isme",
    "categoryId": "next-wave",
    "directors": "Leo Aguirre",
    "countries": "México",
    "year": "2024",
    "duration": "16’",
    "synopsis": "Cuando Isme le roba un collar a una anciana que fallece poco después, su obsesión plantea preguntas sobre el más allá y sobre cómo el karma podría trascender el plano físico.",
    "image": "/images/seleccion-oficial-2026/isme-still.jpg",
    "poster": "/images/seleccion-oficial-2026/isme-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1VgDQAaJygTsoGGsT8RTJfbSCoHR4FTl2/view?usp=drive_link"
  },
  {
    "slug": "jaripeo",
    "title": "Jaripeo",
    "categoryId": "marejada-nacional",
    "directors": "Efraín Mojica, Rebecca Zweig",
    "countries": "México, Estados Unidos",
    "year": "2026",
    "duration": "71’",
    "synopsis": "Cada Navidad en Penjamillo, Michoacán, el jaripeo anual atrae tanto a los habitantes locales como a los migrantes que regresan desde Estados Unidos para celebrar lo que significa ser un vaquero michoacano. El evento evoca nostalgia y refuerza las normas culturales, recordando a la diáspora \"lo que significa ser un hombre\" en la sociedad rural mexicana.\n\nDebajo del espectáculo del jaripeo, se desenvuelve otra narrativa: toques fugaces, miradas cómplices y encuentros secretos en los arbolados detrás de la plaza de toros. Estos momentos revelan una subcultura queer oculta que nace de este mismo entorno. El cineasta Efraín, quien creció entre Penjamillo y Riverside, California, nos guía a través de este mundo, combinando la experiencia personal con una narrativa llena de matices. Mediante una mezcla de metraje en Super-8, recuerdos estilizados y un crudo estilo verité, se cuestiona e interroga al mismo machismo que el jaripeo enaltece.\n\nEn el jaripeo navideño, Efraín conoce a nuestros otros dos protagonistas: Noé, un vaquero macho y codiciado que, aunque ha salido del clóset con algunos miembros de su familia, aún vive mayoritariamente en secreto; y Joseph, una diva extravagante y aficionada de corazón al jaripeo, quien es un pilar muy querido en su comunidad. Acompañamos a Efraín en un viaje para reconocerse a sí mismo, mientras sus interacciones con los demás protagonistas trazan retratos ricos y complejos de la vida de cada uno de ellos.",
    "image": "/images/seleccion-oficial-2026/jaripeo-still.jpg",
    "poster": "/images/seleccion-oficial-2026/jaripeo-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1Ln4kq6qhaI0UIMn8LyWPuqomUppDuERN/view?usp=drive_link"
  },
  {
    "slug": "la-peluca",
    "title": "La peluca",
    "categoryId": "marejada-nacional",
    "directors": "Emiliano Rocha Minter",
    "countries": "México",
    "year": "2026",
    "duration": "65’",
    "synopsis": "Silvestre, un cansado y derrotado director de cine, va de camino a encontrarse con “Ricky”, un posible inversionista interesado en su más reciente guión cinematográfico. Nadie conoce o ha visto al enigmático “Ricky”, pero si hay algo que se sabe de él es que tiene dinero de sobra y una especial afinidad por las artes. De camino, un ranchero de nombre “Silverio” decide darle aventón a su destino, y de paso aprovecha para contarle a Silvestre acerca de su increíble idea para una película de comedia. Silvestre, cansado, le dice que no tiene interés en su historia. Al llegar a la casa de Ricky, un gran festejo que comienza a doblar las líneas entre realidad y ficción hace que Silvestre se confronte con sus decisiones pasadas y cuestione si en verdad tiene lo necesario para ser compararse con los grandes directores de antaño.",
    "image": "/images/seleccion-oficial-2026/la-peluca-still.jpg",
    "poster": "/images/seleccion-oficial-2026/la-peluca-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1X8uAQdFgeQG4FrMNvL2a3Mk4gwNDlyA_/view?usp=drive_link"
  },
  {
    "slug": "la-pena-no-duerme-de-noche",
    "title": "La pena no duerme de noche",
    "categoryId": "next-wave",
    "directors": "Martín André, Josefina Montino",
    "countries": "Chile",
    "year": "2025",
    "duration": "9’",
    "synopsis": "Un hombre se aísla en una casa en medio del bosque junto a su gato. Los fantasmas de su pasado comienzan a atormentarlo, debiendo enfrentar sus miedos y culpas para no ser consumido por la locura.",
    "image": "/images/seleccion-oficial-2026/la-pena-no-duerme-de-noche-still.jpg",
    "poster": "/images/seleccion-oficial-2026/la-pena-no-duerme-de-noche-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1waPTG7fm-SA25pOXY0ChRKJgpZWEYwsS/view?usp=drive_link"
  },
  {
    "slug": "la-ventana-a-la-esperanza",
    "title": "La ventana a la esperanza",
    "categoryId": "la-baja-inspira",
    "directors": "Guillermo Acevedo",
    "countries": "México",
    "year": "2025",
    "duration": "12’",
    "synopsis": "Antes cazadores de las profundidades, hoy guardianes del océano.\n\nLa historia de antiguos pescadores de tiburón que transformaron sus vidas y su legado. Con el imponente telón de fondo del mar, la película se sumerge en la belleza indómita de la vida marina y en el profundo viaje de los hombres que antes le quitaban al océano y hoy luchan por protegerlo.\n\nEsta es su historia. Esta es la segunda oportunidad del mar.",
    "image": "/images/seleccion-oficial-2026/la-ventana-a-la-esperanza-still.jpg",
    "poster": "/images/seleccion-oficial-2026/la-ventana-a-la-esperanza-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1F_1ZFMhS-1VK8FPEj1KDM7DQF3nhxsZ-/view"
  },
  {
    "slug": "la-ventana-a-story-of-baja-california-sur-told-from-the-channel-of-isla-cerralvo",
    "title": "La Ventana: Una Historia de Baja California Sur contada desde el canal de Isla Cerralvo",
    "categoryId": "la-baja-inspira",
    "directors": "Alonso I. Rodríguez de la Parra",
    "countries": "México",
    "year": "2026",
    "duration": "34’",
    "synopsis": "Una expedición por los Dos Mares de Baja California Sur revela un universo marino desbordante de vida: ballenas, tiburones, rayas y depredadores legendarios conviven en uno de los ecosistemas más ricos del planeta. A través de encuentros extraordinarios y testimonios de quienes lo conocen y lo protegen, el documental celebra la belleza del océano y expone las amenazas que ponen en riesgo su futuro, recordándonos que aún estamos a tiempo de cuidarlo.",
    "image": "/images/seleccion-oficial-2026/la-ventana-a-story-of-baja-california-sur-told-from-the-channel-of-isla-cerralvo-still.jpg",
    "poster": "/images/seleccion-oficial-2026/la-ventana-a-story-of-baja-california-sur-told-from-the-channel-of-isla-cerralvo-poster.jpg"
  },
  {
    "slug": "lo-que-queda-de-mi",
    "title": "Lo que queda de mí",
    "categoryId": "animacion",
    "presentedBy": "Filma Jalisco",
    "directors": "Melany Leyva Ruiz",
    "countries": "México",
    "year": "2026",
    "duration": "5.10’",
    "synopsis": "Una criatura sin memoria y una madre que busca a su hijo se unen en un pueblo en ruinas, emprendiendo una búsqueda que revelará la identidad del ser y una dolorosa verdad sobre el olvido.",
    "image": "/images/seleccion-oficial-2026/lo-que-queda-de-mi-still.jpg",
    "poster": "/images/seleccion-oficial-2026/lo-que-queda-de-mi-poster.jpg"
  },
  {
    "slug": "los-mariachis-perdidos",
    "title": "Los Mariachis Perdidos",
    "categoryId": "marejada-nacional",
    "directors": "Francisco Ohem",
    "countries": "México",
    "year": "2026",
    "duration": "80’",
    "synopsis": "Un viaje por los Balcanes en busca de los \"cantantes mexicanos\" de Yugoslavia. Combinando elementos de road movie, material de archivo y ensayo, un viaje en busca de los últimos cantantes de Yu-Méx que oscila entre el humor y la melancolía. A través de una película perdida de Emilio \"el Indio\" Fernández, el documental relata cómo las imágenes y los sonidos migran y se re-imaginan en contextos lejanos.",
    "image": "/images/seleccion-oficial-2026/los-mariachis-perdidos-still.jpg",
    "poster": "/images/seleccion-oficial-2026/los-mariachis-perdidos-poster.jpg"
  },
  {
    "slug": "los-mentirosos",
    "title": "Los mentirosos",
    "categoryId": "next-wave",
    "directors": "Eduardo Braun Costa",
    "countries": "Argentina",
    "year": "2026",
    "duration": "19’",
    "synopsis": "Matías y su hermano menor Jaime quedan a su suerte en un mundo de adultos. Cuando atrapan a Jaime robando, Matías debe convencer a un desconocido para que se haga pasar por su padre.",
    "image": "/images/seleccion-oficial-2026/los-mentirosos-still.jpg",
    "poster": "/images/seleccion-oficial-2026/los-mentirosos-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1CAuFW2vanFuo6iyMH8iEy_Acs4OT-0cu/view?usp=drive_link"
  },
  {
    "slug": "los-nuevos",
    "title": "Los Nuevos",
    "categoryId": "marejada-nacional",
    "directors": "Rodrigo Plá",
    "countries": "México, España",
    "year": "2026",
    "duration": "80’",
    "synopsis": "La contaminación del río obliga a los habitantes del “Carrizo” a dejar sus hogares. Entre los desplazados que llegan a “Miraflores” buscando refugio, se encuentran Tiana y su familia. No todos los lugareños aceptan con agrado a los recién llegados, la desconfianza ante lo diferente y lo desconocido, será como un fantasma que recorra el pueblo. El ambiente está enrarecido incluso entre los niños. Sin embargo, las cosas serán diferentes para Mateo y Tomás. El arribo de la perrita de Tiana al pueblo, abrirá un vínculo inesperado entre la niña y los hermanos, dándoles la oportunidad a los tres de conocerse más allá de los prejuicios.\n\nDurante una fiesta en el pueblo, Tiana reconoce entre los invitados a Guillén, un empresario asociado a los desastres ocurrido en su propio pueblo. A pesar de los intentos por alertar a los vecinos sobre los malos manejos de las autoridades y el empresario, los pobladores, encandilados con las posibilidades de progreso, se niegan a escuchar.\n\nCuando, poco después, el río que recorre el pueblo de Miraflores también amanezca contaminado, para Tiana ya no habrá dudas de que la historia se está repitiendo. Acompañada por Mateo, Tomás y la perrita Nube, emprende el camino río arriba, hacia los terrenos que compró el empresario Guillén. Decididos a detener a los responsables, los cuatro correrán aventuras y peligros en busca de aquello que envenena los ríos.",
    "image": "/images/seleccion-oficial-2026/los-nuevos-still.jpg",
    "poster": "/images/seleccion-oficial-2026/los-nuevos-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1Q_RBpUrbNkk60FS0nTTIU-hRfEsmZ6-o/view"
  },
  {
    "slug": "love-lessons",
    "title": "Love Lessons",
    "categoryId": "marejada-internacional",
    "directors": "Martin Provost",
    "countries": "Francia, Bélgica",
    "year": "2026",
    "duration": "114’",
    "synopsis": "En el centro de esta historia está un profesor a punto de cumplir los 70 años, a quien su esposa abandona la misma noche en que se jubila, obligándolo a poner a prueba en su propia vida las lecciones sobre el amor y la literatura que impartió a sus estudiantes durante décadas.",
    "image": "/images/seleccion-oficial-2026/love-lessons-still.jpg",
    "poster": "/images/seleccion-oficial-2026/love-lessons-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1NBXODI0nYRE3TWuIKwzXQZZV2owWYVBQ/view",
    "trailerLabel": "Clip"
  },
  {
    "slug": "marga-en-el-df",
    "title": "Marga en el DF",
    "categoryId": "next-wave",
    "directors": "Gabriela Ortega",
    "countries": "República Dominicana, México, Estados Unidos",
    "year": "2026",
    "duration": "21’",
    "synopsis": "Tras viajar a la Ciudad de México para sorprender a su esposo, una mujer dominicana embarazada descubre un doloroso secreto matrimonial que la obliga a reconstruir su identidad en solo un fin de semana.",
    "image": "/images/seleccion-oficial-2026/marga-en-el-df-still.jpg",
    "poster": "/images/seleccion-oficial-2026/marga-en-el-df-poster.jpg",
    "trailerUrl": "https://vimeo.com/1164762885"
  },
  {
    "slug": "memorex-rexsexex-y-mas",
    "title": "Memorex + Rexsexex y mas",
    "categoryId": "marejada-nacional",
    "directors": "Rodrigo Guardiola",
    "countries": "México",
    "year": "2026",
    "duration": "182’",
    "synopsis": "Seis Estadios GNP en la Ciudad de México. Más de 380 000 almas. Lo que ocurrió a lo largo de esas seis noches fue mucho más que un récord sin precedentes para el rock mexicano; fue un encuentro histórico e íntimo entre una banda que ha sido la banda sonora de universos enteros y una fanbase multigeneracional más devota que nunca. Esta es la historia de lo que vibró sobre el escenario y de lo que quedó guardado en los corazones de los fans: un desglose sin filtros del magnetismo absoluto, la nostalgia y la vigencia indiscutible de Zoé.",
    "image": "/images/seleccion-oficial-2026/memorex-rexsexex-y-mas-still.jpg",
    "poster": "/images/seleccion-oficial-2026/memorex-rexsexex-y-mas-poster.jpg",
    "trailerUrl": "https://youtu.be/BxWh4K6EtVc?si=IpOJy3MKADqV66VA"
  },
  {
    "slug": "memoria-de-un-cuerpo-desplazado",
    "title": "Memoria de un cuerpo desplazado",
    "categoryId": "next-wave",
    "directors": "Mariana Mendivil",
    "countries": "México",
    "year": "2024",
    "duration": "10’",
    "synopsis": "Ritual en forma de ensayo fílmico que explora, a través del collage, el sentido de destierro al migrar en la primera infancia, como una configuración primigenia del desarraigo del territorio, del entorno familiar, del cuerpo, y la recuperación del origen como un centro simbólico.",
    "image": "/images/seleccion-oficial-2026/memoria-de-un-cuerpo-desplazado-still.jpg",
    "poster": "/images/seleccion-oficial-2026/memoria-de-un-cuerpo-desplazado-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1QIu6-IsgHHNwEKPGkjFsBhU6uTF2hHMY/view?usp=drive_link"
  },
  {
    "slug": "miriam",
    "title": "Miriam",
    "categoryId": "next-wave",
    "directors": "Karla Condado",
    "countries": "México",
    "year": "2026",
    "duration": "20’",
    "synopsis": "A través de esta videocarta, la directora platica con su tía, quien fue víctima de feminicidio años atrás, sobre cómo ha sido para ella crecer con miedo en un país peligroso para las mujeres, tratando de desarrollarse como la única mujer de su familia y sobrellevar el duelo del feminicidio.",
    "image": "/images/seleccion-oficial-2026/miriam-still.jpg",
    "poster": "/images/seleccion-oficial-2026/miriam-poster.jpg"
  },
  {
    "slug": "my-blue-whale-family",
    "title": "My Blue Whale Family",
    "categoryId": "la-baja-inspira",
    "directors": "Hugh Pearson",
    "countries": "México",
    "year": "2025",
    "duration": "55’",
    "synopsis": "La Dra. Diane Gendron ha dedicado su vida al estudio de las ballenas azules en el Golfo de California en México. Ha revelado las vidas secretas de estos misteriosos gigantes como nunca antes; Diane es la Jane Goodall de las ballenas, aunque su historia aún está por contarse. Esta íntima película —narrada enteramente en las propias palabras de Diane— sigue su innovador trabajo, su viaje personal y su inquebrantable compromiso con la protección de su familia de ballenas azules. Ambientada en uno de los mares más ricos del mundo y con impactantes imágenes de delfines, lobos marinos y orcas, este es un poderoso retrato de pasión, sacrificio y la lucha por salvar al animal más grande de la Tierra. Únete a Diane en el impresionante Golfo de California y deja que te cuente su extraordinaria historia.",
    "image": "/images/seleccion-oficial-2026/my-blue-whale-family-still.jpg",
    "poster": "/images/seleccion-oficial-2026/my-blue-whale-family-poster.jpg",
    "trailerUrl": "https://vimeo.com/1103071122"
  },
  {
    "slug": "nagi-notes",
    "title": "Nagi Notes",
    "categoryId": "marejada-internacional",
    "directors": "Kōji Fukada",
    "countries": "Japón",
    "year": "2026",
    "duration": "110’",
    "image": "/images/seleccion-oficial-2026/nagi-notes-still.jpg",
    "synopsis": "Yoriko, una artista que vive en el entorno rural de Nagi, vive atormentada por un viejo amor que no se atreve a llorar. Cuando Yuri, una arquitecta recién separada, viaja desde Tokio para visitar a su amiga y excuñada, ambas mujeres se encuentran en una encrucijada, buscando la manera de dejar ir el pasado y definir sus propias identidades. La breve escapada de Yuri de la ciudad se convierte en una silenciosa confrontación con la pérdida y en una introspección compartida en la bucólica Nagi."
  },
  {
    "slug": "nina-roza",
    "title": "Nina Roza",
    "categoryId": "marejada-internacional",
    "directors": "Geneviève Dulude-De Cells",
    "countries": "Bélgica, Bulgaria, Canadá, Italia",
    "year": "2026",
    "duration": "103’",
    "synopsis": "Un video viral de una artista búlgara de 8 años llama la atención de un importante coleccionista de arte. Mihail es enviado allí, 30 años después de haber dejado su país natal, para evaluar el valor de la obra de la niña y enfrentarse a los fantasmas de su pasado.",
    "image": "/images/seleccion-oficial-2026/nina-roza-still.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1wRa-DX_0K8JT803bnPLpagMKyrO8K6rg/view?usp=drive_link"
  },
  {
    "slug": "nuisance-bear",
    "title": "Nuisance Bear",
    "categoryId": "marejada-internacional",
    "directors": "Jack Weisman, Gabriela Osio Vanden",
    "countries": "Canadá, EEUU, Reino Unido",
    "year": "2026",
    "duration": "89’",
    "synopsis": "Un oso polar se ve obligado a navegar a través de un mundo de turistas, oficiales de vida silvestre y cazadores mientras su antigua migración choca con la vida moderna. Cuando un depredador sagrado es tachado de molestia, deja de estar claro quién pertenece realmente a este paisaje compartido.",
    "image": "/images/seleccion-oficial-2026/nuisance-bear-still.jpg",
    "poster": "/images/seleccion-oficial-2026/nuisance-bear-poster.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=xy0kJ3CliMA"
  },
  {
    "slug": "odisea-nacional",
    "title": "Odisea Nacional",
    "categoryId": "marejada-nacional",
    "directors": "Mariano Rentería",
    "countries": "México",
    "year": "2026",
    "duration": "100’",
    "synopsis": "Un viaje compuesto por micro historias íntimas que exploran la relación profunda entre la arquitectura y la vida cotidiana, revelando experiencias humanas universales como la identidad, la desigualdad, la fe, la naturaleza, el arte y la necesidad de pertenecer. Una experiencia cinematográfica inmersiva sobre cómo los espacios nos moldean como seres humanos y el profundo impacto que tienen en nuestras vidas.",
    "image": "/images/seleccion-oficial-2026/odisea-nacional-still.jpg",
    "poster": "/images/seleccion-oficial-2026/odisea-nacional-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1SkZV3yQ1rt8YYbhQVQ0NB4m--Jw1eqTe/view?usp=drive_link"
  },
  {
    "slug": "oro-rojo",
    "title": "Oro Rojo",
    "categoryId": "la-baja-inspira",
    "directors": "Jesús Salazar",
    "countries": "México",
    "year": "2026",
    "duration": "37’",
    "synopsis": "Héctor Estrada y Axel Sandoval son hijos de generaciones de pescadores del Pacífico Norte de Baja California. A través de sus historias entrelazadas, Oro Rojo se adentra en las comunidades pesqueras durante la apertura de la temporada de langosta, siguiendo el inicio de un ciclo que ha marcado la vida de sus habitantes por generaciones.\n\nMás allá de la captura, la película revela una cultura construida alrededor del mar, donde el conocimiento heredado, el trabajo colectivo y la organización cooperativista sostienen una forma de vida ligada al territorio. En la unión de los pescadores emerge también una manera de entender el aprovechamiento del recurso marino y la responsabilidad de preservarlo para quienes vendrán después.\n\nDesde una mirada íntima y arraigada en la comunidad, Oro Rojo explora la herencia de un oficio, la fuerza de los vínculos familiares y la relación entre identidad, autonomía y sustentabilidad. La película culmina en una reflexión personal sobre lo que significa crecer junto al mar y recibir una historia que comenzó mucho antes de uno mismo.",
    "image": "/images/seleccion-oficial-2026/oro-rojo-still.jpg",
    "poster": "/images/seleccion-oficial-2026/oro-rojo-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1zb9GlZutPiyUwiQiwvNj8iDxb7dw3VJc/view"
  },
  {
    "slug": "para-los-contrincantes",
    "title": "Para los contrincantes",
    "categoryId": "next-wave",
    "directors": "Federico Luis",
    "countries": "México, Chile, Francia, Reino Unido",
    "year": "2026",
    "duration": "15’",
    "synopsis": "En el duro barrio de Tepito, un joven persigue el gran sueño mexicano: convertirse en campeón de boxeo.",
    "image": "/images/seleccion-oficial-2026/para-los-contrincantes-still.jpg",
    "poster": "/images/seleccion-oficial-2026/para-los-contrincantes-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1D-aCZWL1qlnuubJT0GEKQpRCBrvPmuSf/view?usp=drive_link"
  },
  {
    "slug": "rata-canguro-de-san-quintin-100-anos-de-resiliencia",
    "title": "Rata Canguro de San Quintín: 100 años de resiliencia",
    "categoryId": "la-baja-inspira",
    "directors": "Terra Peninsular",
    "countries": "México",
    "year": "2025",
    "duration": "10’",
    "synopsis": "Durante más de una década, la Rata Canguro de San Quintín (Dipodomys gravipes) fue considerada extinta: un pequeño roedor endémico de Baja California que parecía haber desaparecido bajo el avance de la agricultura intensiva en el Valle de San Quintín.\n\nContra todo pronóstico, algunas poblaciones lograron sobrevivir en los últimos fragmentos de hábitat natural que quedan en pie. Rata Canguro de San Quintín: 100 Años de Resiliencia sigue de cerca el trabajo de biólogos, guardaparques y colaboradores de Terra Peninsular, que recorren la región entre tardes de trampeo y monitoreos al amanecer para documentar, proteger y dar visibilidad a esta especie en peligro de extinción. Entre datos científicos, testimonios de campo y el paisaje árido de la península, el documental construye un retrato de resiliencia compartida: la de una especie que se resiste a desaparecer y la de quienes trabajan, muchas veces en silencio, para que eso no ocurra.",
    "image": "/images/seleccion-oficial-2026/rata-canguro-de-san-quintin-100-anos-de-resiliencia-still.jpg",
    "poster": "/images/seleccion-oficial-2026/rata-canguro-de-san-quintin-100-anos-de-resiliencia-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1Kc8xbMGMrqWkttFgprywNtN_zg5aG1Bi/view"
  },
  {
    "slug": "recuerdos-profundos",
    "title": "Recuerdos Profundos",
    "categoryId": "la-baja-inspira",
    "directors": "Rafael Quiroga",
    "countries": "México",
    "year": "2024",
    "duration": "10’",
    "synopsis": "“Deep Memories” es un cautivador documental que se sumerge en el mundo de la fotografía submarina y en su capacidad para despertar una conciencia ambiental. A través de la mirada de un fotógrafo apasionado, la película nos lleva en un viaje que va desde una fascinación personal por el mar hasta una profunda conexión con su conservación.",
    "image": "/images/seleccion-oficial-2026/recuerdos-profundos-still.jpg",
    "poster": "/images/seleccion-oficial-2026/recuerdos-profundos-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1CuWkyhKOk3PCSNRkWZ9izRsYIRtcy2rZ/view"
  },
  {
    "slug": "rehearsals-for-a-revolution",
    "title": "Rehearsals for a Revolution",
    "categoryId": "marejada-internacional",
    "directors": "Pegāh Āhangarāni",
    "countries": "Irán",
    "year": "2026",
    "duration": "95’",
    "synopsis": "A través de cinco retratos de familiares y mentores —cinco expresiones de resistencia—, Pegah Ahangarani esboza la historia de su vida. A partir de archivos personales, videos caseros, grabaciones de protestas callejeras, periódicos y voces registradas, recorre más de 40 años de la historia de Irán. Desde los primeros días de 1979 hasta la guerra que comenzó en 2026, entrelaza memorias íntimas y colectivas para dar forma al retrato de un país marcado por la represión política y por la esperanza constante de una revolución.",
    "image": "/images/seleccion-oficial-2026/rehearsals-for-a-revolution-still.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1asCTCktHpPbtBua4dAScqogkZYD1hUJu/view",
    "trailerLabel": "Clip"
  },
  {
    "slug": "santitos",
    "title": "Santitos",
    "categoryId": "marejada-nacional",
    "directors": "Alejandro Springall",
    "countries": "México",
    "year": "1999",
    "duration": "110’",
    "synopsis": "Esperanza es una joven viuda en Tlacotalpan, Veracruz, que pierde a su única hija de forma repentina. Cuando San Judas Tadeo se le aparece en la estufa de su cocina, ella interpreta el mensaje como una señal de que su hija sigue viva, embarcándose en una odisea que la lleva desde Veracruz hasta los burdeles de Tijuana y Los Ángeles en su búsqueda.",
    "image": "/images/seleccion-oficial-2026/santitos-still.jpg",
    "poster": "/images/seleccion-oficial-2026/santitos-poster.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=d8amXTttUtA"
  },
  {
    "slug": "6-meses-en-el-edificio-rosa-con-azul",
    "title": "Seis meses en el edificio rosa con azul",
    "categoryId": "marejada-nacional",
    "directors": "Bruno Santamaría Razo",
    "countries": "México, Brasil, Dinamarca",
    "year": "2026",
    "duration": "104’",
    "synopsis": "Cuando Bruno cumple 11 años, se enamora de su mejor amigo Vladimir. Esa noche, al padre de Bruno le diagnostican VIH. Tras la noticia, la dinámica familiar empieza a cambiar de forma inesperada, tierna y liberadora.",
    "image": "/images/seleccion-oficial-2026/6-meses-en-el-edificio-rosa-con-azul-still.jpg",
    "poster": "/images/seleccion-oficial-2026/6-meses-en-el-edificio-rosa-con-azul-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/11Q8HlH76B4NOLT52-QpjC-KiTvFsXsFI/view?usp=drive_link"
  },
  {
    "slug": "sentimental",
    "title": "Sentimental",
    "categoryId": "marejada-internacional",
    "directors": "Cesc Gay",
    "countries": "España",
    "year": "2020",
    "duration": "82’",
    "synopsis": "Julio (Javier Cámara) y Ana (Griselda Siciliani) hace más de quince años que están juntos. Forman una pareja que ya no se mira ni se toca, y que ha hecho del combate diario la esencia de su relación. Esta noche Ana ha invitado a casa a sus vecinos del piso de arriba, Salva (Alberto San Juan) y Laura (Belén Cuesta), una pareja más joven que ellos, amable y simpática, pero cuyos “ruidos” se han convertido en una molestia para Julio y Ana... ¿o quizás en un estímulo? Los vecinos les harán una inusual y sorprendente propuesta que convertirá la velada en una experiencia catártica para el matrimonio... Adaptación cinematográfica de 'Los vecinos de arriba', la obra teatral debut de Cesc Gay.",
    "image": "/images/seleccion-oficial-2026/sentimental-still.jpg",
    "poster": "/images/seleccion-oficial-2026/sentimental-poster.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=a_cya2Q5n6w"
  },
  {
    "slug": "surgencia",
    "title": "Surgencia",
    "categoryId": "la-baja-inspira",
    "directors": "Alejandro Montalvo",
    "countries": "México",
    "year": "2024",
    "duration": "77’",
    "synopsis": "El reconocido vitivinicultor Hugo D’Acosta y el célebre chef Benito Molina emprenden un viaje a lo largo de la península de Baja California, una de las regiones más singulares de México. Desde los viñedos del Valle de Guadalupe hasta los oasis de San Ignacio, recorren un territorio donde la naturaleza imponente y la huella del ser humano conviven en un frágil equilibrio. A través de paisajes agrestes, costas indómitas y comunidades que han moldeado su identidad en torno al mar y la tierra, Surgencia revela las cicatrices de un territorio transformado por el tiempo y la intervención humana. Esta travesía es, a la vez, una exploración personal y una carta de amor a Baja California, escrita por dos figuras que han dejado una marca profunda e irreversible en su cultura gastronómica y enológica. Esta travesía es una carta de amor a Baja California, escrita por dos figuras que han dejado una marca profunda e irreversible en su cultura gastronómica y enológica.",
    "image": "/images/seleccion-oficial-2026/surgencia-still.jpg",
    "poster": "/images/seleccion-oficial-2026/surgencia-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1Y7_t5eCQxlg8MuDUXJXqQNRildnew2n-/view"
  },
  {
    "slug": "taje",
    "title": "Tajé",
    "categoryId": "la-baja-inspira",
    "directors": "Ángel Linares",
    "countries": "México",
    "year": "2026",
    "duration": "24’",
    "synopsis": "Un grupo de guías de cazadores del Ejido Alfredo V. Bonfil se interna en el desierto sudcaliforniano de México para monitorear borregos cimarrones. Lo que inicia como una actividad técnica se convierte en un viaje de contemplación, búsqueda y conexión con un territorio y un animal casi místico. Al seguirlos, descubrimos un oficio poco conocido y a los protagonistas de un controvertido modelo de conservación que ha recuperado las poblaciones de esta emblemática especie.",
    "image": "/images/seleccion-oficial-2026/taje-still.jpg",
    "poster": "/images/seleccion-oficial-2026/taje-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1M-1YzH5urPNjRGp-pAQpgZnHm0GU31nr/view"
  },
  {
    "slug": "the-only-living-pickpocket-in-new-york",
    "title": "The Only Living Pickpocket in New York",
    "categoryId": "marejada-internacional",
    "directors": "Noah Segan",
    "countries": "Estados Unidos",
    "year": "2026",
    "duration": "88’",
    "synopsis": "Harry es un estafador de la vieja escuela. Como clásico neoyorquino nato, se abre paso por la vida untando manos con dinero en efectivo y confiando en su ingenio y sus contactos. Pero los tiempos están cambiando para Harry. Su botín diario como carterista ya no son billetes verdes ni relojes de pulsera, sino tarjetas de crédito y teléfonos celulares. Y, una noche desafortunada, criptomonedas y una pistola.\nThe Only Living Pickpocket in New York es un retrato nostálgico de un delincuente de poca monta que intenta abrirse camino en el mundo digitalmente conectado de hoy. La metrópolis moderna del guionista y director Noah Segan cobra impulso gracias a los vestigios de una época pasada, con una acción a ras de calle que resplandece de la mano de un elenco estupendo, encabezado por la excepcional interpretación de John Turturro como Harry.",
    "image": "/images/seleccion-oficial-2026/the-only-living-pickpocket-in-new-york-still.jpg",
    "poster": "/images/seleccion-oficial-2026/the-only-living-pickpocket-in-new-york-poster.jpg"
  },
  {
    "slug": "teatro-secreto",
    "title": "Teatro secreto",
    "categoryId": "animacion",
    "presentedBy": "Filma Jalisco",
    "directors": "Diego Martínez Gutiérrez",
    "countries": "México",
    "year": "2025",
    "duration": "13’",
    "synopsis": "Una mujer ofrece un mechón de pelo a su mágico teatro de marionetas. Ella gira el mango de la manivela, y éste le da un regalo, el artefacto la absorbe en una actuación de títeres e insectos donde su presencia iluminará la vida.",
    "image": "/images/seleccion-oficial-2026/teatro-secreto-still.jpg",
    "poster": "/images/seleccion-oficial-2026/teatro-secreto-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1S6bx2grmBpfANtDDRAKv3d2rHXKskCIw/view?usp=drive_link"
  },
  {
    "slug": "tender-loving-care",
    "title": "Tender Loving Care",
    "categoryId": "marejada-internacional",
    "directors": "Mike Leigh",
    "countries": "Reino Unido, Estados Unidos",
    "year": "2026",
    "duration": "107’",
    "synopsis": "Amy es una trabajadora social que atiende a jóvenes en hogares de acogida. Acaba de terminar con su novio de toda la vida, quien regresó con su esposa y su hijo pequeño. Se muda con su mejor amiga, Rosie, que trabaja en servicios sociales para adultos mayores. Amy ya había vivido con Rosie en su departamento hace algunos años y ambas están encantadas de volver a estar juntas. Birdie y Geoc son los padres jubilados de Amy y viven en un cómodo departamento en la planta baja. Ambos solían trabajar para el ayuntamiento local: ella en recursos humanos y él en administración. Amy los visita con regularidad y mantienen una relación muy cariñosa. Al principio evita contarles que su pareja la dejó, pero animada por Rosie termina confesándolo y ellos, a quienes nunca les cayó bien, se alegran muchísimo. Le tienen mucho cariño a Rosie y siempre les da gusto verla; además, se entusiasman al saber que empezó a salir con un bombero. Birdie, Amy y Rosie regresan a casa tras una noche de chicas en el pub y encuentran a Geoc sufriendo lapsos espasmódicos.\nUn médico acude a revisarlo y le dice a Birdie que podrían ser los primeros signos de demencia. Geoc guarda cama. Cuando Amy y Rosie lo visitan a él y a Birdie, él se anima un poco y todos cantan juntos. Tras haber dejado de lado las citas por el momento, Amy pasa una velada tranquila en el departamento mientras Rosie sale a encontrarse con su bombero. Para su gran enojo, él la deja plantada. Geoc comienza a apagarse poco a poco, y Birdie y Amy pasan momentos muy valiosos junto a su cama, recordando tiempos pasados más felices. Un hombre mayor —a quien, al inicio de la película, Rosie había visitado en el hospital e intentado mantener a salvo— permanece sentado solo en el umbral de una puerta, en una concurrida calle de Londres.",
    "image": "/images/seleccion-oficial-2026/tender-loving-care-still.jpg",
    "poster": "/images/seleccion-oficial-2026/tender-loving-care-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1ObilXwRbAK5ZUrl2ESdknAa1sS4hi41q/view"
  },
  {
    "slug": "tierra",
    "title": "Tierra",
    "categoryId": "la-baja-inspira",
    "directors": "José Fernando Altieri",
    "countries": "México",
    "year": "2025",
    "duration": "13’",
    "synopsis": "*Tierra* es un encuentro con Noel Cota, ceramista que encuentra en el barro una forma de aproximarse a la creación y a Dios. En sus manos, la materia se convierte en el espacio donde una intuición puede hacerse forma y presencia: una idea que todavía no existe plenamente se manifiesta en el mundo a través del trabajo, la atención y la materia.\n\nPara Noel, ese proceso de hacer visible aquello que nace en la consciencia es lo que convierte a una persona en artista. Crear no es solamente producir un objeto, sino participar de un acto de manifestación: llevar algo invisible hacia lo concreto y hacerlo existir en el presente. A través de su mirada sobre el barro, Tierra explora la relación entre creación, consciencia, intuición y trascendencia. Pero también es una reflexión personal. Al acompañar a Noel en su proceso creativo, el documental encuentra un espejo para la propia búsqueda del director como creador independiente: la necesidad de descubrir sentido en el acto de hacer, de confiar en una intuición y de convertir una visión interior en algo que pueda existir, ser contemplado y compartido con otros.",
    "image": "/images/seleccion-oficial-2026/tierra-still.jpg",
    "poster": "/images/seleccion-oficial-2026/tierra-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1dpmpNQ8IwClZQBzw084X0R37O4uh2k0c/view"
  },
  {
    "slug": "we-are-aliens",
    "title": "We are aliens",
    "categoryId": "animacion",
    "directors": "Kohei Kadowaki",
    "countries": "Japón",
    "year": "2026",
    "duration": "117’",
    "synopsis": "\"Oye, ¿qué pasaría si te dijera que soy un extraterrestre?\". En un pequeño pueblo japonés, la silenciosa traición de un niño ordinario pone en marcha algo que se pasará el resto de su vida intentando olvidar.",
    "image": "/images/seleccion-oficial-2026/we-are-aliens-still.jpg",
    "poster": "/images/seleccion-oficial-2026/we-are-aliens-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1nsRBjazSbtsRhgMlp4Oqvi3F34fc3tNU/view?usp=drive_link"
  },
  {
    "slug": "we-are-all-strangers",
    "title": "We Are All Strangers",
    "categoryId": "marejada-internacional",
    "directors": "Anthony Chen",
    "countries": "Singapur",
    "year": "2026",
    "duration": "157’",
    "synopsis": "En la bulliciosa Singapur contemporánea, Junyang, de 21 años, disfruta de la despreocupación de la juventud mientras su padre lucha por mantener a flote su modesta vida. Cuando la relación de Junyang con su novia da un giro inesperado que les cambia la vida, la joven pareja se ve obligada a afrontar las realidades de la adultez mucho antes de lo previsto. Al mismo tiempo, una mujer exuberante irrumpe en la vida y el corazón de su padre, transformando silenciosamente el frágil equilibrio entre padre e hijo. Mientras ambas generaciones se enfrentan al amor, la pérdida y la responsabilidad, deben redefinir el significado de la familia y aprender a convivir con los lazos imperfectos entre la familia en la que nacieron y la que ahora eligen amar.",
    "image": "/images/seleccion-oficial-2026/we-are-all-strangers-still.jpg",
    "poster": "/images/seleccion-oficial-2026/we-are-all-strangers-poster.jpg",
    "trailerUrl": "https://drive.google.com/file/d/1Z18PqPKYCFRWWg54nQ2p5uZ1_gvWmmMC/view?usp=drive_link",
    "trailerLabel": "Clip"
  },
  {
    "slug": "wishful-thinking",
    "title": "Wishful Thinking",
    "categoryId": "marejada-internacional",
    "directors": "Graham Parkes",
    "countries": "Estados Unidos",
    "year": "2026",
    "duration": "90’",
    "synopsis": "Wishful Thinking sigue a Julia, una ambiciosa diseñadora de videojuegos, y a Charlie, un músico que lucha por salir adelante, quienes ya no saben cómo reparar su volátil relación. Tras asistir a un seminario de terapia de pareja dirigido por unos misteriosos sanadores gemelos, descubren que los altibajos de su relación tienen efectos sobrenaturales en el mundo que los rodea. Con terremotos, la bolsa de valores y naciones enteras en riesgo, Charlie y Julia deberán afrontar si su apasionado amor puede sobrevivir en medio de tanto caos.",
    "image": "/images/seleccion-oficial-2026/wishful-thinking-still.jpg"
  },
  {
    "slug": "afilo-mi-gillete",
    "title": "Afilo mi Gillete",
    "categoryId": "frequencies-of-now",
    "directors": "Ignacio Jaunsolo, Juan Meza",
    "countries": "Uruguay",
    "year": "2026",
    "duration": "89’",
    "synopsis": "“Los Tontos son un momento destinado a permanecer.”\n– Rosana Malaneschii\nEn noviembre de 2022, en la Sala Zitarrosa, El Gavilán impulsa un concierto homenaje a Los Tontos, la banda más irreverente del rock uruguayo de los años 80. Lo que comienza como un tributo se transforma en una empresa improbable: retomar un vínculo musical detenido durante más de tres décadas. Desde distintos países, Trevor Podargo (batería) y Calvin Rodríguez (guitarra) reconstruyen esa conexión, atravesada por la distancia y marcada por la ausencia de Renzo Teflón (bajo y voz), fallecido en 2018. Lejos de la nostalgia, Afilo mi Gillette sigue el pulso de un vínculo que sobrevive al tiempo y explora el fenómeno Los Tontos: un grupo que, en los años posteriores a la dictadura, eligió la ironía, el humor y el absurdo como formas de denuncia y resistencia. Construido a partir de entrevistas, material de archivo inédito y un trabajo de búsqueda, restauración y puesta en valor, el documental no solo revisita el legado de esta banda mítica, sino que lo acerca a nuevas generaciones.\nProyectado sobre el escenario, Renzo Teflón reaparece con sus clásicos lentes oscuros y su sonrisa intacta, como si mirara desde otro tiempo. Trevor y Calvin reconstruyen el espíritu de la banda a través del recuerdo. Una despedida, una redención, y la certeza de que lo que alguna vez incomodó... nunca dejó de resonar.",
    "image": "/images/seleccion-oficial-2026/afilo-mi-gillete-still.jpg",
    "poster": "/images/seleccion-oficial-2026/afilo-mi-gillete-poster.jpg",
    "trailerUrl": "https://youtu.be/QM4KtxEI0jU?si=ZlqCooPHL3GhnvhD"
  },
  {
    "slug": "ingrito",
    "title": "Ingrito",
    "categoryId": "frequencies-of-now",
    "directors": "Alejandro Tavares",
    "countries": "México",
    "year": "2024",
    "duration": "25’",
    "synopsis": "Un documental en el que a través de fragmentos de un concierto en vivo y testimonios de gente muy cercana a la banda conocemos un poco más de sus integrantes, experiencias compartidas, su acontecer diario, cómo son cada uno de ellos, etc.",
    "image": "/images/seleccion-oficial-2026/ingrito-still.jpg",
    "poster": "/images/seleccion-oficial-2026/ingrito-poster.jpg",
    "trailerUrl": "https://youtu.be/NdQdsj5CxFg?si=KlFCDQPqsch13wQQ"
  },
  {
    "slug": "la-cifra",
    "title": "La Cifra",
    "categoryId": "frequencies-of-now",
    "directors": "Juan Gordon",
    "countries": "Colombia",
    "year": "2019",
    "duration": "6’",
    "synopsis": "El cruce entre el spoken Word y las matemáticas supremas en medio de la tumultuosa Bogotá. Así se desarrolla este “Circulo” que muestra en paralelo la belleza de la poesía callejera y el misticismo del Rap, TSH hace una oda al cero como la base de la creación, como un lugar más allá de un número donde todas las cosas pueden suceder y todos los ciclos inician otra vez.",
    "image": "/images/seleccion-oficial-2026/la-cifra-still.jpg",
    "poster": "/images/seleccion-oficial-2026/la-cifra-poster.jpg"
  },
  {
    "slug": "la-mamuncia",
    "title": "La Mamuncia",
    "categoryId": "frequencies-of-now",
    "directors": "Juan Fernando Uribe",
    "countries": "Colombia",
    "year": "2022",
    "duration": "12’",
    "synopsis": "Desde Cali, la voz de Nidia Góngora, una apacible timbiquireña, desata un arrullo musical que cautiva al mundo. Fusionando la vitalidad de la ciudad con la riqueza de Timbiquí, Nidia, embajadora de tradiciones, llena el planeta con su esencia cultural, creando un eco vibrante desde el corazón de la metrópoli.",
    "image": "/images/seleccion-oficial-2026/la-mamuncia-still.jpg",
    "poster": "/images/seleccion-oficial-2026/la-mamuncia-poster.jpg",
    "trailerUrl": "https://youtu.be/48ehzYIBwJY?si=UduXpeBHeimk3d85"
  },
  {
    "slug": "mbalax",
    "title": "Mbalax",
    "categoryId": "frequencies-of-now",
    "directors": "Javier López, Javier Montijano",
    "countries": "España, Senegal",
    "year": "2025",
    "duration": "28’",
    "synopsis": "Al ver que el mundo está cambiando, el cantautor español Javier Montijano se pregunta si el mbalax, la música tradicional de Senegal, sigue existiendo o si, por el contrario, las máquinas se han apoderado de la escena musical de África Occidental. Aquello que creemos que siempre estará ahí puede cambiar.\nUn viaje musical a Senegal para experimentar el presente, sumergirse en el pasado y dejarse llevar por lo que depare el futuro.",
    "image": "/images/seleccion-oficial-2026/mbalax-still.jpg",
    "poster": "/images/seleccion-oficial-2026/mbalax-poster.jpg",
    "trailerUrl": "https://youtu.be/w2Qrfu647_4?si=Wf_dbue3gfQ8-VVa"
  },
  {
    "slug": "nara",
    "title": "Nara",
    "categoryId": "frequencies-of-now",
    "directors": "Mikhail Borisov",
    "countries": "Federación Rusa",
    "year": "2026",
    "duration": "7’",
    "synopsis": "Una sesión de improvisación musical grabada sobre las ruinas de una base militar soviética. ¿Habrá sido realmente en vano todo el arduo trabajo de los científicos? Ahora, todos los sistemas de ingeniería y las estaciones de radar no sirven más que para escuchar ecos.",
    "image": "/images/seleccion-oficial-2026/nara-still.jpg",
    "poster": "/images/seleccion-oficial-2026/nara-poster.jpg",
    "trailerUrl": "https://youtu.be/zkzAmPlaeuk"
  },
  {
    "slug": "panico",
    "title": "PANICO",
    "categoryId": "frequencies-of-now",
    "directors": "Jorge Catoni, Renata Valencia",
    "countries": "Chile",
    "year": "2026",
    "duration": "100’",
    "synopsis": "PANICO, una banda franco-chilena, fue una fuerza clave en la escena musical independiente de Chile durante la década de los noventa. Formada por Eduardo Henríquez —quien partió al exilio (Toronto, Tokio y París) junto con su familia huyendo de la dictadura— y Caroline Chaspoul, ambos se conocieron en Francia durante su adolescencia y comenzaron a hacer música juntos. Más tarde se mudaron a Chile tras el fin de la dictadura, en un periodo de intensa efervescencia artística. Destacándose por su enfoque vanguardista, creatividad, espíritu innovador y ética DIY (hazlo tú mismo), PANICO trazó un camino único que los llevó de regreso a Francia. En el trayecto, establecieron vínculos singulares con la banda escocesa Franz Ferdinand. Su trayectoria estuvo marcada por la disidencia, la libertad de expresión, el autosabotaje y los malentendidos.",
    "image": "/images/seleccion-oficial-2026/panico-still.jpg",
    "poster": "/images/seleccion-oficial-2026/panico-poster.jpg",
    "trailerUrl": "https://vimeo.com/1212729765/940246014c?fl=pl&fe=vl"
  },
  {
    "slug": "quijada-de-arbol",
    "title": "Quijada de árbol",
    "categoryId": "frequencies-of-now",
    "directors": "Diana Valencia",
    "countries": "México",
    "year": "2024",
    "duration": "10’",
    "synopsis": "Quijada de Árbol: Instrumento de percusión fabricado en madera que asemeja el sonido de la quijada de burro, mula o caballo. Un retrato que explora la mente curiosa de Germán, un laudero originario de Cosoleacaque, Veracruz, México. Su pasión por la madera lo lleva a desentrañar los misterios de la creación de instrumentos musicales, los cuales no solo transforman la música, sino que también revelan la riqueza cultural y la tradición artesanal de su tierra. Este documental despliega el fascinante proceso de creación de este innovador instrumento de percusión, la Quijada de Árbol, y su introducción en el vibrante mundo del son jarocho-",
    "image": "/images/seleccion-oficial-2026/quijada-de-arbol-still.jpg",
    "poster": "/images/seleccion-oficial-2026/quijada-de-arbol-poster.jpg"
  },
  {
    "slug": "recibamos-con-un-aplauso-a-los-robots",
    "title": "Recibamos con un aplauso a los robots",
    "categoryId": "frequencies-of-now",
    "directors": "Cinthya Chavez",
    "countries": "México",
    "year": "2026",
    "duration": "18’",
    "synopsis": "Tras lanzar su canción \"Let's Give It Up for the Robots\" (Recibamos con un aplauso a los robots), el músico Alan Molina es vetado de todas las plataformas de streaming debido a una falla de coincidencia del algoritmo, lo que desata una inesperada batalla por la creatividad humana en la era de la inteligencia artificial.",
    "image": "/images/seleccion-oficial-2026/recibamos-con-un-aplauso-a-los-robots-still.jpg",
    "poster": "/images/seleccion-oficial-2026/recibamos-con-un-aplauso-a-los-robots-poster.jpg",
    "trailerUrl": "https://youtu.be/S90DasaWhvM?si=Z7Tvg2RsGYdsr4wP"
  },
  {
    "slug": "weird-and-wired",
    "title": "Weird and Wired",
    "categoryId": "frequencies-of-now",
    "directors": "Eliza Swanson Cooney",
    "countries": "Reino Unido",
    "year": "2026",
    "duration": "12’",
    "synopsis": "Una película musical experimental que documenta el concierto punk autogestivo (DIY) \"Weird and Wired\", con sede en Glasgow. Grabada a lo largo de una sola noche, la cinta captura la atmósfera y la energía de Weird and Wired, e incluye entrevistas, presentaciones en vivo y material de archivo de organizadores y músicos.",
    "image": "/images/seleccion-oficial-2026/weird-and-wired-still.jpg",
    "poster": "/images/seleccion-oficial-2026/weird-and-wired-poster.jpg"
  }
];

// El preview de Selección Oficial muestra únicamente las dos secciones de Marejada.
export const categoriasSeleccion2026 = categorias2026.filter((category) =>
  category.id === "marejada-nacional" || category.id === "marejada-internacional",
);

export const peliculasSeleccion2026 = peliculas2026.filter((film) =>
  categoriasSeleccion2026.some((category) => category.id === film.categoryId),
);

export const peliculasPublicas2026 = peliculas2026.filter((film) =>
  programasPublicos2026.some((programa) => programa.categoryIds.includes(film.categoryId)) &&
  (!categoriasSeleccion2026.some((category) => category.id === film.categoryId) || peliculasSeleccionLiberadas2026.includes(film.slug)),
);

export function getProgramaPelicula2026(film: Pelicula2026) {
  return programasPeliculas2026.find((programa) => programa.categoryIds.includes(film.categoryId));
}
