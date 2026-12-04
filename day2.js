// PART 1 — SINGLE OBJECT

const profile = {
  name: "Your Name",
  age: 20,
  city: "Kigali",
  skills: ["HTML", "CSS", "JavaScript", "React"],
  social: {
    github: "your-github-username",
    linkedin: "your-linkedin-username",
  },
  introduce() {
    return `Hello! My name is ${this.name}, I am ${this.age} years old, and I live in ${this.city}.`;
  },
}

console.log("1. My Profile:")
console.log(profile)

console.log("\nIntroduction:")
console.log(profile.introduce())


// 2. Add, update and delete properties

profile.phone = "0780000000"
profile.age = 21
delete profile.social.linkedin

console.log("\n2. Updated Profile:")
console.log(profile)

// 3. Print every key and value

console.log("\n3. Profile Entries:")

Object.entries(profile).forEach(([key, value]) => {
  console.log(`${key}:`, value)
})



// 4. Read a property using a variable key

const propertyName = "city"

console.log("\n4. Reading Property Using Variable Key:")
console.log(profile[propertyName])


// PART 2 — ARRAY OF OBJECTS

const cohort = [
  { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
  { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
  { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
  { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" },
]

// 5. Calculate student average

function getAverage(student) {
  const scores = Object.values(student.scores)

  return scores.reduce((total, score) => total + score, 0) / scores.length
}

console.log("\n5. Student Averages:")

cohort.forEach((student) => {
  console.log(`${student.name}: ${getAverage(student).toFixed(2)}`)
})


// 6. Create a new array with average properties

const studentsWithAverages = cohort.map((student) => {
  return {
    ...student,
    average: getAverage(student),
  }
})

console.log("\n6. Students With Averages:")
console.log(studentsWithAverages)

console.log("\nOriginal Cohort:")
console.log(cohort)


// 7. Find the top student

const topStudent = studentsWithAverages.reduce((top, student) => {
  return student.average > top.average ? student : top
})

console.log("\n7. Top Student:")
console.log(topStudent.name)
console.log(`Average: ${topStudent.average.toFixed(2)}`)


const studentsByCity = cohort.reduce((groups, student) => {
  if (!groups[student.city]) {
    groups[student.city] = []
  }

  groups[student.city].push(student.name)
  return groups
}, {})

console.log("\n8. Students Grouped by City:")
console.log(studentsByCity)

const studentLookup = Object.fromEntries(
  cohort.map((student) => [student.id, student.name])
)

console.log("\n9. Student Lookup:")
console.log(studentLookup)

const copy = cohort[0]

copy.city = "Rubavu"

console.log("\n10. Reference Copy:")
console.log("Copied student:", copy)
console.log("Original student:", cohort[0])

const shallowCopy = { ...cohort[1] }

shallowCopy.city = "Rubavu"
shallowCopy.scores.html = 100

console.log("\n11. Shallow Copy:")
console.log("Copied student:", shallowCopy)
console.log("Original student:", cohort[1])

const deepCopy = structuredClone(cohort[2])

deepCopy.city = "Rubavu"
deepCopy.scores.html = 100

console.log("\n12. Deep Copy:")
console.log("Copied student:", deepCopy)
console.log("Original student:", cohort[2])

function updateScore(student, subject, value) {
  return {
    ...student,
    scores: {
      ...student.scores,
      [subject]: value,
    },
  }
}

const updatedStudent = updateScore(cohort[0], "js", 95)

console.log("\n13. Update Student Score:")
console.log("Updated student:", updatedStudent)
console.log("Original student:", cohort[0])