let currentLoanData = null;

const carModels = {
    Nissan: [
        "370z",
        "Almera",
        "Kicks",
        "Patrol",
        "Terra",
        "Livina",
        "Navara",
        "Urvan",
    ],
    Subaru: [
        "XV",
        "Forester",
        "WRX",
        "Outback",
        "BRZ",
        "Evoltis"
    ],
    Suzuki: [
        "Celerio",
        "S-Presso",
        "Swift",
        "Dzire",
        "Ertiga",
        "APV",
        "XL7",
        "Carry",
        "Jimny"
    ],
    MG: [
        "ZS",
        "4 EV",
        "Marvel R",
        "MG 5",
        "MG 3",
        "MG One",
        "G50+",
        "ZS EV",
        "GT"
    ],
    Hyundai: [
        "Creta",
        "Custin",
        "Palisade",
        "Stargazer",
        "H100",
        "Tucson",
        "Santa Fe",
        "Staria"
    ],
    GAC: [
        "Empow",
        "Emkoo",
        "GS3 Emzoom",
        "GS8",
        "M8",
        "M6 Pro"
    ],
    JMC: [
        "JMH",
        "JMK6",
        "N700",
        "N710",
        "N720",
        "N730",
        "N830",
        "Jim Pick-up",
        "Transporter",
        "Vigus",
        "Co-Star N6",
        "Co-Star N7"
    ]
};

function updateModels() {
    const makeSelect = document.getElementById("make");
    const modelSelect = document.getElementById("model");

    const selectedMake = makeSelect.value;

    // Reset model dropdown
    modelSelect.innerHTML = `<option value="">Select Model</option>`;
    modelSelect.disabled = true;

    if (!selectedMake || !carModels[selectedMake]) return;

    carModels[selectedMake].forEach(model => {
        const option = document.createElement("option");
        option.value = model;
        option.textContent = model;
        modelSelect.appendChild(option);
    });

    modelSelect.disabled = false;
}

function computeLoan() {
    const fields = [
      //  { id: "branch" },
        { id: "make" },
        { id: "model" },
        { id: "transmission" },
        { id: "year" },
        { id: "bank" },
        { id: "price" },
        { id: "downpayment" },
        { id: "terms" },
        { id: "interestRate" },
        { id: "salesRepName" },
        { id: "salesRepPhone" },
        { id: "clientName" },
        { id: "clientPhone" },
        { id: "validityDate" } 
    ];


    let hasError = false;

    // Reset errors
    fields.forEach(f => {
        const err = document.getElementById(f.id + "Error");
        if (err) err.classList.add("d-none");
    });

    // Validate fields
    fields.forEach(f => {
        const el = document.getElementById(f.id);
        const value = el.value.trim();
        const err = document.getElementById(f.id + "Error");

        let invalid =
            !value ||
            (f.minLen && value.length < f.minLen) ||
            (f.id === "price" && isNaN(parseFloat(value))) ||
            (f.id === "downpayment" && isNaN(parseFloat(value))) ||
            (f.id === "terms" && isNaN(parseInt(value))) ||
            (f.id === "interestRate" && isNaN(parseFloat(value)));

        if (invalid) {
            err?.classList.remove("d-none");
            hasError = true;
        }
    });

    if (hasError) return;

    // Get values
    //const branch = document.getElementById("branch").value.trim();
    const make = document.getElementById("make").value.trim();
    const model = document.getElementById("model").value.trim();
    const transmission = document.getElementById("transmission").value.trim();
    const year = document.getElementById("year").value.trim();
    const bank = document.getElementById("bank").value.trim();
    const price = parseFloat(document.getElementById("price").value);
    const downRate = parseFloat(document.getElementById("downpayment").value);
    const months = parseInt(document.getElementById("terms").value);
    const interestRate =
        parseFloat(document.getElementById("interestRate").value) / 100;
    const salesRepName = document.getElementById("salesRepName").value.trim();
    const salesRepPhone = document.getElementById("salesRepPhone").value.trim();
    const clientName = document.getElementById("clientName").value.trim();
    const clientPhone = document.getElementById("clientPhone").value.trim();
    const validityInput = document.getElementById("validityDate").value.trim();


    // Computation
    /*
    const downPaymentAmount = price * downRate;
    const loanAmount = price - downPaymentAmount;
    const annualInterest = loanAmount * interestRate;
    const totalInterest = annualInterest * (months / 12);
    const totalPayable = loanAmount + totalInterest;
    const monthlyPayable = totalPayable / months;
    */
    // Computation
    const downPaymentAmount = price * downRate;
    const loanAmount = price - downPaymentAmount;
    const annualInterest = loanAmount * interestRate;
    const totalInterest = annualInterest + loanAmount;
    //const totalPayable = loanAmount + totalInterest;
    const monthlyPayable = totalInterest / months;

    // Update summary
    document.getElementById("summary").innerHTML = `
      <strong>AUTO INFORMATION</strong><br>

      Brand: <strong>${make}</strong><br>
      Model: <strong>${model}</strong><br>
      Transmission: <strong>${transmission}</strong><br>
      Year: <strong>${year}</strong><br><br>

      <strong>PAYMENT DETAILS</strong><br>
      Bank: <strong>${bank}</strong><br>
      Interest Rate: <strong>${(interestRate * 100).toFixed(2)}%</strong><br>
      Purchase Price: <strong>₱${price.toLocaleString()}</strong><br>
      Down Payment (${downRate * 100}%):
        <strong>₱${downPaymentAmount.toLocaleString()}</strong><br>
      Loan Amount: <strong>₱${loanAmount.toLocaleString()}</strong><br>
      Payment Terms: <strong>${months} months</strong><br>
        Monthly Payable:
        <strong>₱${monthlyPayable.toLocaleString(undefined, {
        maximumFractionDigits: 2
    })}</strong><br><br>

      <strong>SALES REPRESENTATIVE</strong><br>
      Name: <strong>${salesRepName}</strong><br>
      Phone: <strong>${salesRepPhone}</strong><br><br>

      <strong>CLIENT</strong><br>
      Name: <strong>${clientName}</strong><br>
      Phone: <strong>${clientPhone}</strong><br><br>



      

    `;

    // Store data for printing
    currentLoanData = {
        //branch,
        make,
        model,
        transmission,
        year,
        bank,
        interestRate: (interestRate * 100).toFixed(2),
        price,
        downRate: downRate * 100,
        downPaymentAmount,
        loanAmount,
        months,
        totalInterest,

        monthlyPayable,
        salesRepName,
        salesRepPhone,
        clientName,
        clientPhone
    };

    document.getElementById("printBtn").classList.remove("d-none");
}

function preparePrint() {
    if (!currentLoanData) {
        alert("Please compute the loan first before printing.");
        return;
    }

        const validityInput = document.getElementById("validityDate")?.value.trim();
    const printValidity = document.getElementById("printValidityDate");

    if (printValidity) {
        printValidity.textContent = validityInput || "__________________";
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    document.getElementById("printDate").textContent =
        `Generated on: ${dateStr}`;

    document.getElementById("printAutoInfo").innerHTML = `
  <div><span>Brand:</span><span>${currentLoanData.make}</span></div>
  <div><span>Model:</span><span>${currentLoanData.model}</span></div>
  <div><span>Transmission:</span><span>${currentLoanData.transmission}</span></div>
  <div><span>Year:</span><span>${currentLoanData.year}</span></div>
`;

document.getElementById("printPaymentInfo").innerHTML = `
  <div><span>Bank:</span><span>${currentLoanData.bank}</span></div>
  <div><span>Interest Rate:</span><span>${currentLoanData.interestRate}%</span></div>
  <div><span>Purchase Price:</span><span>₱${currentLoanData.price.toLocaleString()}</span></div>
  <div>
    <span>Down Payment:</span>
    <span>${currentLoanData.downRate}% (₱${currentLoanData.downPaymentAmount.toLocaleString()})</span>
  </div>
  <div><span>Loan Amount:</span><span>₱${currentLoanData.loanAmount.toLocaleString()}</span></div>
  <div><span>Payment Terms:</span><span>${currentLoanData.months} months</span></div>
  <div>
    <span>Monthly Payable:</span>
    <span>₱${currentLoanData.monthlyPayable.toLocaleString(undefined, {
        maximumFractionDigits: 2
    })}</span>
  </div>
`;


document.getElementById("printSalesRep").innerHTML = `
  <div><span>Name:</span><span>${currentLoanData.salesRepName}</span></div>
  <div><span>Phone:</span><span>${currentLoanData.salesRepPhone}</span></div>
`;


document.getElementById("printClient").innerHTML = `
  <div><span>Name:</span><span>${currentLoanData.clientName}</span></div>
  <div><span>Phone:</span><span>${currentLoanData.clientPhone}</span></div>
`;

    /*
                document.getElementById("printComputation").innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div><strong>Total Interest:</strong></div>
            <div><strong>₱${currentLoanData.totalInterest.toLocaleString()}</strong></div>
            <div><strong>Total Payable:</strong></div>
    
            <div><strong>Monthly Payable:</strong></div>
            <div><strong>
              ₱${currentLoanData.monthlyPayable.toLocaleString(undefined, {
                    maximumFractionDigits: 2
                })}
            </strong></div>
          </div>
        `;*/

    setTimeout(() => window.print(), 100);
}

function clearForm() {
    document.querySelectorAll("input, select").forEach(el => el.value = "");
    document.getElementById("summary").innerHTML = "";
    document.querySelectorAll("small.text-danger")
        .forEach(s => s.classList.add("d-none"));
    currentLoanData = null;
    document.getElementById("printBtn").style.display = "none";
}