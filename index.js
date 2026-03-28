let username = prompt("Enter username:");
let password = prompt("Enter password:");

let accessLevel;

if ((username === "admin" || username === "guest") && password === "0000") {
    accessLevel = (username === "admin") ? "full" : "limited";
    alert("Access granted");
} else {
    alert("Invalid login");
    throw new Error("Stop program");
}

let name = prompt("Enter your name:");
let movieType = prompt("Choose movie type: standard, 3D, IMAX");
let tickets = Number(prompt("Enter number of tickets:"));

let price;

switch (movieType.toLowerCase()) {
    case "standard":
        price = 5;
        break;
    case "3d":
        price = 7;
        break;
    case "imax":
        price = 10;
        break;
    default:
        alert("Invalid movie type");
        throw new Error("Stop program");
}

let ticketCost = tickets * price;
let snackChoice = prompt("Do you want snacks? (yes/no)");
let snackCost = 0;

if (snackChoice.toLowerCase() === "yes") {
    snackCost = tickets * 3;
}
let discount = 0;
if (tickets > 3) {
    discount = (ticketCost + snackCost) * 0.15;
}

let subtotal = ticketCost + snackCost - discount;

let people = Number(prompt("Number of people (1, 2, 4):"));
let service = prompt("Service fee: none, small, high");

let serviceRate;

switch (service.toLowerCase()) {
    case "none":
        serviceRate = 0;
        break;
    case "small":
        serviceRate = 0.05;
        break;
    case "high":
        serviceRate = 0.10;
        break;
    default:
        alert("Invalid service");
        throw new Error("Stop program");
}

let serviceFee = subtotal * serviceRate;
let total = subtotal + serviceFee;
let perPerson = total / people;

alert(
`Hello ${name}!
You selected ${movieType.toUpperCase()} movie.
Tickets: ${tickets} × $${price} = $${ticketCost}
Snacks: $${snackCost}
Discount: $${discount.toFixed(2)}
Service Fee: $${serviceFee.toFixed(2)}
Total: $${total.toFixed(2)}
Each person pays: $${perPerson.toFixed(2)}`
);
