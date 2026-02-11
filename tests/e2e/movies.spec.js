const { test , expect } = require('../support')

const data = require('../support/fixtures/movies.json')

const { executeSql } = require('../support/database')


test('deve poder cadastrar um novo filme', async ({ page }) => {

    //é importante estar logado
    const movie = data.create

    //executeSql(`DELETE FROM public.movies where title = '${movie.title}';`)
    const safeTitle = movie.title.replace(/'/g, "''");
    const result = await executeSql(
        `DELETE FROM public.movies WHERE title = '${safeTitle}';`
    )
      
    //console.log('DELETE afetou:', result.rowCount)

    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    //await page.movies.create(movie.title, movie.overview, movie.company, movie.release_year)
    await page.movies.create(movie)
    const message =`O filme '${movie.title}' foi adicionado ao catálogo.`
    await page.popup.haveText(message)


})

test ('deve poder remover um filme' , async ({page , request}) => {

    const movie = data.to_remove

    const safeTitle = movie.title.replace(/'/g, "''");
    //console.log('Teste' + safeTitle + movie)
    const result = await executeSql(
        `DELETE FROM public.movies WHERE title = '${safeTitle}';`
    )
      
    console.log('DELETE afetou:', result.rowCount)
    
    await request.api.postMovie(movie)

    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    

    //td[text() = "A Noite dos Mortos-Vivos"]/..//button
    await page.movies.remove(movie.title)
    const message ='Filme removido com sucesso.'
    await page.popup.haveText(message)
    

})

test('nao deve cadastrar quando os campos obrigatorios nao forem peernchidos', async ({ page }) => {
    
    await page.login.do('admin@zombieplus.com', 'pwd123', 'Admin')
    await page.movies.goForm()
    await page.movies.submit()

    await page.movies.alertHaveText([
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório'
    ])


    

}) 

test('nao deve cadastrar quando o titulo ja é duplicado', async ({ page , request }) => {

    
    //é importante estar logado
    const movie = data.duplicate
    
    const safeTitle = movie.title.replace(/'/g, "''");
    const result = await executeSql(
        `DELETE FROM public.movies WHERE title = '${safeTitle}';`
    )
      
    //console.log('DELETE afetou:', result.rowCount)
    await request.api.postMovie(movie)
    
    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    

    await page.movies.create(movie)
    const message =`O título '${movie.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`
    await page.popup.haveText(message)


})

test ('deve realizar busca pelo termo zumbi' , async ({page , request }) => {
    const movies = data.search

    for (const m of movies.data) {
        const safeTitle = m.title.replace(/'/g, "''");
    
        const result = await executeSql(
            `DELETE FROM public.movies WHERE title = '${safeTitle}';`
        )
    
        console.log('DELETE afetou:', result.rowCount)
    }

    for (const m of movies.data) {
        await request.api.postMovie(m)
    }

    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    await page.movies.search(movies.input)

    await page.movies.tableHave(movies.outputs)
}) 


/*
Usar o foreach em outros casos quando nao preciso garantir que os dados estao sendo excluidos

movies.data.forEach(async (m) => {
        const safeTitle = m.title.replace(/'/g, "''");
        const result = await executeSql(
            `DELETE FROM public.movies WHERE title = '${safeTitle}';`
        )
        console.log('DELETE afetou:', result.rowCount)
    })

movies.data.forEach(async (m) => {
        await request.api.postMovie(m)
    })

*/
