document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("giveawayForm");
    const resultDiv = document.createElement("div");
    document.body.appendChild(resultDiv);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const isPartner = document.getElementById("pn").checked;
        const type = document.getElementById("type").value;
        const reward = document.getElementById("reward").value.trim();
        const duration = document.getElementById("duration").value;

        let feeCow = 0;
        let feeVND = 0;

        // --- Base fee by type ---
        if (!isPartner) {
            switch (type) {
                case "1": feeCow = 150000; break;   // No Req
                case "2": feeCow = 300000; break;   // Có Req
                case "3": feeVND = 30000; feeCow = 3000000; break; // Kéo server
                case "4": feeVND = 40000; feeCow = 4000000; break; // Kéo vote
            }
        } else {
            switch (type) {
                case "1": feeCow = 0; break; // No Req miễn phí
                case "2": feeCow = 150000; break;
                case "3": feeVND = 20000; feeCow = 2000000; break;
                case "4": feeVND = 25000; feeCow = 2500000; break;
            }
        }

        if (!isPartner) {
            switch (duration) {
                case "2": feeCow += 500000; break;   // No Req
                case "3": feeCow += 700000; break;   // Có Req
                case "4": feeVND += 15000; feeCow += 1500000; break; // Kéo server
                case "5": feeVND += 25000; feeCow += 2500000; break;
                case "6": feeVND += 35000; feeCow += 3500000; break; // Kéo vote
            }
        } else {
            switch (duration) {
                case "2": feeCow += 500000*0.9; break; // No Req miễn phí
                case "3": feeCow += 700000*0.9; break;
                case "4": feeVND += 15000*0.9; feeCow += 1500000*0.9; break;
                case "5": feeVND += 25000*0.9; feeCow += 2500000*0.9; break;
                case "6": feeVND += 35000*0.9; feeCow += 3500000*0.9; break;
            }
        }

        // --- Show result ---
        resultDiv.innerHTML = `
            <h2>Kết quả:</h2>
            <p>Phần thưởng: ${reward || "Không có"}</p>
            <p>Phí cần trả: ${feeCow.toLocaleString()} Cow 
            ${feeVND > 0 ? " hoặc " + feeVND.toLocaleString() + " VND" : ""}</p>
        `;
    });
});

