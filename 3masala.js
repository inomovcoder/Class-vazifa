class Product{
    constructor(id,name,price,stock){
        this.id = id
        this.name = name
        this.price = price
        this.stock = stock
    }
}

class Cart{
    constructor(){
        this.products = []
    }
    addProduct(product,quantity){
        if(product.stock >= quantity){
            this.products.push({
                product: product,
                quantity: quantity
            })
        }
        else{
            return "Maxsulot yetarli emas!"
        }
    }
    deleteProduct(id){
        this.products=this.products.filter(item => item.product.id !== id)
        
    }
    updateQuantitiy(id,newQuantity){
        const item = this.products.find(item => item.product.id === id)

        if(!item){
            return "Mahsulot yo'q!"
        }
        if(newQuantity > item.product.stock){
            return "Mahsulot soni yetarli emas!"
        }else{
            item.quantity = newQuantity
        }
    }
    getTotal() {
    return this.products.reduce((total, item) => {
        return total + item.product.price * item.quantity
    }, 0)
}
}

class User{
    constructor(name){
        this.name = name
        this.cart = new Cart()
    }
    addToCart(product, quantity) {
    this.cart.addProduct(product, quantity)
}
}
class Order {
    constructor(user) {
        this.user = user
        this.items = user.cart.products
        this.total = user.cart.getTotal()
        this.status = "pending"
    }
    updateStatus(newStatus) {
    this.status = newStatus
}
}



const phone = new Product(1, "Phone", 300, 5)
const laptop = new Product(2, "Laptop", 700, 3)

const user = new User("Ali")

user.addToCart(phone, 2)
user.addToCart(laptop, 1)

console.log("Savat:", user.cart.products)

console.log("Umumiy summa:", user.cart.getTotal())

user.cart.deleteProduct(2)

console.log("O'chirilgandan keyin:", user.cart.products)

user.cart.updateQuantitiy(1, 3)

console.log("Yangi summa:", user.cart.getTotal())

const order = new Order(user)

console.log("Buyurtma:", order)

order.updateStatus("confirmed")

console.log("Buyurtma holati:", order.status)