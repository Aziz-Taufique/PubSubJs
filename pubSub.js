class Pubsub {
    constructor(){
        this.subscribers = {};
    }

    subscribe(event, callback){
        if(!this.subscribers[event]){
            this.subscribers[event] = [];
        }
        this.subscribers[event].push(callback);

        return () => this.unsubscribe(event, callback)
    }

    unsubscribe(event, callback){
        if(!this.subscribers[event]) return; 
        this.subscribers[event] = this.subscribers[event].filter(cb => cb !== callback)

    }

    publish(event, data){
        if(!this.subscribers[event]) return;
        this.subscribers[event].forEach(callback => callback(data));
    }
}

const pb = new Pubsub();

const unsubscribeShoes1 = pb.subscribe("shoes", (data) => console.log("Subscriber 1 of shoe ", data))
const unsubscribeShoes2 = pb.subscribe("shoes", (data) => console.log("Subscriber 2 of shoe ", data))


pb.publish("shoes", {shoeName: "Nike"})

unsubscribeShoes1 ()

pb.publish("shoes", {shoeName: "Nike"})