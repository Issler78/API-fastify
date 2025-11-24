import fastify from "fastify";
import task_routes from "./http/routes/taskRoutes.js";

try{
    // start fastify
    const app = fastify()

    // register routes
    app.register(task_routes, { prefix: '/api' })

    // start server of the application
    app.listen({
        port: 8000
    })
} catch (err){
    console.log('Error: ' + err)
    process.abort()
}