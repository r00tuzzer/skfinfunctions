const { app } = require('@azure/functions');

app.http('helloWorld', {
    methods: ['GET', 'POST'],
    authLevel: 'function',
    handler: async (request, context) => {
        context.log('HelloWorld function triggered.');

        const name = request.query.get('name')
            || (await request.json().catch(() => ({}))).name
            || 'World';

        return {
            status: 200,
            body: `Hello, ${name}!`
        };
    }
});
