const {test, expect} = require('@playwright/test');

 async function login(page) {
    //abrir la aplicacion
    await page.goto('/');
    await page.getByLabel('Usuario').fill('admin');
    await page.getByLabel('Contraseña').fill('prueba123');

    //presionar el baton 
    await page.getByRole('button',{
        name: 'Iniciar sesión'
    }).click();

    await expect(page.getByText('admin')).toBeVisible();
} 

//prueba1
test(' Validación del proceso de autenticación',async ({page})=>{
    await page.goto('/');
    await expect(page.getByRole('alert')).not.toBeVisible();
    await page.getByLabel('Usuario').fill('usuarioIncorrecto');
    await page.getByLabel('Contraseña').fill('contraseñaIncorrecta');
    await page.getByRole('button',{
        name: 'Iniciar sesión'
    }).click();
    await expect(page.getByRole('alert')).toHaveText('Credenciales incorrectas.');

    await page.getByLabel('Usuario').fill('admin');
    await page.getByLabel('Contraseña').fill('prueba123');
    await page.getByRole('button',{
        name: 'Iniciar sesión'
    }).click();

    await expect(page.getByRole('alert')).not.toBeVisible();
    await expect(page.getByRole('heading',{
        name: 'Iniciar sesión'
    })).not.toBeVisible();
})

//prueba 2
//El nombre es obligatorio.
//El valor debe ser un entero entre 1 y 100.

test('Validación de datos del formulario',async({page})=>{
    await login(page);
    await page.getByLabel('Cantidad').fill('1')
    await page.getByRole('button',{
        name: 'Registrar'
    }).click();
    await expect(page.getByRole('alert')).toHaveText('El nombre es obligatorio.');

    await page.getByLabel('Nombre del producto').fill('Teclado - Villarreal Evelyn')
    await page.getByLabel('Cantidad').fill('101')
    await page.getByRole('button',{
        name: 'Registrar'
    }).click();
    await expect(page.getByRole('alert')).toHaveText('El valor debe ser un entero entre 1 y 100.');
    await expect(page.getByText('Teclado - Villarreal Evelyn')).not.toBeVisible();
})

//prueba 3
test('Registro exitoso de un producto',async({page})=>{
    await login(page);
    await page.getByLabel('Nombre del producto').fill('Teclado - Villarreal Evelyn')
    await page.getByLabel('Cantidad').fill('100')
    await page.getByRole('button',{
        name: 'Registrar'
    }).click();
//Registro creado correctamente.
    await expect(page.locator('#message')).toHaveText('Registro creado correctamente.');
    await expect(page.getByText('Teclado - Villarreal Evelyn')).toBeVisible();
    await page.getByRole('button',{
        name: 'Disponibles'
    }).click();
    await expect(page.getByText('Teclado - Villarreal Evelyn')).toBeVisible();

    await expect(page.getByLabel('Nombre del producto')).toBeEmpty();
    await expect(page.getByLabel('Cantidad')).toBeEmpty();
})

//prueba 4

test('Cambio de estado y filtrado de productos', async ({ page }) => {
    await login(page);

    await page.getByLabel('Nombre del producto').fill('Teclado - Villarreal Evelyn');
    await page.getByLabel('Cantidad').fill('2');
    await page.getByRole('button', { name: 'Registrar' }).click();

    await page.getByLabel('Nombre del producto').fill('Monitor - Villarreal Evelyn');
    await page.getByLabel('Cantidad').fill('3');
    await page.getByRole('button', { name: 'Registrar' }).click();

    await expect(page.getByText('Teclado - Villarreal Evelyn')).toBeVisible();
    await expect(page.getByText('Monitor - Villarreal Evelyn')).toBeVisible();

    const teclado = page.locator('#records li').filter({
        hasText: 'Teclado - Villarreal Evelyn'
    });

    await teclado.getByRole('button', { name: 'Marcar agotado' }).click();

    await page.getByRole('button', { name: 'Agotados' }).click();

    await expect(page.getByText('Teclado - Villarreal Evelyn')).toBeVisible();
    await expect(page.getByText('Monitor - Villarreal Evelyn')).not.toBeVisible();
});

test('Eliminación selectiva de productos', async ({ page }) => {
    await login(page);

    await page.getByLabel('Nombre del producto').fill('Teclado - Villarreal Evelyn');
    await page.getByLabel('Cantidad').fill('2');
    await page.getByRole('button', { name: 'Registrar' }).click();

    await page.getByLabel('Nombre del producto').fill('Monitor - Villarreal Evelyn');
    await page.getByLabel('Cantidad').fill('3');
    await page.getByRole('button', { name: 'Registrar' }).click();

    await expect(page.getByText('Teclado - Villarreal Evelyn')).toBeVisible();
    await expect(page.getByText('Monitor - Villarreal Evelyn')).toBeVisible();

    const teclado = page.locator('#records li').filter({
        hasText: 'Teclado - Villarreal Evelyn'
    });

    await teclado.getByRole('button', { name: 'Eliminar' }).click();

    await expect(page.getByText('Teclado - Villarreal Evelyn')).not.toBeVisible();
    await expect(page.getByText('Monitor - Villarreal Evelyn')).toBeVisible();
});