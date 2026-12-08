class Vehicle{
    constructor(brand,model,pricePerDay){
        this.brand = brand
        this.model = model
        this.pricePerDay = pricePerDay
    }
    calculatePrice(days){
        return this.pricePerDay * days
    }
    rent(days){
       return this.calculatePrice(days)
    }
}


class Car extends Vehicle{}
class Motorcycle extends Vehicle{
    rent(days){
        return this.calculatePrice(days) * 0.9
    }
}

class Truck extends Vehicle{
    rent(days){
        return this.calculatePrice(days) * 1.2
    }
}

const car1 = new Car("Chevrolet","Spark",100_000)
const moto = new Motorcycle("BMW","SSS3",100_000)
const  kamaz = new Truck("Volvo","yuk53",100_000)

console.log(kamaz.rent(3));
console.log(car1.rent(3));
console.log(moto.rent(3));
