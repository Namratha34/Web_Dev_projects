const studentform = document.getElementById("studentform");

const arr = [];

studentform.addEventListener("submit",function(event){
    event.preventDefault();
    const name = document.getElementById("studentname");
    const stuname = name.value;
    const age = document.getElementById("age");
    const stuage = age.value;
    const course = document.getElementById("course");
    const stucourse = course.value;
    const marks = document.getElementById("marks");
    const stumarks = marks.value;
    const list = document.getElementById("studentlist");


    const student = {
    name:stuname,
    age:stuage,
    course:stucourse,
    marks:stumarks
};

arr.push(student);
list.innerHTML += 
    `<h2>Student Profile</h2>
    <p>Name:${student.name}</p>
    <p>Age:${student.age}</p>
    <p>Course:${student.course}</p>
    <p>Marks:${student.marks}</p>`;

studentform.reset();

});


