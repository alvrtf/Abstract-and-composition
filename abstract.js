// class Animal{
//     constructor() {
//         if (new.target === Animal) {
//             throw new Error("Animasi adalah abstract class, tidak bisa di instalasi!");
//         }
//     }

//     makeSound() {
//         throw new Error("Harus diimplementasikan di subclass!");
//     }
// }

// class Dog extends Animal {
//     makeSound() {
//         return "Woof!";
//     }
// }

// class Cat extends Animal {
//     makeSound() {
//         return "Meow!";
//     }
// }

// let d = new Dog();
// console.log(d.makeSound());

// let a = new Animal(); //error


// BARUUUUUUUUUU

class engine {
    start () {
        console.log("Mesin nyala");
    }
}

class GPS {
    navigasi(){
        console.log("Navigasi...");
    }
}

class Car {
    constructor() {
        this.engine = new engine();
    }
    drive() {
        this.engine.start();
        this.gps.navigasi();
        console.log("Mobil jalan");
    }
}

let car = new Car();
car.drive();