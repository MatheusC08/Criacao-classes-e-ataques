class Hero {
    constructor(name = "Bruno", age = 27, classes = ["Warrior", "Mage", "Monk", "Ninja"]) {
        this.name = name
        this.age = age
        this.classes = classes
    }

    getWeapon(classes) {
        if (classes === "Warrior") {
            return "sword"
        } else if (classes === "Mage") {
            return "magic"
        } else if (classes === "Monk") {
            return "martial arts"
        } else if (classes === "Ninja") {
            return "shuriken"
        }
    }
}

const hero = new Hero()
const weapon = hero.getWeapon(hero.classes[2]) // Change the index to get different classes weapons
console.log(`The ${hero.classes[2]}, ${hero.name}, attacked with ${weapon}.`) // Change the index to get different classes weapons