require('dotenv').config()
const {Pool} = require('pg')



const DbConfig = {
    user: process.env.DB_USER,
    host: process.env.DB_HOST, 
    database: process.env.DB_DATABASE,
    password:  process.env.DB_PASSWORD, 
    port:  process.env.DB_PORT
}

export async function executeSql(sqlScript) {
    const pool = new Pool(DbConfig)
    const client = await pool.connect()


    try {
        

        const result = await client.query(sqlScript)
        console.log(result.rows + sqlScript)

        return result
    
    }
    catch (error) {
        console.log('Erro ao executar SQL:')
        console.log('Mensagem:', error.message)  // sempre existe
        console.log('Código:', error.code || 'N/A')
        console.log('Detalhe:', error.detail || 'N/A')
        console.log('Stack:', error.stack)       // para ver de onde veio
        throw error
    }
    finally {
        client.release()
        await pool.end()
    }

}
