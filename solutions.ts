//solution 1
const filterEvenNumbers = (numbers : number[]):number[] => {
    return numbers.filter((n)=>n%2 ===0);
}

// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));


//solution 2
const reverseString = (s:string):string=>{
    return s.split("").reverse().join("");
}

// console.log(reverseString("typescript"));


//solution 3
type StringOrNumber = string | number;

const checkType = (T:string|number):string =>{
    if(typeof(T)==="number")return "Number";
    else if (typeof(T)==="string")return "String";
    return "Other";
}

// console.log(checkType("Hello"));
// console.log(checkType(42));


//solution 4
const getProperty = <T, K extends keyof T>(obj:T, key: K):T[K]=>{
    return obj[key];
}

// const user = { id: 1, name: "John Doe", age: 21 };
// console.log(getProperty(user, "age"));


//solution 5
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    // isRead?: boolean;
}

// const toggleReadStatus = (book:Book):Book=>{
//     book.isRead = !book.isRead;
//     return book;
// }

const toggleReadStatus = (book:Book):Book & {isRead:boolean} => {
    return {...book, isRead : true};
}

// console.log(toggleReadStatus(toggleReadStatus(myBook)));
// console.log(toggleReadStatus(myBook));

//solution6

class Person {
    name: string;
    age: number;

    constructor(name:string, age:number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person{
    grade: string;

    constructor(name:string,age:number,grade:string){
        super(name,age);
        this.grade = grade;
    }
    getDetails():string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}


// const student = new Student("Alice", 20, "A");
// console.log(student.getDetails());


const getIntersection = (a1:number[], a2: number[]):number[] =>{

    const st = new Set(a2);
    return a1.filter((n)=>st.has(n));
}

// console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));