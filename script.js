function getAllStudents(){
    return [ 
        {
            name:'Dasha',
            surname:'Orlov',
            birthyear: 2005,
            mark: 60
        },{
            name:'Tetyana',
            surname:'Mamor',
            birthyear: 2006,
            mark: 70
        },{
            name:'Dasha',
            surname:'Dikar',
            birthyear: 2007,
            mark: 90
        },{
            name:'Olha',
            surname:'Panov',
            birthyear: 2008,
            mark: 65
        },{
            name:'Denys',
            surname:'Sur',
            birthyear: 2000,
            mark: 80
        },{
            name:'Radion',
            surname:'Bank',
            birthyear: 2001,
            mark: 70
        },{
            name:'Vitaly',
            surname:'Strug',
            birthyear: 2005,
            mark: 95
        },{
            name:'Bad guy',
            surname:'Pistol',
            birthyear: 2006,
            mark: 15
        }
    ]
}

const allStudents = getAllStudents();
//Вивід таблиці
const studentstable = allStudents.map(student => {   
    return `
        <tr>
            <td>${student.name}</td>
            <td>${student.surname}</td>
            <td>${student.birthyear}</td>
            <td>${student.mark}</td>
        </tr>
    `
})

document.getElementById('students').innerHTML = studentstable.join('');


function searchbutton() {

    const inputtext = document.getElementById('search').value;
    const filtered = allStudents.filter(student => {
        return (
            student.name.includes(inputtext) ||
            student.surname.includes(inputtext) ||
            student.birthyear.toString().includes(inputtext) ||
            student.mark.toString().includes(inputtext)
        )
    });

    const tableafterfilter = filtered.map(student => {   
        return `
            <tr>
                <td>${student.name}</td>
                <td>${student.surname}</td>
                <td>${student.birthyear}</td>
                <td>${student.mark}</td>
            </tr>
        `
    })
    document.getElementById('students').innerHTML = tableafterfilter.join('');
}
