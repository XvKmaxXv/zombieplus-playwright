const { test , expect } = require('../support')

const data = require('../support/fixtures/series.json')

const { executeSql } = require('../support/database')
const { request } = require('http')


test ('deve poder cadastrar novas series' , async ({page}) =>{

    const series = data.create

    for (const s of series.data) {
        const safeTitle = s.title.replace(/'/g, "''");
    
        const result = await executeSql(
            `DELETE FROM public.tvshows WHERE title = '${safeTitle}';`
        )
    
        console.log('DELETE afetou:', result.rowCount)
    }

    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')

    await page.series.acessSeries()

    for (const s of series.data) {
        await page.series.create(s)
        const message =`A série '${s.title}' foi adicionada ao catálogo.`
        await page.popup.haveText(message)

        await page.popup.clickOkPoup()

    }

})

test ('deve poder remover uma serie' , async ({page , request}) => {

    const serie = data.to_remove    
    const safeTitle = serie.title.replace(/'/g, "''");
    
    const result = await executeSql(
        `DELETE FROM public.tvshows WHERE title = '${safeTitle}';`
    )
    console.log('DELETE afetou:', result.rowCount)

    await request.api.postSerie(serie)

    await page.login.do('admin@zombieplus.com', 'pwd123' , 'Admin')
    await page.series.acessSeries()
    await page.series.remove(serie.title)
    //const message ='Filme removido com sucesso.'
    //await page.popup.haveText(message)
    

})

test ('nao deve cadastra quando os campos obrigatorios nao forem preenchidos' , async ({page})=>{

    await page.login.do('admin@zombieplus.com', 'pwd123', 'Admin')
    await page.series.acessSeries()
    await page.series.goForm()
    await page.series.submit()

    await page.series.alertHaveText([
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório (apenas números)'
    ])


})

test ('nao deve cadastra quando o titulo ja é duplicado' , async ({page,request})=>{
    
    const serie = data.duplicate
    
    const safeTitle = serie.title.replace(/'/g, "''");
    const result = await executeSql(
        `DELETE FROM public.tvshows WHERE title = '${safeTitle}';`
    )
    await request.api.postSerie(serie)
    //console.log('DELETE afetou:', result.rowCount)
    await page.login.do('admin@zombieplus.com', 'pwd123', 'Admin')
    await page.series.acessSeries()
    await page.series.create(serie)
    const message =`O título '${serie.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`
    await page.popup.haveText(message)

}) 

test ('deve realizar a busca pelo termo walking' , async({page,request})=>{

    const series = data.search

    for (const s of series.data) {
        const safeTitle = s.title.replace(/'/g, "''");
    
        const result = await executeSql(
            `DELETE FROM public.tvshows WHERE title = '${safeTitle}';`
        )
    
        console.log('DELETE afetou:', result.rowCount)
    }

    for (const s of series.data) {
        await request.api.postSerie(s)
    }

    await page.login.do('admin@zombieplus.com', 'pwd123', 'Admin')
    await page.series.acessSeries()
    await page.series.search(series.input)
    await page.series.tableHave(series.output)


})
