import { sql } from './../database/db.js'

export class Task{
    async getAll(search){
        try{
            const tasks = search != '' ? await sql`SELECT * FROM tasks WHERE title ILIKE ${'%' + search + '%'};` : await sql`SELECT * FROM tasks;`

            return tasks
        } catch(err){
            return { "error": err }
        }
    }

    async store({ title, description, status }){
        try{
            await sql`INSERT INTO tasks (title, description, status) VALUES (${title}, ${description}, ${status});`
        } catch(err){
            return { "error": err }
        }
    }

    async update(id, data){
        try{
            await sql`UPDATE tasks SET ${sql(data)} WHERE id = ${id};`
        } catch(err){
            return { "error": err }
        }
    }

    async destroy(id){
        try{
            await sql`DELETE FROM tasks WHERE id = ${id};`
        } catch(err){
            return { "error": err }
        }
    }
}