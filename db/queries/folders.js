import db from "#db/client";

export async function getFolders() {
  const sql = `
    SELECT *
    FROM folders
    ORDER BY id;
  `;

  const { rows } = await db.query(sql);

  return rows;
}

export async function getFolder(id) {
  const sql = `
    SELECT
      folders.id,
      folders.name,
      COALESCE(
        json_agg(files) FILTER (WHERE files.id IS NOT NULL),
        '[]'
      ) AS files
    FROM folders
    LEFT JOIN files
      ON folders.id = files.folder_id
    WHERE folders.id = $1
    GROUP BY folders.id;
  `;

  const { rows } = await db.query(sql, [id]);

  return rows[0];
}
