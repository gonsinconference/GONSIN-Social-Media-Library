"use strict";

(() => {
  const release = new URL(document.currentScript?.src || document.baseURI).searchParams.get("v");
  const strings = {
    homeTitle: ["GONSIN Social Media Library", "Biblioteca de redes sociales de GONSIN"],
    spanishTitle: ["Social media in Spanish | GONSIN", "Redes sociales en español | GONSIN"],
    frenchTitle: ["Social media in French | GONSIN", "Redes sociales en francés | GONSIN"],
    guideTitle: ["User Guide | GONSIN Social Media Library", "Guía de uso | Biblioteca de redes sociales de GONSIN"],
    ipTitle: ["IP Creator Hub | GONSIN", "IP Creator Hub | GONSIN"],
    skip: ["Skip to the library", "Saltar a la biblioteca"],
    brand: ["Media Library", "Biblioteca de medios"],
    home: ["Library", "Biblioteca"],
    nav: ["Main navigation", "Navegación principal"],
    highlightsNav: ["Highlights", "Destacados"],
    officialLibrary: ["Official Library", "Biblioteca oficial"],
    officialLibraryIntro: ["Posts from GONSIN’s brand channels", "Publicaciones de los canales oficiales de GONSIN"],
    ipMenuIntro: ["Posts from personal accounts", "Publicaciones de cuentas personales"],
    ipEyebrow: ["Personal accounts", "Cuentas personales"],
    ipIntro: ["Personal perspectives on conference technology, projects and events.",
      "Perspectivas personales sobre tecnología para conferencias, proyectos y eventos."],
    ipProfiles: ["Social profiles", "Perfiles sociales"],
    ipProfile: [name => name + " profile (new tab)", name => "Perfil de " + name + " (nueva pestaña)"],
    ipFeatured: ["Featured post", "Publicación destacada"],
    ipBrowse: ["Browse IP posts", "Explorar publicaciones"],
    ipSearch: ["Search titles or keywords", "Buscar por título o palabra clave"],
    ipAllPosts: ["All posts", "Todas las publicaciones"],
    ipDate: ["Date", "Fecha"],
    ipAllDates: ["All dates", "Todas las fechas"],
    ipAllPlatforms: ["All platforms", "Todas las redes"],
    ipShare: ["Share page", "Compartir página"],
    ipCopied: ["IP Creator Hub link copied.", "Enlace a IP Creator Hub copiado."],
    guideNav: ["User guide", "Guía de uso"],
    guideHeading: ["How to use the library", "Cómo usar la biblioteca"],
    guideIntro: ["Find official GONSIN resources and creator posts, share links and download a customized Excel list.",
      "Encuentra recursos oficiales de GONSIN y publicaciones de sus creadores, comparte enlaces y descarga una lista de Excel a tu medida."],
    guideBack: ["Back to the library", "Volver a la biblioteca"],
    guideSkip: ["Skip to the user guide", "Saltar a la guía de uso"],
    guideShare: ["Share guide", "Compartir guía"],
    guideCopied: ["Guide link copied.", "Enlace de la guía copiado."],
    guideSteps: ["Guide steps", "Pasos de la guía"],
    guideStepLanguage: ["Choose a language", "Elegir el idioma"],
    guideStepSearch: ["Search and filter", "Buscar y filtrar"],
    guideStepShare: ["Open and share", "Abrir y compartir"],
    guideIpEntry: ["Open the Library menu in the header and choose IP Creator Hub to see posts from GONSIN creator accounts.",
      "En el encabezado, abre el menú Biblioteca y selecciona IP Creator Hub para ver las publicaciones de los creadores de GONSIN."],
    guideIpFeatured: ["Select the featured post to open its details, or use the Social profiles icons to visit the LinkedIn, Facebook and YouTube profiles.",
      "Abre la publicación destacada para ver sus detalles, o usa los iconos de Perfiles sociales para visitar los perfiles de LinkedIn, Facebook y YouTube."],
    guideIpBrowse: ["In Browse IP posts, type a keyword or select one on a card. Filter by month, platform or post type. Select a platform to open the original post, or use the link icon to copy the card’s link.",
      "En Explorar publicaciones, escribe una palabra clave o selecciona una en la tarjeta. Filtra por mes, plataforma o tipo. Selecciona una plataforma para abrir la publicación original o usa el icono de enlace para copiar el enlace de la tarjeta."],
    guideIpExcel: ["Select Download Excel to export IP posts by date range, post type and link type.",
      "Selecciona Descargar Excel para exportar publicaciones por intervalo de fechas, tipo de publicación y tipo de enlace."],
    guideIpOpen: ["Open IP Creator Hub",
      "Abrir IP Creator Hub"],
    guideLanguageDirect: ["Open Spanish social media or French social media from the library header to browse posts in that language.",
      "En el encabezado de la biblioteca, selecciona Redes en español o Redes en francés para ver publicaciones en ese idioma."],
    guideLanguageMenu: ["The language menu changes the interface and this guide. When a library page offers to open a language section, you can go there or keep browsing.",
      "El menú de idioma cambia la interfaz y esta guía. Cuando aparezca una invitación en la biblioteca, podrás entrar a la sección correspondiente o seguir explorando."],
    guideLanguageBack: ["From either section, select “Back to English library” at the top of the page.",
      "En cualquiera de las dos secciones, selecciona «Volver a la biblioteca en inglés» en la parte superior de la página."],
    guideLanguageAlt: ["Spanish and French section links and the open language menu",
      "Enlaces a las secciones en español y francés con el menú de idioma abierto"],
    guideSearchQuery: ["In Browse the library, enter a title, product model or keyword such as Paperless conferencing.",
      "En Explorar la biblioteca, escribe un título, un modelo de producto o una palabra clave como Conferencias sin papel."],
    guideSearchTags: ["Each card shows 3–5 keywords. Select a keyword to find posts on the same topic.",
      "Cada tarjeta muestra de 3 a 5 palabras clave. Selecciona una para encontrar publicaciones sobre el mismo tema."],
    guideSearchFilters: ["Combine keywords with the year, platform and category filters. Select Clear filters to start over.",
      "Combina las palabras clave con los filtros de año, plataforma y categoría. Selecciona Borrar filtros para empezar de nuevo."],
    guideSearchHighlights: ["Open the Newsletter or Case Studies highlight to jump to its category.",
      "Abre el destacado de Boletín o Casos de éxito para ir a la categoría correspondiente."],
    guideSearchAlt: ["Paperless conferencing in the search field and as a keyword on a matching post",
      "Conferencias sin papel en el buscador y como palabra clave en una de las publicaciones encontradas"],
    guideShareOriginal: ["Select a post title to see its details. Select a keyword in the details to search again, or choose a platform to open the original post or file.",
      "Selecciona el título de una publicación para ver los detalles. Elige una palabra clave para volver a buscar o una plataforma para abrir la publicación original o el archivo."],
    guideShareResource: ["Use the link icon on the card to copy that resource’s link.",
      "Usa el icono de enlace de la tarjeta para copiar el enlace del recurso."],
    guideShareLibrary: ["Use Share library in the header to copy the address of the library you’re viewing.",
      "Pulsa Compartir en el encabezado de la biblioteca para copiar la dirección de la sección que estás viendo."],
    guideShareAlt: ["Post details with clickable keywords, platform links and the Copy link button",
      "Detalles de una publicación con palabras clave que se pueden seleccionar, enlaces a las plataformas y el botón Copiar enlace"],
    guideExcelOpen: ["Select Download Excel in the library to open the download options.",
      "Selecciona Descargar Excel en la biblioteca para abrir las opciones de descarga."],
    guideExcelFilter: ["Set a start date, an end date or both. Select Type and Link types to refine the export. Leave a group unchecked to include all its options.",
      "Indica la fecha inicial, la fecha final o ambas. Elige las opciones de Tipo y Tipos de enlace. Si dejas un grupo sin marcar, se incluirán todas sus opciones."],
    guideExcelDownload: ["Select Download selection for filtered records. Download all exports the entire library you’re viewing.",
      "Pulsa Descargar selección para exportar los resultados filtrados. Descargar todo exporta la biblioteca que estás viendo."],
    guideExcelLinks: ["Open the original posts and files using the clickable links in the downloaded workbook.",
      "Abre las publicaciones originales y los archivos desde los enlaces del Excel descargado."],
    guideExcelAlt: ["Excel download options with dates, resource types, link types and download buttons",
      "Opciones de descarga de Excel con fechas, tipos de recursos, tipos de enlaces y botones de descarga"],
    spanishNav: ["Spanish social media", "Redes en español"],
    frenchNav: ["French social media", "Redes en francés"],
    spanishShort: ["Spanish", "Español"],
    frenchShort: ["French", "Francés"],
    englishNav: ["Back to English library", "Volver a la biblioteca en inglés"],
    share: ["Share library", "Compartir"],
    language: ["Language: English", "Idioma: Español"],
    contact: ["Contact us", "Contáctanos"],
    eyebrow: ["Conference & Pro AV", "Conferencias y AV profesional"],
    titleFirst: ["Social Media", "Biblioteca de"],
    titleSecond: ["Library", "redes sociales"],
    intro: ["Product demos, conference projects and event highlights from GONSIN’s official channels.",
      "Demostraciones de productos, proyectos de conferencias y eventos de los canales oficiales de GONSIN."],
    browse: ["Browse the library", "Explorar la biblioteca"],
    showroom: ["GONSIN virtual showroom", "Visita virtual de GONSIN"],
    boardroomAlt: ["A GONSIN boardroom with paperless conference terminals and wall-mounted displays",
      "Una sala de reuniones de GONSIN con terminales para conferencias sin papel y pantallas en la pared"],
    spanishFirst: ["Social media", "Redes sociales"],
    spanishSecond: ["in Spanish", "en español"],
    spanishIntro: ["Explore product videos, case studies and conference solutions published in Spanish.",
      "Explora videos de productos, casos de éxito y soluciones para conferencias publicados en español."],
    frenchFirst: ["Social media", "Redes sociales"],
    frenchSecond: ["in French", "en francés"],
    frenchIntro: ["Explore product videos, case studies and conference solutions published in French.",
      "Explora videos de productos, casos de éxito y soluciones para conferencias publicados en francés."],
    invitationFirst: ["Looking for posts", "¿Buscas publicaciones"],
    invitationSecond: ["in Spanish?", "en español?"],
    invitationDescription: ["Find product videos and case studies from GONSIN’s official channels.",
      "Encuentra videos de productos y casos de éxito de los canales oficiales de GONSIN."],
    invitationLink: ["View posts in Spanish", "Ver publicaciones en español"],
    invitationStay: ["Stay in the library", "Seguir en la biblioteca"],
    closeInvitation: ["Close invitation", "Cerrar aviso"],
    posts: ["social posts", "publicaciones"],
    official: ["official articles", "artículos oficiales"],
    featured: ["Featured highlights", "Destacados"],
    allResourcesLink: ["View all resources", "Ver todos los recursos"],
    exhibitionPreview: ["Exhibition preview", "Próxima feria"],
    conferenceSolution: ["Conference solution", "Solución para conferencias"],
    projectArchive: ["Project archive", "Archivo de proyectos"],
    caseStudies: ["Case Studies", "Casos de éxito"],
    ise: ["GONSIN at ISE 2027", "GONSIN en ISE 2027"],
    iseRegister: ["Register for free now!", "¡Regístrate gratis ahora!"],
    newsletter: ["Newsletter", "Boletín"],
    find: ["Find posts by industry, application or product.",
      "Encuentra publicaciones por sector, aplicación o producto."],
    search: ["Search titles, keywords or models", "Buscar por título, palabra clave o modelo"],
    searchLabel: ["Search and filter the library", "Buscar y filtrar la biblioteca"],
    keywords: ["Keywords", "Palabras clave"],
    searchKeyword: [keyword => `Search for ${keyword}`, keyword => `Buscar ${keyword}`],
    year: ["Year", "Año"],
    allYears: ["All years", "Todos los años"],
    platform: ["Platform", "Plataforma"],
    allPlatforms: ["All platforms", "Todas las plataformas"],
    sort: ["Sort order", "Orden"],
    newest: ["Newest first", "Más recientes"],
    oldest: ["Oldest first", "Más antiguas"],
    category: ["Resource category", "Categoría de material"],
    all: ["All resources", "Todos los recursos"],
    videos: ["Videos", "Videos"],
    projects: ["Project cases", "Casos de éxito"],
    solutions: ["Products & solutions", "Productos y soluciones"],
    newsletters: ["Newsletters", "Boletines"],
    events: ["Exhibitions", "Ferias y eventos"],
    articles: ["Official articles", "Artículos oficiales"],
    updates: ["Brand updates", "Novedades de GONSIN"],
    pictures: ["Images", "Imágenes"],
    clear: ["Clear filters", "Borrar filtros"],
    noResults: ["No matching resources", "No se encontraron recursos"],
    tryAgain: ["Try a different keyword or clear your filters.", "Prueba otra palabra clave o borra los filtros."],
    more: ["Load more", "Ver más"],
    website: ["Website", "Sitio web"],
    email: ["Email", "Correo electrónico"],
    contactInfo: ["GONSIN contact information", "Información de contacto de GONSIN"],
    socialInfo: ["GONSIN social media", "Redes sociales de GONSIN"],
    backToTop: ["Back to the top", "Volver al inicio de la página"],
    closeResource: ["Close resource", "Cerrar recurso"],
    sources: ["Original sources", "Fuentes originales"],
    copy: ["Copy link", "Copiar enlace"],
    copyOriginal: ["Copy original link", "Copiar enlace original"],
    closeShare: ["Close share dialog", "Cerrar ventana para compartir"],
    copyPrompt: ["Select and copy this URL.", "Selecciona y copia esta URL."],
    copyResource: ["Copy resource link", "Copiar enlace del recurso"],
    copyFor: [title => "Copy link for " + title, title => "Copiar enlace de " + title],
    copyOriginalFor: [title => "Copy original link for " + title, title => "Copiar enlace original de " + title],
    copied: ["Link copied.", "Enlace copiado."],
    originalCopied: ["Original link copied.", "Enlace original copiado."],
    resourceCopied: ["Resource link copied.", "Enlace del recurso copiado."],
    libraryCopied: ["Library link copied.", "Enlace de la biblioteca copiado."],
    openOn: [name => "Open on " + name + " (opens in a new tab)", name => "Abrir en " + name + " (nueva pestaña)"],
    resultCount: [
      (shown, total) => (shown < total ? "Showing " + shown + " of " : "") + total + (total === 1 ? " resource" : " resources"),
      (shown, total) => (shown < total ? "Mostrando " + shown + " de " : "") + total + (total === 1 ? " recurso" : " recursos"),
    ],
    download: ["Download Excel", "Descargar Excel"],
    closeDownload: ["Close Excel download", "Cerrar descarga de Excel"],
    startDate: ["Start date", "Fecha inicial"],
    endDate: ["End date", "Fecha final"],
    pickStart: ["Choose start date", "Elegir fecha inicial"],
    pickEnd: ["Choose end date", "Elegir fecha final"],
    rangeHint: ["Leave either date blank for an open range.", "Deja una fecha en blanco para usar un rango abierto."],
    available: [dates => "Available: " + dates + ".", dates => "Fechas disponibles: " + dates + "."],
    type: ["Type", "Tipo"],
    typeHint: ["Select one or more types. Leave them unchecked to include every type.",
      "Selecciona uno o más tipos. Deja todas las casillas sin marcar para incluir todos."],
    linkTypes: ["Link types", "Tipos de enlace"],
    linkHint: ["Selected link types control the link columns and include records with any matching link. Leave all unchecked to include every link type.",
      "Elige las columnas de enlaces. Se incluirán las publicaciones que tengan al menos uno de esos enlaces. Deja todas las casillas sin marcar para incluirlos todos."],
    downloadSelection: ["Download selection", "Descargar selección"],
    downloadAll: ["Download all", "Descargar todo"],
    closeCalendar: ["Close calendar", "Cerrar calendario"],
    chooseDate: ["Choose date", "Elegir fecha"],
    previousMonth: ["Previous month", "Mes anterior"],
    nextMonth: ["Next month", "Mes siguiente"],
    month: ["Month", "Mes"],
    dates: ["Dates", "Fechas"],
    sun: ["Sun", "Dom"], mon: ["Mon", "Lun"], tue: ["Tue", "Mar"], wed: ["Wed", "Mié"],
    thu: ["Thu", "Jue"], fri: ["Fri", "Vie"], sat: ["Sat", "Sáb"],
    reversed: ["End date must be on or after the start date.", "La fecha final debe ser igual o posterior a la inicial."],
    invalidDate: ["Enter a valid date as YYYY-MM-DD.", "Introduce una fecha válida en formato AAAA-MM-DD."],
    noDownload: ["No records match. Change the dates, types or links.",
      "No hay coincidencias. Cambia las fechas, los tipos o los enlaces."],
    ready: [n => n + (n === 1 ? " record ready to download." : " records ready to download."),
      n => n + (n === 1 ? " registro listo para descargar." : " registros listos para descargar.")],
    loading: ["Loading Excel options…", "Cargando las opciones de Excel…"],
    filtersError: ["Filters could not load. Reopen this window to retry, or use Download all.",
      "No se pudieron cargar los filtros. Abre de nuevo la ventana o usa Descargar todo."],
    exportError: ["Could not create the Excel file. Please try again.",
      "No se pudo crear el archivo de Excel. Inténtalo de nuevo."],
  };
  const french = {
    homeTitle: "Médiathèque des réseaux sociaux de GONSIN",
    spanishTitle: "Réseaux sociaux en espagnol | GONSIN",
    frenchTitle: "Réseaux sociaux en français | GONSIN",
    guideTitle: "Guide d’utilisation | Médiathèque GONSIN",
    ipTitle: "IP Creator Hub | GONSIN",
    skip: "Aller à la médiathèque",
    brand: "Médiathèque",
    home: "Médiathèque",
    nav: "Navigation principale",
    highlightsNav: "À la une",
    officialLibrary: "Médiathèque officielle",
    officialLibraryIntro: "Publications des comptes officiels de GONSIN",
    ipMenuIntro: "Publications de comptes personnels",
    ipEyebrow: "Comptes personnels",
    ipIntro: "Regards personnels sur les technologies de conférence, les projets et les événements.",
    ipProfiles: "Profils sociaux",
    ipProfile: name => "Profil " + name + " (nouvel onglet)",
    ipFeatured: "Publication à la une",
    ipBrowse: "Parcourir les publications",
    ipSearch: "Rechercher par titre ou mot-clé",
    ipAllPosts: "Toutes les publications",
    ipDate: "Date",
    ipAllDates: "Toutes les dates",
    ipAllPlatforms: "Tous les réseaux",
    ipShare: "Partager la page",
    ipCopied: "Lien vers IP Creator Hub copié.",
    guideNav: "Guide d’utilisation",
    guideHeading: "Utiliser la médiathèque",
    guideIntro: "Trouvez les ressources officielles et les publications des créateurs de GONSIN, partagez des liens et téléchargez une liste Excel personnalisée.",
    guideBack: "Retour à la médiathèque",
    guideSkip: "Aller au guide d’utilisation",
    guideShare: "Partager le guide",
    guideCopied: "Lien du guide copié.",
    guideSteps: "Étapes du guide",
    guideStepLanguage: "Choisir une langue",
    guideStepSearch: "Rechercher et filtrer",
    guideStepShare: "Ouvrir et partager",
    guideIpEntry: "Dans l’en-tête, ouvrez le menu Médiathèque et sélectionnez IP Creator Hub pour voir les publications des créateurs de GONSIN.",
    guideIpFeatured: "Ouvrez la publication à la une pour voir ses détails, ou utilisez les icônes de Profils sociaux pour consulter les profils LinkedIn, Facebook et YouTube.",
    guideIpBrowse: "Dans Parcourir les publications, saisissez un mot-clé ou choisissez-en un sur une fiche. Filtrez par mois, plateforme ou type. Sélectionnez une plateforme pour ouvrir la publication d’origine ou utilisez l’icône de lien pour copier le lien de la fiche.",
    guideIpExcel: "Sélectionnez Télécharger Excel pour exporter les publications par période, type de publication et type de lien.",
    guideIpOpen: "Ouvrir IP Creator Hub",
    guideLanguageDirect: "Dans l’en-tête de la médiathèque, sélectionnez Réseaux en espagnol ou Réseaux en français pour consulter les publications dans cette langue.",
    guideLanguageMenu: "Le menu des langues traduit l’interface et ce guide. Si la médiathèque vous propose d’ouvrir la rubrique correspondante, vous pouvez la rejoindre ou poursuivre votre navigation.",
    guideLanguageBack: "Dans l’une ou l’autre rubrique, sélectionnez « Retour à la version anglaise » en haut de la page.",
    guideLanguageAlt: "Accès aux rubriques en espagnol et en français et menu des langues ouvert",
    guideSearchQuery: "Dans Explorer la médiathèque, saisissez un titre, un modèle de produit ou un mot-clé comme Conférences sans papier.",
    guideSearchTags: "Chaque fiche propose de 3 à 5 mots-clés. Sélectionnez-en un pour trouver des publications sur le même sujet.",
    guideSearchFilters: "Combinez les mots-clés avec les filtres d’année, de plateforme et de catégorie. Cliquez sur Effacer les filtres pour recommencer.",
    guideSearchHighlights: "Ouvrez la mise en avant Newsletter ou Études de cas pour accéder à la catégorie correspondante.",
    guideSearchAlt: "Conférences sans papier dans le champ de recherche et dans les mots-clés d’une publication trouvée",
    guideShareOriginal: "Sélectionnez le titre d’une publication pour voir ses détails. Choisissez un mot-clé pour relancer la recherche ou une plateforme pour ouvrir la publication d’origine ou le fichier.",
    guideShareResource: "Cliquez sur l’icône de lien de la fiche pour copier le lien de la ressource.",
    guideShareLibrary: "Cliquez sur Partager dans l’en-tête de la médiathèque pour copier l’adresse de la rubrique affichée.",
    guideShareAlt: "Détails d’une publication avec mots-clés cliquables, liens vers les plateformes et bouton Copier le lien",
    guideExcelOpen: "Cliquez sur Télécharger Excel dans la médiathèque pour ouvrir les options de téléchargement.",
    guideExcelFilter: "Indiquez la date de début, la date de fin ou les deux. Sélectionnez les options Type et Types de liens. Pour inclure toutes les options d’un groupe, laissez ses cases décochées.",
    guideExcelDownload: "Cliquez sur Télécharger la sélection pour exporter les résultats filtrés. Tout télécharger exporte l’ensemble de la médiathèque affichée.",
    guideExcelLinks: "Ouvrez les publications originales et les fichiers à partir des liens cliquables du classeur Excel.",
    guideExcelAlt: "Options Excel avec dates, types de ressources, types de liens et boutons de téléchargement",
    spanishNav: "Réseaux en espagnol",
    frenchNav: "Réseaux en français",
    spanishShort: "Espagnol",
    frenchShort: "Français",
    englishNav: "Retour à la version anglaise",
    share: "Partager",
    language: "Langue : français",
    contact: "Contactez-nous",
    eyebrow: "Conférence et audiovisuel professionnel",
    titleFirst: "Médiathèque",
    titleSecond: "GONSIN",
    intro: "Démonstrations de produits, projets de conférence et temps forts des événements sur les canaux officiels de GONSIN.",
    browse: "Explorer la médiathèque",
    showroom: "Visite virtuelle de GONSIN",
    boardroomAlt: "Une salle de réunion GONSIN équipée de terminaux de conférence sans papier et d’écrans muraux",
    spanishFirst: "Réseaux sociaux",
    spanishSecond: "en espagnol",
    spanishIntro: "Découvrez les vidéos de produits, les études de cas et les solutions de conférence publiées en espagnol.",
    frenchFirst: "Réseaux sociaux",
    frenchSecond: "en français",
    frenchIntro: "Découvrez les vidéos de produits, les études de cas et les solutions de conférence publiées en français.",
    invitationFirst: "Vous cherchez des publications",
    invitationSecond: "en français ?",
    invitationDescription: "Retrouvez les démonstrations de produits et les études de cas des canaux officiels de GONSIN.",
    invitationLink: "Voir les publications en français",
    invitationStay: "Rester dans la médiathèque",
    closeInvitation: "Fermer l’invitation",
    posts: "publications",
    official: "articles officiels",
    featured: "À la une",
    allResourcesLink: "Voir toutes les ressources",
    exhibitionPreview: "Prochain salon",
    conferenceSolution: "Solution de conférence",
    projectArchive: "Nos projets",
    caseStudies: "Études de cas",
    ise: "GONSIN à l’ISE 2027",
    iseRegister: "Inscription gratuite !",
    newsletter: "Newsletter",
    find: "Trouvez des publications par secteur, application ou produit.",
    search: "Rechercher par titre, mot-clé ou modèle",
    searchLabel: "Rechercher et filtrer les ressources",
    keywords: "Mots-clés",
    searchKeyword: keyword => `Rechercher ${keyword}`,
    year: "Année",
    allYears: "Toutes les années",
    platform: "Plateforme",
    allPlatforms: "Toutes les plateformes",
    sort: "Ordre de tri",
    newest: "Les plus récents",
    oldest: "Les plus anciens",
    category: "Catégorie de ressource",
    all: "Toutes les ressources",
    videos: "Vidéos",
    projects: "Études de cas",
    solutions: "Produits et solutions",
    newsletters: "Newsletters",
    events: "Salons et événements",
    articles: "Articles officiels",
    updates: "Actualités GONSIN",
    pictures: "Images",
    clear: "Effacer les filtres",
    noResults: "Aucune ressource trouvée",
    tryAgain: "Essayez un autre mot-clé ou effacez les filtres.",
    more: "Voir plus",
    website: "Site web",
    email: "E-mail",
    contactInfo: "Coordonnées de GONSIN",
    socialInfo: "Réseaux sociaux de GONSIN",
    backToTop: "Retour en haut de la page",
    closeResource: "Fermer la ressource",
    sources: "Sources d’origine",
    copy: "Copier le lien",
    copyOriginal: "Copier le lien d’origine",
    closeShare: "Fermer la fenêtre de partage",
    copyPrompt: "Sélectionnez et copiez cette adresse.",
    copyResource: "Copier le lien de la ressource",
    copyFor: title => "Copier le lien de " + title,
    copyOriginalFor: title => "Copier le lien d’origine de " + title,
    copied: "Lien copié.",
    originalCopied: "Lien d’origine copié.",
    resourceCopied: "Lien de la ressource copié.",
    libraryCopied: "Lien de la médiathèque copié.",
    openOn: name => "Ouvrir sur " + name + " (nouvel onglet)",
    resultCount: (shown, total) => (shown < total ? shown + " sur " : "") + total + (total === 1 ? " ressource" : " ressources"),
    download: "Télécharger Excel",
    closeDownload: "Fermer le téléchargement Excel",
    startDate: "Date de début",
    endDate: "Date de fin",
    pickStart: "Choisir la date de début",
    pickEnd: "Choisir la date de fin",
    rangeHint: "Laissez une date vide pour ouvrir l’intervalle.",
    available: dates => "Période disponible : " + dates + ".",
    type: "Type",
    typeHint: "Sélectionnez un ou plusieurs types. Laissez toutes les cases décochées pour inclure tous les types.",
    linkTypes: "Types de liens",
    linkHint: "Choisissez les colonnes de liens à inclure. Laissez toutes les cases décochées pour inclure tous les types de liens.",
    downloadSelection: "Télécharger la sélection",
    downloadAll: "Tout télécharger",
    closeCalendar: "Fermer le calendrier",
    chooseDate: "Choisir une date",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    month: "Mois",
    dates: "Dates",
    sun: "Dim", mon: "Lun", tue: "Mar", wed: "Mer", thu: "Jeu", fri: "Ven", sat: "Sam",
    reversed: "La date de fin doit être égale ou postérieure à la date de début.",
    invalidDate: "Saisissez une date valide au format AAAA-MM-JJ.",
    noDownload: "Aucun résultat. Modifiez les dates, les types ou les liens.",
    ready: n => n + (n === 1 ? " ressource prête à télécharger." : " ressources prêtes à télécharger."),
    loading: "Chargement des options Excel…",
    filtersError: "Les filtres sont indisponibles. Rouvrez cette fenêtre ou cliquez sur Tout télécharger.",
    exportError: "Impossible de créer le fichier Excel. Réessayez.",
  };
  const spanishTypes = {
    video: "Video", "case sharing": "Caso de éxito", "case study": "Caso de éxito", "case studies": "Casos de éxito",
    "project case": "Caso de éxito", exhibition: "Feria", product: "Producto", newsletter: "Boletín",
    solution: "Solución", "gonsin-ai": "GONSIN-AI", "festival poster": "Publicación de temporada",
    seasonal: "Publicación de temporada", "about gonsin": "Sobre GONSIN", "brand update": "Novedad de GONSIN",
    article: "Artículo", "official article": "Artículo oficial", image: "Imagen", picture: "Imagen",
  };
  const frenchTypes = {
    video: "Vidéo", "case sharing": "Étude de cas", "case study": "Étude de cas", "case studies": "Études de cas",
    "project case": "Étude de cas", exhibition: "Salon", product: "Produit", newsletter: "Newsletter",
    solution: "Solution", "gonsin-ai": "GONSIN-AI", "festival poster": "Publication saisonnière",
    seasonal: "Publication saisonnière", "about gonsin": "À propos de GONSIN", "brand update": "Actualité GONSIN",
    article: "Article", "official article": "Article officiel", image: "Image", picture: "Image",
  };

  const sections = {
    english: { contentLanguage: "en", title: "homeTitle", catalog: window.gonsinCatalog, sheetName: "Social Media" },
    spanish: { contentLanguage: "es", title: "spanishTitle", catalog: window.gonsinSpanishCatalog, sheetName: "Spanish Social Media" },
    french: { contentLanguage: "fr", title: "frenchTitle", catalog: window.gonsinFrenchCatalog, sheetName: "French Social Media" },
    ip: { contentLanguage: "en", title: "ipTitle", catalog: window.gonsinIpCatalog, sheetName: "IP Creator Hub" },
  };
  const translatedSections = { es: "spanish", fr: "french" };
  const locationUrl = new URL(window.location.href);
  const requestedSection = locationUrl.searchParams.get("section");
  const section = Object.hasOwn(sections, requestedSection) ? requestedSection : "english";
  const isIpHub = section === "ip";
  const isLanguageSection = Object.values(translatedSections).includes(section);
  const isGuide = locationUrl.searchParams.get("page") === "guide";
  const requestedLanguage = locationUrl.searchParams.get("lang");
  let language = Object.hasOwn(translatedSections, requestedLanguage) ? requestedLanguage : "en";
  const menu = document.querySelector("#language-menu");
  const libraryMenu = document.querySelector("#library-menu");
  const summary = menu.querySelector("summary");
  const dialog = document.querySelector("#language-dialog");
  const invitationLink = document.querySelector("#language-invitation-link");
  const languageButtons = [...menu.querySelectorAll("[data-language]")];
  const translated = Array.from(document.querySelectorAll("[data-i18n], [data-i18n-label], [data-i18n-placeholder], [data-i18n-alt]"));

  function t(key, ...args) {
    const value = language === "fr" ? french[key] : strings[key][language === "es" ? 1 : 0];
    return typeof value === "function" ? value(...args) : value;
  }

  function url({ section: destination = section, lang = language, page = isGuide ? "guide" : "", hash = "", params = {} } = {}) {
    const target = new URL(window.location.href);
    target.search = "";
    target.hash = hash;
    if (destination !== "english") target.searchParams.set("section", destination);
    if (page) target.searchParams.set("page", page);
    if (lang !== "en") target.searchParams.set("lang", lang);
    for (const [key, value] of Object.entries(params)) target.searchParams.set(key, value);
    return target.href;
  }

  window.gonsinView = {
    section, isGuide, isIpHub, ...sections[section], t, url,
    platformNames: {
      linkedin: "LinkedIn", facebook: "Facebook", youtube: "YouTube", drive: "Google Drive",
      canva: "Canva", website: "GONSIN.com", x: "X", pinterest: "Pinterest", instagram: "Instagram", tiktok: "TikTok",
    },
    get locale() { return language === "en" ? "en-US" : language; },
    type: value => ({ es: spanishTypes, fr: frenchTypes })[language]?.[value.toLowerCase()] || value,
  };

  function translate() {
    document.documentElement.lang = window.gonsinView.locale;
    document.title = t(isGuide ? "guideTitle" : sections[section].title);
    for (const element of translated) {
      const { i18n, i18nLabel, i18nPlaceholder, i18nAlt } = element.dataset;
      if (i18n) element.textContent = t(i18n);
      if (i18nLabel) element.setAttribute("aria-label", t(i18nLabel));
      if (i18nPlaceholder) element.placeholder = t(i18nPlaceholder);
      if (i18nAlt) element.alt = t(i18nAlt);
    }
    document.querySelector("#language-code").textContent = language.toUpperCase();
    for (const button of languageButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    for (const link of document.querySelectorAll("[data-nav]")) {
      const destination = link.dataset.nav;
      if (destination === "guide") {
        link.href = url({ page: "guide", hash: isIpHub && !isGuide ? "guide-ip" : "" });
        if (isGuide) link.setAttribute("aria-current", "page");
      } else if (destination === "library" && isIpHub) {
        link.href = url({ section: "english", page: "", hash: "library" });
      } else if (["library", "highlights", "guide-back"].includes(destination)) {
        const hash = destination === "guide-back" ? "library"
          : destination === "highlights" && isIpHub ? "ip-feature" : destination;
        link.href = isGuide ? url({ page: "", hash }) : "#" + hash;
      } else {
        const target = destination === "home" || destination === "official-home" ? "english" : destination;
        link.href = url({ section: target, page: "", lang: destination === "english" ? "en" : language });
        if (destination === "ip" && isIpHub && !isGuide) link.setAttribute("aria-current", "page");
      }
    }
    if (isGuide) {
      const version = release ? "?v=" + release : "";
      for (const image of document.querySelectorAll("[data-guide-image]")) {
        image.src = "assets/guide-" + language + "-" + image.dataset.guideImage + ".webp" + version;
      }
    }
    dialog.lang = window.gonsinView.locale;
    if (translatedSections[language]) invitationLink.href = url({ section: translatedSections[language] });
  }

  function shouldInvite() {
    return !isGuide && !isIpHub && Object.hasOwn(translatedSections, language) && translatedSections[language] !== section;
  }

  function showInvitation() {
    if (!dialog.open) dialog.showModal();
  }

  function selectLanguage(next) {
    menu.open = false;
    summary.focus();
    if (next === language) return;
    language = next;
    const target = new URL(window.location.href);
    if (language !== "en") target.searchParams.set("lang", language);
    else target.searchParams.delete("lang");
    try {
      history.replaceState(history.state, "", target);
    } catch {
      if (shouldInvite()) target.searchParams.set("invite", "1");
      window.location.assign(target);
      return;
    }
    translate();
    document.dispatchEvent(new Event("gonsinlocalechange"));
    if (shouldInvite()) showInvitation();
  }

  for (const button of languageButtons) button.addEventListener("click", () => selectLanguage(button.dataset.language));
  const disclosures = [menu, libraryMenu];
  document.addEventListener("click", event => {
    for (const details of disclosures) {
      if (!details.contains(event.target)) details.open = false;
    }
  });
  for (const details of disclosures) {
    details.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !details.open) return;
      event.preventDefault();
      details.open = false;
      details.querySelector("summary").focus();
    });
  }
  libraryMenu.addEventListener("click", event => {
    if (event.target.closest("a")) libraryMenu.open = false;
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  document.querySelector("#library-page").hidden = isGuide;
  document.querySelector("#guide").hidden = !isGuide;
  document.documentElement.dataset.librarySection = section;
  if (isGuide) {
    const skipLink = document.querySelector(".skip-link");
    skipLink.href = "#guide";
    skipLink.dataset.i18n = "guideSkip";
    document.querySelector(".header-share .share-label").dataset.i18n = "guideShare";
  } else if (isIpHub) {
    document.querySelector(".header-share .share-label").dataset.i18n = "ipShare";
    document.querySelector("#library-title").dataset.i18n = "ipBrowse";
    document.querySelector("#library-description").hidden = true;
    document.querySelector('label[for="search"]').dataset.i18n = "ipSearch";
    document.querySelector("#search").dataset.i18nPlaceholder = "ipSearch";
    document.querySelector('label:has(#year) .sr-only').dataset.i18n = "ipDate";
    document.querySelector("#year option").dataset.i18n = "ipAllDates";
    document.querySelector("#platform option").dataset.i18n = "ipAllPlatforms";
    document.querySelector('[data-category="all"]').dataset.i18n = "ipAllPosts";
  }
  for (const element of document.querySelectorAll("[data-home-only]")) element.hidden = section !== "english";
  for (const element of document.querySelectorAll("[data-primary-header]")) element.hidden = isLanguageSection;
  for (const element of document.querySelectorAll("[data-section-only]")) element.hidden = !isLanguageSection;
  for (const librarySection of [...Object.values(translatedSections), "ip"]) {
    for (const element of document.querySelectorAll("[data-" + librarySection + "-only]")) {
      element.hidden = section !== librarySection;
    }
  }
  if (isLanguageSection) {
    const attribute = "data-" + section + "-href";
    for (const link of document.querySelectorAll(".footer-social a")) {
      const destination = link.getAttribute(attribute);
      link.hidden = !destination;
      if (destination) link.href = destination;
    }
  }
  menu.hidden = false;
  translate();
  if (shouldInvite() && locationUrl.searchParams.get("invite") === "1") showInvitation();
})();
