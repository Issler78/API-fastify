import { Task } from './../models/Task.js'

const db = new Task()

export async function index(request, response){
    const search = request.query.search ?? ''

    const tasks = await db.getAll(search)

    return response.json(tasks)
}

export async function store(request, response){
    const { title, description, status } = request.body

    // check the request values
    if (!title || title.trim() === ""){
        return response.status(400).send({ "error": "The title field is empty" })
    }

    if (typeof status !== "boolean"){
        return response.status(400).send({ "error": "The status field not is a boolean value" })
    }

    // create obj
    const data = {
        title: title,
        description: description ?? '',
        status: status ?? false
    }

    // send to model
    await db.store(data)

    return response.status(201).send()
}

export async function update(request, response){
    const id = request.params.id
    const body = { 
        title: request.body.title ?? undefined, 
        description: request.body.description ?? undefined, 
        status: request.body.status ?? undefined
    }



    // check if exists id param and if is a number
    if ((!id) || (!Number.isInteger(Number(id)))){
        return response.status(400).send({ "error": "The id param is empty or have another value" })
    }

    // check the request values
    if ((body.title !== undefined && typeof body.title !== "string") || (body.title !== undefined && body.title.trim() === "")){
        return response.status(400).send({ "error": "The title field is empty or not is valid" })
    }

    if (body.description !== undefined && typeof body.description !== "string"){
        return response.status(400).send({ "error": "The description field not is a valid value" })
    }

    if (body.status !== undefined && typeof body.status !== "boolean"){
        return response.status(400).send({ "error": "The status field not is a valid value" })
    }


    // create an object with values
    const data = {}

    // check if exists the param in the request.body, if exist, add in the data obj
    Object.entries(body).forEach(([key, value]) => {
        if (value !== undefined){
            // add value to data obj in your respective key
            data[key] = value
        }
    })

    await db.update(id, data)

    return response.status(204).send()
}

export async function destroy(request, response){
    const id = request.params.id

    // check if exists id param and if is a number
    if ((!id) || (!Number.isInteger(Number(id)))){
        return response.status(400).send({ "error": "The id param is empty or have another value" })
    }

    await db.destroy(id)

    return response.status(204).send()
}