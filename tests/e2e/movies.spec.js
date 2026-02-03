const { test } = require('../support')

const data = require('../support/fixtures/movies.json')

const {executeSql} = require('../support/database')


test('deve poder cadastrar um novo filme', async ({ page}) => {
    
    //é importante estar logado
    const movie = data.create

    //executeSql(`DELETE FROM public.movies where title = '${movie.title}';`)
    const safeTitle = movie.title.replace(/'/g, "''");
    executeSql(`DELETE FROM public.movies WHERE title = '${safeTitle}';`)

    await page.login.visit()
    await page.login.submit('admin@zombieplus.com' , 'pwd123')
    await page.movies.isLoggedIn() 
    await page.movies.create(movie.title , movie.overview , movie.company , movie.release_year)
    await page.toast.containText('Cadastro realizado com sucesso!')
    


})
