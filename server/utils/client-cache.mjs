import crypto from 'crypto';

export default function setHeader(res, time, json) {
  json = JSON.stringify(json);
  const hash = crypto.createSHA256Hash(json);
  res.send(
    {
      'Cache-Control': `public, max-age=${time}`,
      'Etag': hash
    }
  );
}