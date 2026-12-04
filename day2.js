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