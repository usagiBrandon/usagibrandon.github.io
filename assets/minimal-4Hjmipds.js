import{t as e}from"./works-B20XUwjI.js";var[t,n,r]=[`<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Brandon: coding projects and graphic design</title>
  <meta name="description" content="Brandon is a first-year science student at UBC in Vancouver who builds study tools and designs graphics." />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" href="./favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/src/style.css" />
  <script>
    // Lay the page out for the 3D version before anything shows, so it never reshuffles while loading and a reload
    // lands where you left off. If the code can't load, go back to the plain page.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { classList } = document.documentElement
      classList.add('gl', 'stops')
      if (!location.hash.replace('#home', '')) classList.add('intro')
      addEventListener('error', (e) => { if (e.target.tagName === 'SCRIPT') classList.remove('gl', 'stops', 'intro') }, true)
      // Slow connection: show the name anyway. Only counts while someone is looking, not in a background tab.
      const waiting = () => setTimeout(() => { if (!document.hidden && !classList.contains('ready')) classList.remove('intro') }, 3000)
      waiting()
      document.addEventListener('visibilitychange', waiting)
    }
  <\/script>
  <script type="module" src="/src/main.js"><\/script>
</head>
<body>
  <a class="skip" href="#projects">Skip to projects</a>
  <canvas id="scene" aria-hidden="true"></canvas>

  <header class="head sheet">
    <a class="head-name" href="#home">Brandon</a>
    <nav aria-label="Main">
      <a href="#home">Home</a>
      <a href="./projects.html">Projects</a>
      <a href="./design.html">Design</a>
      <a href="./resume.html">Résumé</a>
      <a class="minimal" href="./minimal.html"><span>Too much fluff? </span>Go minimal</a>
    </nav>
  </header>

  <!-- Names the next section and goes there. main.js keeps it up to date. -->
  <button class="next" id="next" type="button">
    <svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1v14M1 10l5 5 5-5" /></svg>
    <span class="label"></span>
  </button>

  <main>
    <section id="home" class="home">
      <h1>Hey, I’m <br>Brandon</h1>
      <div class="about">
        <p>I’m a first-year science student at UBC in Vancouver. I like making cool things and graphic design.</p>
        <p>I’m interested in:</p>
        <ul class="interests">
          <li>Graphic design</li>
          <li>UI/UX design</li>
          <li>First aid</li>
          <li>Machine learning/AI</li>
          <li>Optometry</li>
          <li>Healthcare</li>
        </ul>
      </div>
    </section>

    <section id="projects" class="projects" aria-label="Coding projects">
      <article class="project">
        <div class="words">
          <h2>EMR Exam Trainer</h2>
          <p>A simulation engine built with TypeScript and Next.js for students taking the BC EMALB Emergency Medical Responder practical exam.</p>
          <p class="meta"><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="TypeScript"><title>TypeScript</title><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg> <svg class="logo" viewBox="0 0 24 24" role="img" aria-label="Next.js"><title>Next.js</title><path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"/></svg> <span>In progress</span></p>
        </div>
      </article>
      <article class="project">
        <div class="words">
          <h2>Lecture Grabber</h2>
          <p>Buttons that live on your bookmark bar and instantly download your lecture transcripts and slides. Then it shows you how to study them with AI, with a sample prompt to start from.</p>
          <p class="meta"><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="JavaScript"><title>JavaScript</title><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg> <a href="https://usagibrandon.github.io/lecture-grabber/">Open site</a> <a href="https://github.com/usagiBrandon/lecture-grabber">View code</a></p>
        </div>
      </article>
      <article class="project">
        <div class="words">
          <h2>CubeTide</h2>
          <p>A speedcubing timer with bluetooth connectivity, virtual cube, online 1v1, and algorithm trainers.</p>
          <p class="meta"><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="TypeScript"><title>TypeScript</title><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg> <svg class="logo" viewBox="0 0 24 24" role="img" aria-label="React"><title>React</title><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"/></svg> <svg class="logo" viewBox="0 0 24 24" role="img" aria-label="Three.js"><title>Three.js</title><path d="M.38 0a.268.268 0 0 0-.256.332l2.894 11.716a.268.268 0 0 0 .01.04l2.89 11.708a.268.268 0 0 0 .447.128L23.802 7.15a.268.268 0 0 0-.112-.45l-5.784-1.667a.268.268 0 0 0-.123-.035L6.38 1.715a.268.268 0 0 0-.144-.04L.456.01A.268.268 0 0 0 .38 0zm.374.654L5.71 2.08 1.99 5.664zM6.61 2.34l4.864 1.4-3.65 3.515zm-.522.12l1.217 4.926-4.877-1.4zm6.28 1.538l4.878 1.404-3.662 3.53zm-.52.13l1.208 4.9-4.853-1.392zm6.3 1.534l4.947 1.424-3.715 3.574zm-.524.12l1.215 4.926-4.876-1.398zm-15.432.696l4.964 1.424-3.726 3.586zM8.047 8.15l4.877 1.4-3.66 3.527zm-.518.137l1.236 5.017-4.963-1.432zm6.274 1.535l4.965 1.425-3.73 3.586zm-.52.127l1.235 5.012-4.958-1.43zm-9.63 2.438l4.873 1.406-3.656 3.523zm5.854 1.687l4.863 1.403-3.648 3.51zm-.54.04l1.214 4.927-4.875-1.4zm-3.896 4.02l5.037 1.442-3.782 3.638z"/></svg> <a href="https://cubetide.cube-trainer-versus.workers.dev">Open site</a></p>
        </div>
      </article>
    </section>

    <section id="design" class="design" aria-labelledby="design-title">
      <div class="design-intro">
        <h2 id="design-title">Design</h2>
        <p>Posters, graphics and layouts.</p>
      </div>
      <ul class="works" id="works"></ul>
    </section>

    <section id="end" class="end" aria-label="Links">
      <a href="./resume.html">Résumé</a>
      <a href="https://github.com/usagiBrandon">GitHub</a>
    </section>
  </main>
</body>
</html>
`,`<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Projects: Brandon Wu</title>
  <meta name="description" content="Brandon Wu’s coding projects: EMR Exam Trainer, Lecture Grabber and CubeTide, with live demos." />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" href="./favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/src/style.css" />
  <link rel="stylesheet" href="/src/pages.css" />
  <script>if (!location.hash) document.documentElement.classList.add('intro') // the opening, unless the link goes straight to a project<\/script>
  <script type="module" src="/src/pages.js"><\/script>
</head>
<body>
  <a class="skip" href="#main">Skip to projects</a>

  <header class="head sheet">
    <a class="head-name" href="./index.html">Brandon</a>
    <nav aria-label="Main">
      <a href="./index.html">Home</a>
      <a href="./projects.html" aria-current="page">Projects</a>
      <a href="./design.html">Design</a>
      <a href="./resume.html">Résumé</a>
      <a class="minimal" href="./minimal.html#projects"><span>Too much fluff? </span>Go minimal</a>
    </nav>
  </header>

  <main id="main" class="plain">
    <div class="cols sheet" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="bars down" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div id="all">
      <header class="title"><h1 tabindex="-1">Projects</h1><p>Things I’ve built</p></header>
      <ul class="cards">
        <li class="card">
          <h2>EMR Exam Trainer</h2>
          <p>A simulation engine built with TypeScript and Next.js for students taking the BC EMALB Emergency Medical Responder practical exam.</p>
          <div class="foot"><a class="pill" href="#emr" aria-label="Read more about EMR Exam Trainer">Read more</a><span class="made"><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="TypeScript"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="Next.js"><path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"/></svg></span></div>
        </li>
        <li class="card">
          <h2>Lecture Grabber</h2>
          <p>Buttons that live on your bookmark bar and instantly download your lecture transcripts and slides. Then it shows you how to study them with AI, with a sample prompt to start from.</p>
          <div class="foot"><a class="pill" href="#lecture-grabber" aria-label="Read more about Lecture Grabber">Read more</a><span class="made"><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="JavaScript"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg></span></div>
        </li>
        <li class="card">
          <h2>CubeTide</h2>
          <p>A speedcubing timer with bluetooth connectivity, virtual cube, online 1v1, and algorithm trainers.</p>
          <div class="foot"><a class="pill" href="#cubetide" aria-label="Read more about CubeTide">Read more</a><span class="made"><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="TypeScript"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="React"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"/></svg><svg class="logo" viewBox="0 0 24 24" role="img" aria-label="Three.js"><path d="M.38 0a.268.268 0 0 0-.256.332l2.894 11.716a.268.268 0 0 0 .01.04l2.89 11.708a.268.268 0 0 0 .447.128L23.802 7.15a.268.268 0 0 0-.112-.45l-5.784-1.667a.268.268 0 0 0-.123-.035L6.38 1.715a.268.268 0 0 0-.144-.04L.456.01A.268.268 0 0 0 .38 0zm.374.654L5.71 2.08 1.99 5.664zM6.61 2.34l4.864 1.4-3.65 3.515zm-.522.12l1.217 4.926-4.877-1.4zm6.28 1.538l4.878 1.404-3.662 3.53zm-.52.13l1.208 4.9-4.853-1.392zm6.3 1.534l4.947 1.424-3.715 3.574zm-.524.12l1.215 4.926-4.876-1.398zm-15.432.696l4.964 1.424-3.726 3.586zM8.047 8.15l4.877 1.4-3.66 3.527zm-.518.137l1.236 5.017-4.963-1.432zm6.274 1.535l4.965 1.425-3.73 3.586zm-.52.127l1.235 5.012-4.958-1.43zm-9.63 2.438l4.873 1.406-3.656 3.523zm5.854 1.687l4.863 1.403-3.648 3.51zm-.54.04l1.214 4.927-4.875-1.4zm-3.896 4.02l5.037 1.442-3.782 3.638z"/></svg></span></div>
        </li>
        <li class="card dark">
          <h2>More on GitHub</h2>
          <p>The rest of my public code.</p>
          <div class="foot"><a class="pill" href="https://github.com/usagiBrandon">Open GitHub</a></div>
        </li>
      </ul>
    </div>

    <article id="emr" class="detail" hidden>
      <a class="close" href="#" aria-label="Back to all projects"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg></a>
      <header class="title"><h1 tabindex="-1">EMR Exam Trainer</h1><p>A simulation engine built with TypeScript and Next.js for students taking the BC EMALB Emergency Medical Responder practical exam.</p></header>
      <div class="story">
        <dl><div><dt>Built with</dt><dd>TypeScript</dd><dd>Next.js</dd></div><div><dt>Status</dt><dd>In progress, not online yet</dd></div></dl>
        <div>
          <section><h2>What it does</h2><p>You type what you would do or say on a call. The app plays the patient, your partner, the bystanders and the examiner. Time only moves when you do something, so you can stop and think.</p><p>Practice mode has hints and question lists to lean on. Exam mode takes them away.</p></section>
          <section><h2>How it’s built</h2><p>The patient is kept as a set of numbers, such as pulse, blood pressure and pain. Treatments push those numbers and so does time, so the same call can go differently each run.</p><p>When the run ends, the engine compares what you did, and when, with a marking sheet and gives a reason for each lost mark. The marking is still a draft.</p></section>
          <section id="algorithm"><h2>How the algorithm works</h2><p>Write-up coming soon.</p></section>
        </div>
      </div>
    </article>

    <article id="lecture-grabber" class="detail" hidden>
      <a class="close" href="#" aria-label="Back to all projects"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg></a>
      <header class="title"><h1 tabindex="-1">Lecture Grabber</h1><p>Buttons that live on your bookmark bar and instantly download your lecture transcripts and slides. Then it shows you how to study them with AI, with a sample prompt to start from.</p></header>
      <figure class="demo" data-src="./demo/courses/101/index.html" data-title="Live demo of Lecture Grabber on a made-up course">
        <div class="stage"><button class="pill" type="button">Try the live demo</button><p>The real slides button, running on a made-up course</p></div>
      </figure>
      <div class="story">
        <dl><div><dt>Built with</dt><dd>JavaScript</dd></div><div><dt>Links</dt><dd><a href="https://usagibrandon.github.io/lecture-grabber/">Open site</a><a href="https://github.com/usagiBrandon/lecture-grabber">View code</a></dd></div></dl>
        <div>
          <section><h2>What it does</h2><p>Get slides looks through a Canvas course, in Files, Modules and Pages, and lists everything it finds. You pick the PowerPoint versions, the PDFs or the best of both.</p><p>Get transcripts does the same for Panopto recordings. Every lecture’s captions become a text file with timestamps, plus one file with all of them together.</p></section>
          <section><h2>How it’s built</h2><p>Each button is a bookmark that holds a small JavaScript program. It runs in the tab where you’re already logged in, so it never sees your password and nothing is sent anywhere.</p><p>Browsers block a page that starts many downloads at once, so the program fetches the files itself and packs them into one zip right in the browser.</p></section>
        </div>
      </div>
    </article>

    <article id="cubetide" class="detail" hidden>
      <a class="close" href="#" aria-label="Back to all projects"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg></a>
      <header class="title"><h1 tabindex="-1">CubeTide</h1><p>A speedcubing timer with bluetooth connectivity, virtual cube, online 1v1, and algorithm trainers.</p></header>
      <figure class="demo" data-src="https://cubetide.cube-trainer-versus.workers.dev/virtual/" data-title="Live demo of the CubeTide virtual cube">
        <div class="stage"><button class="pill" type="button">Try the live demo</button><p>A virtual cube. Turn it with the keyboard, or by dragging on a phone</p></div>
      </figure>
      <div class="story">
        <dl><div><dt>Built with</dt><dd>TypeScript</dd><dd>React</dd><dd>Three.js</dd></div><div><dt>Links</dt><dd><a href="https://cubetide.cube-trainer-versus.workers.dev">Open site</a></dd></div></dl>
        <div>
          <section><h2>What it does</h2><p>The timer gives you competition scrambles and works out your averages of 5, 12, 50 and 100. With a Bluetooth cube connected, it checks each turn of your scramble.</p><p>In a 1v1, you send a friend a room code and both get the same scramble. A Bluetooth cube, a virtual cube and a plain timer can all race each other.</p></section>
          <section><h2>How it’s built</h2><p>The pages are React and TypeScript, and Three.js draws the cube. Chrome reads the turns from a GAN i4 cube over Bluetooth.</p><p>There are no accounts, and your times stay in your browser. Only the 1v1 rooms use a server, on Cloudflare, and it keeps nothing.</p></section>
        </div>
      </div>
    </article>
  </main>
</body>
</html>
`,`<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Brandon Wu: résumé</title>
  <meta name="description" content="Résumé of Brandon Wu, a science student at UBC and licensed emergency medical responder." />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" href="./favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/src/style.css" />
  <link rel="stylesheet" href="/src/resume.css" />
  <script>
    // Lay the page out for the 3D version before anything shows, so it never reshuffles while loading and a reload
    // lands where you left off. If the code can't load, go back to the plain page.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { classList } = document.documentElement
      classList.add('gl', 'stops')
      if (!location.hash.replace('#home', '')) classList.add('intro')
      addEventListener('error', (e) => { if (e.target.tagName === 'SCRIPT') classList.remove('gl', 'stops', 'intro') }, true)
      // Slow connection: show the name anyway. Only counts while someone is looking, not in a background tab.
      const waiting = () => setTimeout(() => { if (!document.hidden && !classList.contains('ready')) classList.remove('intro') }, 3000)
      waiting()
      document.addEventListener('visibilitychange', waiting)
    }
  <\/script>
  <script type="module" src="/src/main.js"><\/script>
</head>
<body data-page="resume">
  <a class="skip" href="#resume">Skip to résumé</a>
  <canvas id="scene" aria-hidden="true"></canvas>

  <header class="head sheet">
    <a class="head-name" href="./index.html">Brandon</a>
    <nav aria-label="Main">
      <a href="./index.html#home">Home</a>
      <a href="./projects.html">Projects</a>
      <a href="./design.html">Design</a>
      <a href="./resume.html" aria-current="page">Résumé</a>
      <a class="minimal" href="./minimal.html#resume"><span>Too much fluff? </span>Go minimal</a>
    </nav>
  </header>

  <main id="resume" class="resume">
    <h1>Brandon Wu</h1>
    <div class="contact sheet">
      <p class="who">Science student at UBC and licensed emergency medical responder.</p>
      <a href="mailto:brandonwu.tw@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M0 4h24v16H0zM2 7.2V18h20V7.2l-10 7.3zM3.1 6 12 12.4 20.9 6z"/></svg>brandonwu.tw@gmail.com</a>
      <a href="https://linkedin.com/in/brandonwu2" aria-label="LinkedIn: brandonwu2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span class="paper">linkedin.com/in/</span>brandonwu2</a>
      <a href="https://www.behance.net/b14x" aria-label="Behance: b14x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z"/></svg><span class="paper">behance.net/</span>b14x</a>
      <button class="print" type="button">Print or save as PDF</button>
    </div>
    <div class="table">
    <div class="cols sheet" aria-hidden="true"><i></i><i></i><i></i></div>
    <section class="sheet">
      <h2>Education</h2>
      <div class="entry"><h3>Bachelor of Science</h3><p>University of British Columbia</p><p class="when">2026–2030</p></div>
    </section>
    <section class="sheet">
      <h2>Training</h2>
      <div class="entry"><h3>Emergency Medical Responder Licence</h3><p>Government of British Columbia</p><p class="when">June 2026</p></div>
      <div class="entry"><h3>First Aid and CPR/AED Instructor</h3><p>Canadian Red Cross</p><p class="when">May 2026</p></div>
    </section>
    <section class="sheet">
      <h2>Experience</h2>
      <div class="entry"><h3>First Aid Instructor</h3><p>Emergency Services Institute of Canada</p><p class="when">Mar 2025–now</p></div>
      <div class="entry"><h3>Event Medical Supervisor</h3><p>Greater Vancouver Medical Assistants and Team Society</p><p class="when">Dec 2023–now</p></div>
      <div class="entry"><h3>Youth Pathways Program</h3><p>BC Emergency Health Services</p><p class="when">Feb 2025–Feb 2026</p></div>
      <div class="entry"><h3>HSSW Research Program</h3><p>Centre for Heart Lung Innovation, St. Paul’s Hospital</p><p class="when">Apr 2026</p></div>
      <div class="entry"><h3>Team Captain</h3><p>City Centre Community Centre, 55+ Senior Technology Help</p><p class="when">Feb 2024–Mar 2026</p></div>
    </section>
    <section class="sheet">
      <h2>Clubs</h2>
      <div class="entry"><h3>Marketing Executive</h3><p>UBC Taiwan Association</p><p class="when">Sept 2026–now</p></div>
    </section>
    <section class="sheet paper">
      <h2>Projects</h2>
      <div class="entry"><h3>EMR Exam Trainer</h3><p>Practice patient for EMR students.</p></div>
      <div class="entry"><h3>Lecture Grabber</h3><p>Saves a course’s transcripts and slides as one zip.</p></div>
    </section>
    </div>
    <section class="sheet skills">
      <h2>Skills</h2>
      <div class="strip" tabindex="0" role="region" aria-label="Programs and languages I use">
        <ul>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/></svg>Python</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>HTML</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/></svg>CSS</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>JavaScript</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.746c-6.627 0-12 3.599-12 8.037 0 3.897 4.144 7.144 9.64 7.88V16.26c-2.924-.915-4.925-2.755-4.925-4.877 0-3.035 4.084-5.494 9.12-5.494 5.038 0 8.757 1.683 8.757 5.494 0 1.976-.999 3.379-2.662 4.272.09.066.174.128.258.216.169.149.25.363.372.544 2.128-1.45 3.44-3.437 3.44-5.631 0-4.44-5.373-8.038-12-8.038zm-2.111 4.99v13.516l4.093-.002-.002-5.291h1.1c.225 0 .321.066.549.25.272.22.715.982.715.982l2.164 4.063 4.627-.002-2.864-4.826s-.086-.193-.265-.383a2.22 2.22 0 00-.582-.416c-.422-.214-1.149-.434-1.149-.434s3.578-.264 3.578-3.826c0-3.562-3.744-3.63-3.744-3.63zm4.127 2.93l2.478.002s1.149-.062 1.149 1.127c0 1.165-1.149 1.17-1.149 1.17h-2.478zm1.754 6.119c-.494.049-1.012.079-1.54.088v1.807a16.622 16.622 0 002.37-.473l-.471-.891s-.108-.183-.248-.394c-.039-.054-.08-.098-.111-.137z"/></svg>R</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.85 8.42c-.37-.15-.77-.21-1.18-.2-.26 0-.49 0-.68.01-.2-.01-.34 0-.41.01v3.36c.14.01.27.02.39.02h.53c.39 0 .78-.06 1.15-.18.32-.09.6-.28.82-.53.21-.25.31-.59.31-1.03.01-.31-.07-.62-.23-.89-.17-.26-.41-.46-.7-.57zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.899c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zm-7.391 11.65c-.399.56-.959.98-1.609 1.22-.68.25-1.43.34-2.25.34-.24 0-.4 0-.5-.01s-.24-.01-.43-.01v3.209c.01.07-.04.131-.11.141H5.52c-.08 0-.12-.041-.12-.131V6.42c0-.07.03-.11.1-.11.17 0 .33 0 .56-.01.24-.01.49-.01.76-.02s.56-.01.87-.02c.31-.01.61-.01.91-.01.82 0 1.5.1 2.06.31.5.17.96.45 1.34.82.32.32.57.71.73 1.14.149.42.229.85.229 1.3.001.86-.199 1.57-.6 2.13zm7.091 3.89c-.28.4-.671.709-1.12.891-.49.209-1.09.318-1.811.318-.459 0-.91-.039-1.359-.129-.35-.061-.7-.17-1.02-.32-.07-.039-.121-.109-.111-.189v-1.74c0-.029.011-.07.041-.09.029-.02.06-.01.09.01.39.23.8.391 1.24.49.379.1.779.15 1.18.15.38 0 .65-.051.83-.141.16-.07.27-.24.27-.42 0-.141-.08-.27-.24-.4-.16-.129-.489-.279-.979-.471-.51-.18-.979-.42-1.42-.719-.31-.221-.569-.51-.761-.85-.159-.32-.239-.67-.229-1.021 0-.43.12-.84.341-1.21.25-.4.619-.72 1.049-.92.469-.239 1.059-.349 1.769-.349.41 0 .83.03 1.24.09.3.04.59.12.86.23.039.01.08.05.1.09.01.04.02.08.02.12v1.63c0 .04-.02.08-.05.1-.09.02-.14.02-.18 0-.3-.16-.62-.27-.96-.34-.37-.08-.74-.13-1.12-.13-.2-.01-.41.02-.601.07-.129.03-.24.1-.31.2-.05.08-.08.18-.08.27s.04.18.101.26c.09.11.209.2.34.27.229.12.47.23.709.33.541.18 1.061.43 1.541.73.33.209.6.49.789.83.16.318.24.67.23 1.029.011.471-.129.94-.389 1.331z"/></svg>Photoshop</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.53 10.73c-.1-.31-.19-.61-.29-.92-.1-.31-.19-.6-.27-.89-.08-.28-.15-.54-.22-.78h-.02c-.09.43-.2.86-.34 1.29-.15.48-.3.98-.46 1.48-.14.51-.29.98-.44 1.4h2.54c-.06-.211-.14-.46-.23-.721-.09-.269-.18-.559-.27-.859zM19.75.3H4.25C1.9.3 0 2.2 0 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zM14.7 16.83h-2.091c-.069.01-.139-.04-.159-.11l-.82-2.38H7.91l-.76 2.35c-.02.09-.1.15-.19.141H5.08c-.11 0-.14-.061-.11-.18L8.19 7.38c.03-.1.06-.21.1-.33.04-.21.06-.43.06-.65-.01-.05.03-.1.08-.11h2.59c.08 0 .12.03.13.08l3.65 10.3c.03.109 0 .16-.1.16zm3.4-.15c0 .11-.039.16-.129.16H16.01c-.1 0-.15-.061-.15-.16v-7.7c0-.1.041-.14.131-.14h1.98c.09 0 .129.05.129.14v7.7zm-.209-9.03c-.231.24-.571.37-.911.35-.33.01-.65-.12-.891-.35-.23-.25-.35-.58-.34-.92-.01-.34.12-.66.359-.89.242-.23.562-.35.892-.35.391 0 .689.12.91.35.22.24.34.56.33.89.01.34-.11.67-.349.92z"/></svg>Illustrator</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.621 0 5.977.004c-1.37 0-2.756.345-3.762 1.11a4.925 4.925 0 0 0-1.61 2.003C.233 3.93 0 5.02 0 5.951l.012 12.2c.002 1.604.479 3.057 1.461 4.112.984 1.056 2.462 1.683 4.331 1.691L16.856 24c1.26.005 3.095-.036 4.303-.714 1.075-.605 2.025-1.556 2.497-2.984.278-.84.345-2.084.344-3.147l-.021-11.13c-.002-.888-.15-2.023-.547-2.934-.425-.976-1.181-1.815-2.322-2.425C20.353.26 19.123 0 17.622 0zm0 .93c1.378 0 2.538.295 3.04.565.977.523 1.544 1.166 1.889 1.96.315.721.47 1.793.473 2.572l.018 11.13c.002 1.013-.097 2.257-.298 2.86-.396 1.202-1.146 1.946-2.063 2.462-.814.457-2.612.593-3.82.588l-11.05-.044c-1.657-.007-2.832-.534-3.626-1.386-.792-.851-1.212-2.06-1.212-3.485L.999 5.95c0-.829.196-1.827.474-2.437.345-.757.75-1.207 1.365-1.674C3.585 1.27 4.868.97 6.08.97zm-5.66 3.423c-1.976.089-3.204 1.658-3.214 3.29.019 1.443 1.635 3.481 2.884 4.53.12.099.154.109.33.18.062.025.198-.047.327-.135.36-.245.993-.947 1.648-1.738a7.67 7.67 0 0 0 1.031-1.683c.409-.89.261-1.599.235-1.888a3.983 3.983 0 0 0-.99-1.692 3.36 3.36 0 0 0-2.251-.864zm4.172 7.922a10.185 10.185 0 0 0-3.244.61c-.15.058-.26.1-.374.17-.057.036-.11.135-.105.292.017.433.29 1.278.624 2.27.384 1.135 1.066 2.27 1.844 2.74a3.23 3.23 0 0 0 2.53.342c.832-.243 1.595-.868 1.962-1.546.986-1.818.19-3.548-1.121-4.417-.447-.296-1.133-.445-1.89-.46-.074 0-.15-.002-.226-.001zm-8.432.038a6.201 6.201 0 0 0-.752.047c-.596.078-.932.273-1.29.51a3.177 3.177 0 0 0-1.365 1.979c-.075.552-.086 1.053.033 1.507.433 1.389 1.326 2.222 2.847 2.452.636.028 1.37-.063 1.99-.45 1.269-.782 2.08-3.17 2.412-4.742.053-.176.035-.357-.013-.42-.005-.067-.044-.113-.19-.183-.398-.192-1.32-.417-2.375-.6a7.68 7.68 0 0 0-1.297-.1z"/></svg>DaVinci Resolve</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z"/></svg>Canva</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.368 1.08h3.778l.318.55h1.082L24 18.004v.001l-2.036 3.47H13.69l.84 1.445h-.365l-.84-1.446H3.057l-.526-.923h-.652L0 17.298l.002-.001 2.41-4.176 2.23-1.288 3.69-6.39-.742-1.285L9.368 1.08zm2.224 5.652L5.066 18.008h6.25l-.723-1.246 6.808.006-5.809-10.036Z"/></svg>Affinity</li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg>Figma</li>
        </ul>
      </div>
      <div class="entry paper"><h3>Code</h3><p>Python, HTML, CSS, JavaScript, R</p></div>
      <div class="entry paper"><h3>Design</h3><p>Photoshop, Illustrator, DaVinci Resolve, Canva, Affinity, Figma</p></div>
    </section>
  </main>
  <script>
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // The logos drift past in an endless loop: a second copy follows the first, and the jump back never shows.
      // Drag, swipe or scroll them sideways to look around. Let go and they glide, then ease back into the drift.
      const LOOP_SECONDS = 65 // how long all the logos take to pass once
      const strip = document.querySelector('.strip')
      const row = strip.firstElementChild
      const copy = row.cloneNode(true)
      copy.setAttribute('aria-hidden', 'true')
      strip.append(copy)
      strip.classList.add('loop')
      let wide = 1 // one full set of logos, in pixels
      let x = 0
      let speed = 0 // pixels a second, to the left is negative
      let held = null // where the finger or mouse was last
      let last = 0
      let frame = 0
      const move = (by) => {
        x = (x + by) % wide
        if (x > 0) x -= wide
        row.style.transform = copy.style.transform = \`translateX(\${x}px)\`
      }
      const drift = (now) => {
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
        last = now
        if (!held) {
          const rest = strip.matches(':focus-visible') ? 0 : -wide / LOOP_SECONDS // still while the arrow keys are in charge
          speed += (rest - speed) * (1 - Math.exp(-dt * 2.5))
          move(speed * dt)
        }
        frame = requestAnimationFrame(drift)
      }
      new ResizeObserver(() => { wide = row.offsetWidth || 1; move(0) }).observe(row)
      new IntersectionObserver(([e]) => { // no work while nobody can see it
        cancelAnimationFrame(frame)
        if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(drift) }
      }).observe(strip)

      strip.addEventListener('pointerdown', (e) => {
        if (e.button || held) return
        strip.setPointerCapture(e.pointerId)
        held = { id: e.pointerId, x: e.clientX, time: e.timeStamp }
        speed = 0
      })
      strip.addEventListener('pointermove', (e) => {
        if (held?.id !== e.pointerId) return
        const by = e.clientX - held.x, dt = Math.max(1, e.timeStamp - held.time) / 1000
        speed += (by / dt - speed) * 0.4
        held = { id: e.pointerId, x: e.clientX, time: e.timeStamp }
        move(by)
      })
      const letGo = (e) => {
        if (held?.id !== e.pointerId) return
        if (e.timeStamp - held.time > 80) speed = 0 // it was held still before letting go
        speed = Math.max(-2500, Math.min(2500, speed))
        held = null
      }
      for (const type of ['pointerup', 'pointercancel']) strip.addEventListener(type, letGo)
      strip.addEventListener('wheel', (e) => {
        const by = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX
        if (Math.abs(by) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return // scrolling the page, not the logos
        e.preventDefault() // or a sideways scroll would also go back a page
        speed = 0
        move(-by)
      }, { passive: false })
      strip.addEventListener('keydown', (e) => {
        const way = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
        if (way) { e.preventDefault(); speed = way * 400 }
      })
      // Once the opening is over, put it away, or resizing the window or printing would play parts of it again.
      strip.addEventListener('animationend', () => document.documentElement.classList.remove('intro'))

      // Someone who scrolls before the opening is over shouldn't meet hidden text, so hurry it along.
      const hurry = () => { for (const a of document.getAnimations()) a.updatePlaybackRate(5) }
      for (const type of ['touchmove', 'wheel', 'keydown']) addEventListener(type, hurry, { once: true, passive: true })
      // Like the rest of the page (main.js), the lines at the top fade just before they slide under the header.
      const lines = [...document.querySelectorAll('.contact > *')]
      const fade = () => {
        const tops = lines.map((el) => el.getBoundingClientRect().top)
        lines.forEach((el, i) => { el.style.opacity = Math.min(1, Math.max(0, (tops[i] - 40) / 44)) })
      }
      addEventListener('scroll', fade, { passive: true })
      fade()
    }
  <\/script>
</body>
</html>
`].map(e=>new DOMParser().parseFromString(e,`text/html`)),i=(e,t)=>[...e.querySelectorAll(t)],a=(e,t)=>e.querySelector(t)?.textContent.trim()??``,o=(e,t)=>{document.querySelector(e).innerHTML=t},s=(e,t)=>`<a href="${e}">${t}</a>`,c=[{words:`cool things`,href:`#projects`,shape:`line`,box:`0 0 100 10`,path:`M1 4C30 2 68 3 99 3.5C70 4.500 45 6 28 8.500C50 7 72 7 90 7.500`},{words:`graphic design`,href:`./design.html`,shape:`ring`,box:`0 0 100 40`,path:`M62 3C30 0 2 7 2 21C2 34 26 39 52 38.500C80 38 98 31 98 19C98 7 74 1 38 4`},{words:`emergency medical responder`,href:`#resume`,shape:`wave`,box:`0 0 100 6`,path:`M0 3${`q1.250 -4 2.500 0t2.500 0`.repeat(20)}`}],l=a(t,`.about p`).replace(/\s*Scroll to[^.]*\./,``),u=i(t,`.interests li`).map(e=>e.textContent.trim().replace(/^[A-Z](?=[a-z])/,e=>e.toLowerCase())).join(`, `);o(`#about`,`<p class="intro">${(e=>c.reduce((e,{words:t,href:n,shape:r,box:i,path:a})=>e.replace(t,`<a class="mark ${r}" href="${n}">${t}<svg viewBox="${i}" preserveAspectRatio="none" aria-hidden="true"><path d="${a}" /></svg></a>`),e))(`${l} ${a(r,`.who`).replace(/^Science student at UBC and l/,`I’m also a l`)}`)}</p><p>Interested in ${u}.</p>`);var d=(e,{href:t},n)=>`<li><a href="${t}" aria-label="${e}" title="${e}">${n}</a></li>`,f=(e,t)=>{let n=r.querySelector(`.contact ${t}`);return d(e,n,n.querySelector(`svg`).outerHTML)};o(`#contact`,[f(`Email`,`[href^="mailto:"]`),f(`LinkedIn`,`[href*="linkedin"]`),f(`Behance`,`[href*="behance"]`),d(`GitHub`,t.querySelector(`.end [href*="github"]`),`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`)].join(``)),o(`#projects .inside`,i(n,`.detail`).map(e=>{let t=i(e,`.story dl > div`).filter(e=>!e.querySelector(`a`)),n=e.querySelector(`.demo`)?.dataset.src,r=[...i(e,`.story dd a`).map(e=>s(e.getAttribute(`href`),e.textContent)),...n?[s(n,`Try the demo`)]:[]],o=i(e,`.story section`).filter(e=>!/coming soon/i.test(e.textContent));return`<article>
    <h3>${a(e,`.title h1`)}</h3>
    <div>
      <p>${a(e,`.title p`)}</p>
      ${r.length?`<p class="links">${r.join(` `)}</p>`:``}
      <details class="more"><summary>Read more</summary>${o.map(e=>`<h4>${a(e,`h2`)}</h4>${i(e,`p`).map(e=>`<p>${e.innerHTML}</p>`).join(``)}`).join(``)}</details>
    </div>
    <dl>${t.map(e=>`<dt>${a(e,`dt`)}</dt><dd>${i(e,`dd`).map(e=>e.textContent).join(`, `)}</dd>`).join(``)}</dl>
  </article>`}).join(``));var p=e.filter(e=>e.only!==`home`);o(`#design ul`,p.map(({title:e,image:t},n)=>`<li><a href="${t.replace(`/work/`,`/work/large/`)}"><img src="${t}" alt="${e}" ${n>1?`loading="lazy"`:``} /></a></li>`).join(``));var m=document.querySelector(`#design ul`),[h,g]=i(document,`#design button`),_=0,v=()=>{o(`#design .controls p`,`<b>${_+1}/${p.length}</b> ${p[_].title}`)},y=e=>{let t=_;_=(_+e+p.length)%p.length,m.scrollTo({left:_*m.clientWidth,behavior:Math.abs(_-t)>1?`instant`:`auto`}),v()};h.addEventListener(`click`,()=>y(-1)),g.addEventListener(`click`,()=>y(1)),document.querySelector(`#design`).addEventListener(`keydown`,e=>{let t={ArrowLeft:-1,ArrowRight:1}[e.key];t&&(e.preventDefault(),y(t))});var b;m.addEventListener(`scroll`,()=>{clearTimeout(b),b=setTimeout(()=>{let e=Math.round(m.scrollLeft/m.clientWidth);e!==_&&(_=e,v())},120)},{passive:!0}),v();var x=i(r,`.resume section:not(.paper, .skills)`).map(e=>`<div class="part"><h3>${a(e,`h2`)}</h3><ul>${i(e,`.entry`).map(e=>`<li><b>${a(e,`h3`)}</b><span>${a(e,`p:not(.when)`)}</span><time>${a(e,`.when`)}</time></li>`).join(``)}</ul></div>`),S=i(r,`.skills .entry`).map(e=>`<li class="wide"><b>${a(e,`h3`)}</b><span>${a(e,`p`)}</span></li>`).join(``);o(`#resume .inside`,`${x.join(``)}<div class="part"><h3>Skills</h3><ul>${S}</ul></div><p class="links">${s(`./resume.html`,`Print or save as PDF`)}</p>`);var C=(e,t)=>{document.querySelector(`${e} .peek`).textContent=i(document,`${e} ${t}`).map(e=>e.textContent).join(`, `)};C(`#projects`,`article h3`),C(`#resume`,`.part h3`);var w=i(document,`.drops > details`),T=document.querySelector(`.full`),E=e=>{let t=w.find(t=>`#${t.id}`===e);t&&(t.open=!0)};for(let e of w)e.addEventListener(`toggle`,()=>{let t=e.open?e:w.find(e=>e.open);T.href=t?`./${t.id}.html`:`./index.html`});if(addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);t&&E(t.hash)}),addEventListener(`hashchange`,()=>E(location.hash)),location.hash){let e=document.documentElement;e.classList.add(`jump`),E(location.hash),document.getElementById(location.hash.slice(1))?.scrollIntoView(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.remove(`jump`)))}