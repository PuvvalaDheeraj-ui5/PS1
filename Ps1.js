function calculateBill() {

    let units = document.getElementById("input").value.trim();

    if (units === "" || isNaN(units) || units < 0) {
        document.getElementById('result').textContent = "Please enter valid units!";
        return;
    }

    units = Number(units);
    let bill = 0;

    if (units <= 100) {
        bill = units * 5;
    } else if (units <= 200) {
        bill = (100 * 5) + ((units - 100) * 7);
    } else {
        bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    }

    
    document.getElementById('result').textContent = `Total Electricity Bill: ₹${bill}`;
}
