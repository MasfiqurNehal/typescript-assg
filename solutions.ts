// Problem 1: Filter Even Numbers
type StringOrNumber = string | number;

function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((number) => number % 2 === 0);
}


// Problem 2: Reverse String

function reverseString(text: string): string {
  return text.split("").reverse().join("");
}


// Problem 3: Type Guard

function checkType(value: StringOrNumber): string {
  if (typeof value === "string") {
    return "String";
  }

  return "Number";
}


// Problem 4: Generic getProperty

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}


// Problem 5: Book Interface

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    ...book,
    isRead: true,
  };
}


// Problem 6: Classes & Inheritance

class Person {
  constructor(
    public name: string,
    public age: number
  ) {}
}

class Student extends Person {
  constructor(
    name: string,
    age: number,
    public grade: string
  ) {
    super(name, age);
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}


// Problem 7: Array Intersection

function getIntersection(
  firstArray: number[],
  secondArray: number[]
): number[] {
  const secondSet = new Set(secondArray);

  return firstArray.filter((item) => secondSet.has(item));
}