class Book{
    constructor(title,author,year){
        this.title = title,
        this.author = author,
        this.year = year
    }
    getInfo(){
        return `Kitob: ${this.title},
                Muallif: ${this.author},
                Yili: ${this.year}`

    }
}

const book1 = new Book("JavaScript","Ali",2025)

console.log(book1.getInfo());

