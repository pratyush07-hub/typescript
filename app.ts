// let arr: number[] = [1,2,3,4,5];
//Tuples
// let arr: [string, number] = ["harsh", 23];

// enumerations
// enum UserRoles{
//     ADMIN = "admin",
//     GUEST = "guest",
//     "SUPER_ADMIN" = "super_admin"
// }

// UserRoles.ADMIN


// classes
// class Device{
//     name = "Hp";
//     price = 12000;
//     category = "digital"
// }

// let d1 = new Device();
// let d2 = new Device();

// console.log(`${d1.name}, ${d2.name}`);

//Constructor
// class BottleMaker{
//     private halwa: string = "halwa";
//     constructor(public name: string){ }
// }
// class MetalBottleMaker extends BottleMaker{
//     constructor(public name: string){ 
//         super(name);
//     }
//     getValue(){
//         console.log(this.name, this.halwa)
//     }
// }

// let b1 = new MetalBottleMaker("Milton")

// class HumanMaker{
//     age = 0;
//     constructor(public name: string, public gender: string = "no", public isHandsome: boolean){
//         if(!gender){
//             this.gender = "none";
//         }
//      }
// }

// let a1 = new HumanMaker("hari","male",true)
// let a2 = new HumanMaker("kelu", "",true)

// a1.name = "guru"  // name is changed



// ReadOnly 
// class BottleMaker{
//     constructor(public readonly name: string){ }

//     changeName(){
//         this.name = "kela";
//     }
// }


// let b1 = new BottleMaker("Milton")
// b1.changeName();

//Getters & Setters
// class User{
//     constructor(public name: string, public age: number){ }

//     getName(){
//         return this.name;
//     }
//     setName(value: string){
//         this.name = value;
//     }
// }

// let u1 = new User("Harishji", 27)

// class User{
//     constructor(private _name: string, public age: number){ }

//     get name(){
//         return this._name;
//     }
//     set name(value: string){
//         this._name = value;
//     }
// }

// let u1 = new User("Harishji", 27)
// u1.name = "kela"

// static members
// class App{
//     static version = 1.0
// }

// functions
function greet(name: string, callback: () => void){
    callback()
}

greet("Pratyush", () => {
    console.log("hello")
})