const { test } = require('../support')


test('Deve Logar como administrador' , async ({page})=> {

    await page.login.visit()
    await page.login.submit('admin@zombieplus.com' , 'pwd123')
    await page.login.isLoggedIn('Admin') 

})

test('Logar com email e senha errado' , async ({page})=> {

    await page.login.visit()
    await page.login.submit('admin@zombieplus.com' , 'pwd1234')
    
    const message = 'Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
    await page.toast.containText(message)
})

test('Logar com email em braco' , async ({page})=> {

    await page.login.visit()
    await page.login.submit('' , '123')
    
    const message = 'Campo obrigatório'
    await page.login.alertHaveText(message)
})

test('Logar com senha em branco' , async ({page})=> {

    await page.login.visit()
    await page.login.submit('papi@gmail.com' , '')
    const message = 'Campo obrigatório'
    await page.login.alertHaveText(message)
})

test('Logar com email e senha em branco' , async ({page})=> {

    await page.login.visit()
    await page.login.submit('' , '')
    await page.login.alertHaveText(['Campo obrigatório' , 'Campo obrigatório'] )
})

test('Logar com credenciais incorretas.' , async ({page})=> {

    await page.login.visit()
    await page.login.submit('www.matheus@teste.com' , '123')

    const message = 'Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
    await page.login.alertHaveTextToast(message)
})
