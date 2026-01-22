// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An", lastName: "Lyda", batch: "2024A", age: 20 },
  { firstName: "Bình", lastName: "kao", batch: "2024A", age: 22 },
  { firstName: "Cẩm", lastName: "boi", batch: "2024B", age: 21 },
  { firstName: "An", lastName: "Lao",batch: "2024B", age: 19 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {age} newAge  - the student new age
 * @param {string} lastName
 * @param {string} batch
 */
function updateStudentAge(firstName, lastName, batch, newAge) {
  let student = STUDENTS_DATA.find(
    (s) =>
      s.firstName === firstName && s.lastName === lastName && s.batch === batch,
  );
  if (student) {
    student.age = newAge;
    console.log(`Update ${firstName} ${lastName} ${batch} age to ${newAge}`);
  } else {
    console.log(`Student ${firstName} ${lastName} ${batch} not found`);
  }
}

// 1 - Update An age to 30
updateStudentAge("An", "Lyda", "2024A" , 30);
updateStudentAge("lem" , "Ren", "2040B" , 20);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA, null , 2));
