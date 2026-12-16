export function GET({site}){return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','en/'].map(s=>'<url><loc>'+site.href+s+'</loc></url>').join('')+'</urlset>')}
