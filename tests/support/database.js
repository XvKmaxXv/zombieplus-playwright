const {Pool} = require('pg')


const DbConfig = {
    user: 'postgres',
    host: 'localhost' , 
    database: 'zombieplus' ,
    password: 'pwd123' , 
    port: 5432
}

export async function executeSql(sqlScript) {

    try {
        
        const pool = new Pool (DbConfig)
        const client = await pool.connect()
    
        const result = await client.query(sqlScript)
        console.log(result.rows)
    
    }
    catch (error) {
        console.log('Erro ao executar SQL:')
        console.log('Mensagem:', error.message)  // sempre existe
        console.log('Código:', error.code || 'N/A')
        console.log('Detalhe:', error.detail || 'N/A')
        console.log('Stack:', error.stack)       // para ver de onde veio
    }

}
