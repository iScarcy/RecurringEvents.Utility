const amqp = require('amqplib');
const { rabbit } = require('../config/config');
const fs = require('fs').promises;
const path = require('path');

async function startEventiConsumer() {
    
    const connection = await amqp.connect({
        protocol: 'amqp',
        hostname: rabbit.HostName,
        port: rabbit.Port,
        username: rabbit.UserName,
        password: rabbit.Password,
        vhost: rabbit.VirtualHost
    });

    const channel = await connection.createChannel();

    await channel.assertExchange(
        rabbit.exchangeEventi,
        'direct',
        { durable: true }
    );

    await channel.assertQueue('Eventi', {
        durable: true
    });

    await channel.bindQueue(
        'Eventi',
        'eventi.exchange',
        'eventi'
    );

    await channel.prefetch(1);

    await channel.consume('Eventi', async (message) => {
        if (!message) return;

        try {
            const payload = JSON.parse(
                message.content.toString()
            );

            console.log('Eventi ricevuti:', payload);
           // var message = JSON.parse(payload);
            // Invoca il servizio applicativo
           // await aggiornaEventi(payload.events);

            const jsonArray = payload.events;
            await fs.writeFile(
                path.join(__dirname, '..', 'EventSource.json'),
                JSON.stringify(jsonArray, null, 2),
                'utf8'
            );

            // Conferma la ricezione
            channel.ack(message);

        } catch (error) {
            console.error('Errore consumer:', error);

            // In produzione: configurare una Dead Letter Queue
            channel.nack(message, false, false);
        }
    });
}

module.exports = { startEventiConsumer };