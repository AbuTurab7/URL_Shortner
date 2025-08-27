import {db} from "../config/db-client.js"

export async function getLinks() {
  const [rows] = await db.execute(`SELECT * FROM url_shortner`);
  return rows;
}

export async function saveToFile({ url, shortCode }) {
  return await db.execute(`INSERT INTO url_shortner(url , shortCode) VALUES(? , ?)` , [url, shortCode    ]);
}

export async function getShortLinks(shortCode) {
  const [rows] = await db.execute(`SELECT * FROM  url_shortner WHERE shortCode=shortCode`);
  if(rows.length > 0){
    return rows[0];
  } else {
    return null;
  }
}
