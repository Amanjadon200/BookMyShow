import {Kafka} from'kafkajs';
const kafka =new Kafka({
    clientId:"bookmyshow",// used for logging by kafka broker it unique id for each client(server in this case node app)
            //client.id is a logical identifier used by Kafka brokers for client-level metrics, logging, and quota enforcement; it does not affect message delivery or partition assignment.
    brokers:["kafka1:9092","kafka2:9092"]
});
exports={
    producer:kafka.producer(),
    consumer:(groupId)=>kafka.consumer({groupId})
};