        let currentLoanData = null;

        const carModels = {
            Nissan: [
                "Almera",
                "Navara",
                "Terra",
                "Urvan",
                "Patrol"
            ],
            Subaru: [
                "OUtback",
                "Impreza",
                "Forester",
                "Crosstrek",
                "Ascent"
            ],
            Suzuki: [
                "Ertiga",
                "Celerio",
                "Jimny",
                "XL7",
                "Carry"
            ],
            MG: [
                "MG5",
                "ZS",
                "HS",
                "RX5"
            ],
            Hyundai: [
                "Elantra",
                "Tucson",
                "Santa Fe",
                "Sonata",
                "Kona"
            ],
            GAC: [
                "JS2 PRO",
                "JS4",
                "JS6",
                "JS8 PRO",
                "T8 PRO"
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
                { id: "branch" },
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
                { id: "clientPhone" }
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
            const branch = document.getElementById("branch").value.trim();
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


            // Computation
            const downPaymentAmount = price * downRate;
            const loanAmount = price - downPaymentAmount;
            const annualInterest = loanAmount * interestRate;
            const totalInterest = annualInterest * (months / 12);
            const totalPayable = loanAmount + totalInterest;
            const monthlyPayable = totalPayable / months;

            // Update summary
            document.getElementById("summary").innerHTML = `
      <strong>AUTO INFORMATION</strong><br>
      Branch: <strong>${branch}</strong><br>
      Make: <strong>${make}</strong><br>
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
      Payment Term: <strong>${months} months</strong><br><br>

      <strong>SALES REPRESENTATIVE</strong><br>
      Name: <strong>${salesRepName}</strong><br>
      Phone: <strong>${salesRepPhone}</strong><br><br>

      <strong>CLIENT</strong><br>
      Name: <strong>${clientName}</strong><br>
      Phone: <strong>${clientPhone}</strong><br><br>


      <strong>COMPUTATION</strong><br>
      Total Interest: <strong>₱${totalInterest.toLocaleString()}</strong><br>
      Total Payable: <strong>₱${totalPayable.toLocaleString()}</strong><br>
      Monthly Payable:
        <strong>₱${monthlyPayable.toLocaleString(undefined, {
                maximumFractionDigits: 2
            })}</strong>
    `;

            // Store data for printing
            currentLoanData = {
                branch,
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
                totalPayable,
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
      <p><strong>Branch:</strong> ${currentLoanData.branch}</p>
      <p><strong>Make:</strong> ${currentLoanData.make}</p>
      <p><strong>Model:</strong> ${currentLoanData.model}</p>
      <p><strong>Transmission:</strong> ${currentLoanData.transmission}</p>
      <p><strong>Year:</strong> ${currentLoanData.year}</p>
    `;

            document.getElementById("printPaymentInfo").innerHTML = `
      <p><strong>Bank:</strong> ${currentLoanData.bank}</p>
      <p><strong>Interest Rate:</strong> ${currentLoanData.interestRate}%</p>
      <p><strong>Purchase Price:</strong>
        ₱${currentLoanData.price.toLocaleString()}</p>
      <p><strong>Down Payment:</strong>
        ${currentLoanData.downRate}% 
        (₱${currentLoanData.downPaymentAmount.toLocaleString()})</p>
      <p><strong>Loan Amount:</strong>
        ₱${currentLoanData.loanAmount.toLocaleString()}</p>
      <p><strong>Payment Term:</strong>
        ${currentLoanData.months} months</p>
    `;

            document.getElementById("printSalesRep").innerHTML = `
  <p><strong>Name:</strong> ${currentLoanData.salesRepName}</p>
  <p><strong>Phone:</strong> ${currentLoanData.salesRepPhone}</p>
`;

            document.getElementById("printClient").innerHTML = `
  <p><strong>Name:</strong> ${currentLoanData.clientName}</p>
  <p><strong>Phone:</strong> ${currentLoanData.clientPhone}</p>
`;


            document.getElementById("printComputation").innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div><strong>Total Interest:</strong></div>
        <div><strong>₱${currentLoanData.totalInterest.toLocaleString()}</strong></div>
        <div><strong>Total Payable:</strong></div>
        <div><strong>₱${currentLoanData.totalPayable.toLocaleString()}</strong></div>
        <div><strong>Monthly Payable:</strong></div>
        <div><strong>
          ₱${currentLoanData.monthlyPayable.toLocaleString(undefined, {
                maximumFractionDigits: 2
            })}
        </strong></div>
      </div>
    `;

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