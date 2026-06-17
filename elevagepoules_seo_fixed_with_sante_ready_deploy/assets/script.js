// Google Analytics
const gaScript = document.createElement('script');
gaScript.async = true;
gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-YYDMZG03EC';
document.head.appendChild(gaScript);

window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-YYDMZG03EC');


// SEARCH SYSTEM
const search = document.querySelector('[data-search]');

if (search) {

  // ALL ARTICLES
  const articles = [
    { title: "Incubation des oeufs", url: "/categories/incubation.html" },
    { title: "Races de poules", url: "/categories/races.html" },
    { title: "Équipement élevage", url: "/categories/equipement.html" },
    { title: "Rentabilité élevage", url: "/categories/rentabilite.html" },
    { title: "Australorp", url: "/articles/australorp-ou-fayoumi-quelle-race-choisir.html" },
    { title: "Fayoumi", url: "/articles/rhode-island-red-avantages-et-inconvenients.html" },
    { title: "Couveuse automatique", url: "/articles/meilleure-couveuse-pour-debutants-comment-choisir.html" },
    { title: "Température incubation", url: "/articles/temperature-oeufs-couveuse-consequences.html" },
    { title: "Ponte des poules", url: "/articles/comment-augmenter-naturellement-la-production-d-oeufs.html" },
    { title: "Poulailler économique", url: "/articles/comment-construire-un-poulailler-economique.html" }
  ];

  // CREATE RESULTS BOX
  const resultsBox = document.createElement('div');
  resultsBox.style.background = '#1f5f3b';
  resultsBox.style.marginTop = '10px';
  resultsBox.style.borderRadius = '12px';
  resultsBox.style.padding = '10px';
  resultsBox.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
  resultsBox.style.display = 'none';

  search.parentElement.appendChild(resultsBox);

  search.addEventListener('input', () => {

    const q = search.value.toLowerCase().trim();

    resultsBox.innerHTML = '';

    if (q.length < 2) {
      resultsBox.style.display = 'none';
      return;
    }

    const matches = articles.filter(article =>
      article.title.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      resultsBox.innerHTML =
'<p style="color:white;font-weight:600;">Aucun résultat trouvé.</p>';
    } else {

      matches.forEach(match => {

        const a = document.createElement('a');

        a.href = match.url;
        a.textContent = match.title;

        a.style.display = 'block';
        a.style.padding = '10px';
        a.style.borderBottom = '1px solid #eee';
        a.style.color = '#000000';
        a.style.fontWeight = '600';
        a.style.textDecoration = 'none';

        resultsBox.appendChild(a);

      });

    }

    resultsBox.style.display = 'block';

  });

}