import crypto from 'crypto';

export default function setHeader(res, time, json) {
  json = JSON.stringify(json);
  const hash = createSHA256Hash(json);
  res.set(
    {
      'Cache-Control': `public, max-age=${time}`,
      'Etag': hash
    }
  );
}

// https://www.geeksforgeeks.org/javascript/how-to-create-hash-from-string-in-javascript/
function createSHA256Hash(inputString) {
  const hash = crypto.createHash('sha256');
  hash.update(inputString);
  return hash.digest('hex');
}