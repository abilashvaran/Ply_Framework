import {test,expect} from '@playwright/test'


test('Api validation', async ({request}) => {
    const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');   //GET - retreive the resource
    const reBody = await res.json();
    console.log(reBody);
    await expect(res.status()).toBe(200)
    console.log("Status Code: "+res.status())
    
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', //POST - Create resource
        {
        data: {
            title: 'API Test',
            body: 'bar',
            userId: 1,
        }, 
        headers : {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
    await expect(response.status()).toBe(201);
    const resBody = await response.json();
    expect(resBody.title).toBe("API Test");
    console.log(resBody);
    console.log("Status Code: "+response.status())

    const res_put = await request.put('https://jsonplaceholder.typicode.com/posts/1', //PUT - Update the entire resource
        {
        data: {
             id: 1,
             title: 'Abilashvaran',
             body: 'bar',
             userId: 1

        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    })
    await expect(res_put.status()).toBe(200)
    const putBody = await res_put.json();
    console.log(putBody);
    console.log("Status Code: "+res_put.status());

    const res_patch = await request.patch('https://jsonplaceholder.typicode.com/posts/1', //PATCH - Partially updates the resource
        {
            data: {
                title: 'Abilash',
            },
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            }
        }
    )
    await expect(res_patch.status()).toBe(200)
    const patchBody = await res_patch.json();
    console.log(patchBody);
    console.log("Status Code: "+res_patch.status());

    const res_delete = await request.delete('https://jsonplaceholder.typicode.com/posts/1'); //DELETE - Delete the entire resource

    const deleteBody = await res_delete.json();
    console.log(deleteBody);
    await expect(res_delete.status()).toBe(200)
    console.log("Status Code: "+res_delete.status())
})

