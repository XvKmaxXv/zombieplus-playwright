const { test } = require('../support')

const data = require('../support/fixtures/movies.json')

const { executeSql } = require('../support/database')


test('deve poder cadastrar um novo filme', async ({ page }) => {

    //é importante estar logado
    const movie = data.create

    //executeSql(`DELETE FROM public.movies where title = '${movie.title}';`)
    const safeTitle = movie.title.replace(/'/g, "''");
    executeSql(`DELETE FROM public.movies WHERE title = '${safeTitle}';`)

    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    //await page.movies.create(movie.title, movie.overview, movie.company, movie.release_year)
    await page.movies.create(movie)
    await page.toast.containText('Cadastro realizado com sucesso!')


})

test('nao deve cadastrar quando os campos obrigatorios nao forem peernchidos', async ({ page }) => {
    
    await page.login.do('admin@zombieplus.com', 'pwd123', 'Admin')
    await page.movies.goForm()
    await page.movies.submit()

    await page.movies.alertHaveText([
        'Por favor, informe o título.',
        'Por favor, informe a sinopse.',
        'Por favor, informe a empresa distribuidora.',
        'Por favor, informe o ano de lançamento.',
    ])


    

}) 

test('nao deve cadastrar quando o titulo ja é duplicado', async ({ page }) => {


    //é importante estar logado
    const movie = data.duplicate
    const safeTitle = movie.title.replace(/'/g, "''");
    executeSql(`DELETE FROM public.movies WHERE title = '${safeTitle}';`)



    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    //await page.movies.create(movie.title, movie.overview, movie.company, movie.release_year)
    await page.movies.create(movie)
    
    await page.toast.containText('Cadastro realizado com sucesso!')

    await page.movies.create(movie)
    await page.toast.containText('Este conteúdo já encontra-se cadastrado no catálogo')


})
