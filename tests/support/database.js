const { Pool } = require('pg')

async function executeSql(sql, params) {
  const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  })

  try {
    return await pool.query(sql, params)
  } finally {
    await pool.end()
  }
}

export async function deleteLeads() {
  await executeSql('DELETE FROM public.leads')
}

export async function deleteMovies(...titles) {
  await executeSql('DELETE FROM public.movies WHERE title = ANY($1)', [titles])
}

export async function deleteSeries(...titles) {
  await executeSql('DELETE FROM public.tvshows WHERE title = ANY($1)', [titles])
}
