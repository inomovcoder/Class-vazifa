class BankAccaunt{
    #balance = 0

    constructor(owner){
        this.owner = owner
    }
    deposite(amaount){
        if(amaount <=0){
            return "Error"
        }
        else{
            this.#balance += amaount
        }
    }
    withdraw(amaount){
        if(amaount > this.#balance || amaount <= 0){
             console.log("Pul yechib bo'lmadi!");
             
        }
        else{
            this.#balance -= amaount
            console.log(`${amaount} pul yechildi!`);
            
        }
    }
    getBalance(){
        return this.#balance
    }
}

const owner1 = new BankAccaunt("Ali")
owner1.deposite(5000)
owner1.withdraw(20000)
console.log(owner1.owner);

console.log(owner1.getBalance());

