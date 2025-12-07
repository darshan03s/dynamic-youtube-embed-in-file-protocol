import { createServer } from 'node:http';

function getEmbedHtml(embedUrl) {
  return `
  <!DOCTYPE html>
<html style="margin:0; padding:0; background:black;">
  <head>
    <meta charset="UTF-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: black;
      }
      iframe {
        aspect-ratio: 16/9;
        border: black;
        outline: black;
      }
    </style>
  </head>
  <body>
    <iframe
      src="${embedUrl}"
      allowfullscreen
      frameborder="0"
      scrolling="no"
    ></iframe>
  </body>
</html>
  `
}

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const ytUrl = url.searchParams.get('yt')
  const videoId = new URL(ytUrl).searchParams.get('v')
  const embedUrl = `https://www.youtube.com/embed/${videoId}`
  const embedHtml = getEmbedHtml(embedUrl)
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(embedHtml);
});

server.listen(3000, () => {
  console.log('Local player on http://localhost:3000');
});
