
// async function fetchUsers() {
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");
        
//         const data = await response.json();

//         console.log(data);

//         const container = document.getElementById("userContainer");
//         container.innerHTML = "";

//         data.forEach(user => {
//             const userDiv = document.createElement("div");
//             userDiv.innerHTML = `
//                 <h3>${user.name}</h3>
//                 <p>Email: ${user.email}</p>
//                 <p>City: ${user.address.city}</p>
//             `;
//             container.appendChild(userDiv);
//         });

//     } catch (error) {
//         console.error("Error fetching data:", error);
//     }
// }

// fetchUsers();

async function getData() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
}
getData();