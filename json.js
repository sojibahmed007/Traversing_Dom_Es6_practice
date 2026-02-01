//strigify and parse a object
const student = {
    name: 'John Doe',
    age: 20,
    isEnrolled: true,
    courses: ['Math', 'Science', 'History'],
    address: {
        street: '123 Main St',
        city: 'New York',
        zipCode: '10001'
    }
};
// Convert JavaScript object to JSON string
const jsonString = JSON.stringify(student);
console.log('JSON String:', jsonString);
// Convert JSON string back to JavaScript object
const parsedObject = JSON.parse(jsonString);
console.log('Parsed Object:', parsedObject);