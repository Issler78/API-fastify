import { index, store, update, destroy } from "./../controllers/TaskController.js";

// define routes
export default async function task_routes(app){
    app.get('/tasks', index)
    app.post('/tasks', store)
    app.put('/tasks/:id', update)
    app.delete('/tasks/:id', destroy)
}