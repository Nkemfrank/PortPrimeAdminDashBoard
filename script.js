
    // Users data
const users = [
    {name:"John Doe", email:"john@mail.com", balance:1200, status:"Active"},
    {name:"Sarah James", email:"sarah@mail.com", balance:850, status:"Pending"},
    {name:"Michael Lee", email:"michael@mail.com", balance:2300, status:"Active"}
];

// Transactions data
const transactions = [
    {user:"John Doe", type:"Deposit", amount:500, date:"2026-02-15", status:"Approved"},
    {user:"Sarah James", type:"Withdrawal", amount:200, date:"2026-02-14", status:"Pending"},
    {user:"Michael Lee", type:"Deposit", amount:1000, date:"2026-02-13", status:"Approved"},
    {user:"Jane Roe", type:"Withdrawal", amount:150, date:"2026-02-12", status:"Rejected"}
];

// Deposits data
const deposits = [
    {user:"John Doe", amount:500, date:"2026-02-15", status:"Pending"},
    {user:"Sarah James", amount:200, date:"2026-02-14", status:"Approved"}
];

// Withdrawals data
const withdrawals = [
    {user:"Michael Lee", amount:300, date:"2026-02-13", status:"Pending"},
    {user:"Jane Roe", amount:150, date:"2026-02-12", status:"Approved"}
];

// Show section
function showSection(id){
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    document.getElementById('pageTitle').innerText = id.charAt(0).toUpperCase() + id.slice(1);
}

// Load users table
function loadUsers(){
    const table = document.getElementById('userTable');
    table.innerHTML = '';
    users.forEach(user=>{
        table.innerHTML +=  `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>$${user.balance}</td>
                <td><span class="status ${user.status.toLowerCase()}">${user.status}</span></td>
            </tr>`;
    });
}

// Load transactions table
function loadTransactions(){
    const table = document.getElementById('latestTransactions');
    table.innerHTML = '';
    transactions.forEach(tx=>{
        table.innerHTML += `
        <tr>
            <td>${tx.user}</td>
            <td>${tx.type}</td>
            <td>$${tx.amount}</td>
            <td>${tx.date}</td>
            <td><span class="status ${tx.status.toLowerCase()}">${tx.status}</span></td>
        </tr> ` ;
    });
}

// Load deposits
function loadDeposits(){
    const table = document.getElementById('depositTable');
    table.innerHTML = '';
    deposits.forEach(d=>{
        table.innerHTML += `
        <tr>
            <td>${d.user}</td>
            <td>$${d.amount}</td>
            <td>${d.date}</td>
            <td>${d.status}</td>
        </tr> `;
    });
}

// Load withdrawals
function loadWithdrawals(){
    const table = document.getElementById('withdrawalTable');
    table.innerHTML = '';
    withdrawals.forEach(w=>{
        table.innerHTML += `
        <tr>
            <td>${w.user}</td>
            <td>$${w.amount}</td>
            <td>${w.date}</td>
            <td>${w.status}</td>
        </tr>`;
    });
}

// Sidebar dropdown toggle
document.addEventListener("DOMContentLoaded", function () {
    const dropdowns = document.querySelectorAll(".dropdown-btn");

    dropdowns.forEach(btn => {
        btn.addEventListener("click", function () {
            this.classList.toggle("active");
            const submenu = this.nextElementSibling;
            if (submenu.style.maxHeight) submenu.style.maxHeight = null;
            else submenu.style.maxHeight = submenu.scrollHeight + "px";
        });
    });

    // Load tables on page load
    loadUsers();
    loadTransactions();
    loadDeposits();
    loadWithdrawals();

    // Show dashboard by default
    showSection('dashboard');
});
  // STATIC DATA (You can replace with real backend data later)
const financeData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    deposits: [1200, 1900, 800, 1500, 2200, 1700, 2500],
    withdrawals: [600, 900, 400, 700, 1200, 1000, 1500]
};

const canvas = document.getElementById("financeChart");
const ctx = canvas.getContext("2d");
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

function drawChart(animationProgress = 1) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 50;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    const maxValue = Math.max(
        ...financeData.deposits,
        ...financeData.withdrawals
    );

    const barWidth = chartWidth / financeData.labels.length / 2.5;
    const gap = barWidth / 2;

    financeData.labels.forEach((label, index) => {
        const x = padding + index * (barWidth * 2 + gap);

        const depositHeight =
            (financeData.deposits[index] / maxValue) *
            chartHeight *
            animationProgress;

        const withdrawalHeight =
            (financeData.withdrawals[index] / maxValue) *
            chartHeight *
            animationProgress;

        // Deposits (Green)
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(
            x,
            canvas.height - padding - depositHeight,
            barWidth,
            depositHeight
        );

        // Withdrawals (Red)
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(
            x + barWidth + 5,
            canvas.height - padding - withdrawalHeight,
            barWidth,
            withdrawalHeight
        );

        // Labels
        ctx.fillStyle = "#333";
        ctx.font = "12px Arial";
        ctx.fillText(
            label,
            x + barWidth / 2,
            canvas.height - padding + 20
        );
    });
}

// Smooth animation
let progress = 0;
function animate() {
    progress += 0.02;
    if (progress > 1) progress = 1;
    drawChart(progress);
    if (progress < 1) {
        requestAnimationFrame(animate);
    }
}

animate();

// Redraw on window resize
window.addEventListener("resize", () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    drawChart(1);
});
  
  
  function toggleSidebar() {
    const sidebar = document.querySelector(".sidebar");
    sidebar.classList.toggle("active");
    document.body.classList.toggle("sidebar-open");
}
  // Auto close sidebar when clicking any menu or submenu item (mobile only)
document.querySelectorAll(".menu li a, .submenu li").forEach(item => {
    item.addEventListener("click", () => {

        if (window.innerWidth <= 768) {

            const sidebar = document.querySelector(".sidebar");

            sidebar.classList.remove("active");
            document.body.classList.remove("sidebar-open");

        }

    });
});



// SEARCH USERS BY USERNAME
function searchByUsername() {
    const input = document.getElementById("usernameInput").value.toLowerCase();
    const resultsTable = document.getElementById("usernameResults");
    const noResults = document.getElementById("noResults");
    
    resultsTable.innerHTML = ""; // clear previous results
    
    const filteredUsers = users.filter(user => 
        user.username && user.username.toLowerCase().includes(input)
    );

    if(filteredUsers.length === 0) {
        noResults.style.display = "block";
        return;
    } else {
        noResults.style.display = "none";
    }

    filteredUsers.forEach(user => {
        resultsTable.innerHTML += `
            <tr>
                <td>${user.username || "N/A"}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>$${user.balance}</td>
                <td>
                    <span class="status ${user.status.toLowerCase()}">
                        ${user.status}
                    </span>
                </td>
            </tr> `
        ;
    });
}



// Search User by Username
function searchByUsername() {
    const input = document.getElementById("searchUsernameInput").value.toLowerCase();
    const user = users.find(u => u.username.toLowerCase() === input);

    if (user) {
        displayUserProfile(user);
        showSection("userProfile");
    } else {
        alert("User not found!");
    }
}

// Display User Profile Details
function displayUserProfile(user) {
    document.getElementById("detailBalance").textContent = "$" + user.balance;
    document.getElementById("detailInvestments").textContent = user.activeInvestments;
    document.getElementById("detailStatus").textContent = user.status;
    document.getElementById("detailEmail").textContent = user.email;

    const table = document.getElementById("userTransactionTable");
    table.innerHTML = "";

    if(user.transactions.length === 0){
        table.innerHTML = `<tr><td colspan="4">No transactions yet.</td></tr>`;
    } else {
        user.transactions.forEach(tx => {
            table.innerHTML += `
                <tr>
                    <td>${tx.type}</td>
                    <td>$${tx.amount}</td>
                    <td>${tx.date}</td>
                    <td>${tx.status}</td>
                </tr> `
            ;
        });
    }
}

// Dummy Admin Actions
function resetPassword() {
    alert("Password reset functionality triggered!");
}

function toggleAccount() {
    alert("Suspend/Activate functionality triggered!");
}

function verifyKYC() {
    alert("Verify KYC functionality triggered!");
}

// Mock data for all active investments
const activeInvestmentsData = [
    { username: "johndoe", investmentType: "Gold Plan", deposit: 1000, duration: 30, profit: 120, status: "Active" },
    { username: "sarahj", investmentType: "Silver Plan", deposit: 500, duration: 15, profit: 50, status: "Active" },
    { username: "mikelee", investmentType: "Platinum Plan", deposit: 2000, duration: 60, profit: 400, status: "Active" },
    { username: "anna89", investmentType: "Gold Plan", deposit: 1500, duration: 30, profit: 180, status: "Active" }
];

// Load Active Investments Table
function loadActiveInvestments() {
    const table = document.getElementById("activeInvestmentTable");
    table.innerHTML = "";

    if(activeInvestmentsData.length === 0){
        table.innerHTML = `<tr><td colspan="6">No active investments found.</td></tr>`;
        return;
    }

    activeInvestmentsData.forEach(inv => {
        table.innerHTML += `
            <tr>
                <td data-label="Username">${inv.username}</td>
                <td data-label="Investment Type">${inv.investmentType}</td>
                <td data-label="Deposit Amount">$${inv.deposit}</td>
                <td data-label="Duration">${inv.duration}</td>
                <td data-label="Profit Made">$${inv.profit}</td>
                <td data-label="Status">${inv.status}</td>
            </tr>`
        ;
    });
}

// Load all investments on page load
loadActiveInvestments();


// Mock KYC Data
const kycRequests = [
    {
        username: "johndoe",
        fullName: "John Doe",
        idType: "National ID",
        idNumber: "A12345678",
        document: "id_johndoe.jpg",
        status: "Pending"
    },
    {
        username: "sarahj",
        fullName: "Sarah James",
        idType: "Passport",
        idNumber: "P98765432",
        document: "passport_sarah.jpg",
        status: "Approved"
    },
    {
        username: "mikelee",
        fullName: "Michael Lee",
        idType: "Driver License",
        idNumber: "DL55667788",
        document: "dl_mike.jpg",
        status: "Rejected"
    }
];

// Load KYC Table
function loadKYCTable() {
    const table = document.getElementById("kycTableBody");
    table.innerHTML = "";

    if(kycRequests.length === 0){
        table.innerHTML = `<tr><td colspan="7">No KYC requests found.</td></tr>`;
        return;
    }

    kycRequests.forEach((kyc, index) => {

        let statusClass = "";
        if(kyc.status === "Pending") statusClass = "kyc-pending";
        if(kyc.status === "Approved") statusClass = "kyc-approved";
        if(kyc.status === "Rejected") statusClass = "kyc-rejected";

        table.innerHTML += `
            <tr>
                <td data-label="Username">${kyc.username}</td>
                <td data-label="Full Name">${kyc.fullName}</td>
                <td data-label="ID Type">${kyc.idType}</td>
                <td data-label="ID Number">${kyc.idNumber}</td>
                <td data-label="Document">
                    <button class="kyc-btn kyc-view" onclick="viewDocument('${kyc.document}')">View</button>
                </td>
                <td data-label="Status">
                    <span class="kyc-status ${statusClass}">
                        ${kyc.status}
                    </span>
                </td>
                <td data-label="Action">
                    ${kyc.status === "Pending" ? 
                        `<button class="kyc-btn kyc-approve" onclick="approveKYC(${index})">Approve</button>
                        <button class="kyc-btn kyc-reject" onclick="rejectKYC(${index})">Reject</button>`
                     : "-"}
                </td>
            </tr>`
        ;
    });
}

// Approve KYC
function approveKYC(index) {
    kycRequests[index].status = "Approved";
    loadKYCTable();
}

// Reject KYC
function rejectKYC(index) {
    kycRequests[index].status = "Rejected";
    loadKYCTable();
}

// View Document (Mock)
function viewDocument(doc) {
    alert("Viewing document: " + doc);
}

// Load on page start
loadKYCTable();


// Mock Pending Deposit Requests
const pendingDeposits = [
    {
        username: "johndoe",
        amount: 500,
        method: "Bank Transfer",
        reference: "TRX123456",
        date: "2026-02-10",
        proof: "proof_john.jpg",
        status: "Pending"
    },
    {
        username: "sarahj",
        amount: 300,
        method: "Crypto",
        reference: "BTC789321",
        date: "2026-02-11",
        proof: "proof_sarah.jpg",
        status: "Pending"
    }
];

// Load Deposit Approval Table
function loadApproveDeposits() {
    const table = document.getElementById("approveDepositTable");
    table.innerHTML = "";

    if(pendingDeposits.length === 0){
        table.innerHTML = `<tr><td colspan="8">No pending deposits.</td></tr>`;
        return;
    }

    pendingDeposits.forEach((dep, index) => {

        let statusClass = "";
        if(dep.status === "Pending") statusClass = "deposit-pending";
        if(dep.status === "Approved") statusClass = "deposit-approved";
        if(dep.status === "Rejected") statusClass = "deposit-rejected";

        table.innerHTML += `
            <tr>
                <td data-label="Username">${dep.username}</td>
                <td data-label="Amount">$${dep.amount}</td>
                <td data-label="Payment Method">${dep.method}</td>
                <td data-label="Reference">${dep.reference}</td>
                <td data-label="Date">${dep.date}</td>
                <td data-label="Proof">
                    <button class="deposit-btn deposit-view" onclick="viewProof('${dep.proof}')">View</button>
                </td>
                <td data-label="Status">
                    <span class="deposit-status ${statusClass}">
                        ${dep.status}
                    </span>
                </td>
                <td data-label="Action">
                    ${dep.status === "Pending" ? 
                        `<button class="deposit-btn deposit-approve" onclick="approveDeposit(${index})">Approve</button>
                        <button class="deposit-btn deposit-reject" onclick="rejectDeposit(${index})">Reject</button>`
                     : "-"}
                </td>
            </tr>`
        ;
    });
}

// Approve Deposit
function approveDeposit(index) {
    pendingDeposits[index].status = "Approved";
    loadApproveDeposits();
}

// Reject Deposit
function rejectDeposit(index) {
    pendingDeposits[index].status = "Rejected";
    loadApproveDeposits();
}

// View Proof (Mock)
function viewProof(file) {
    alert("Viewing proof: " + file);
}

// Load table on start
loadApproveDeposits();


// Mock Withdrawal Requests
const withdrawalRequests = [
    {
        username: "johndoe",
        amount: 300,
        method: "Bank Transfer",
        account: "Access Bank - 0123456789",
        date: "2026-02-12",
        status: "Pending"
    },
    {
        username: "sarahj",
        amount: 450,
        method: "USDT",
        account: "TRX9x82hd82kd9...",
        date: "2026-02-13",
        status: "Pending"
    }
];

// Load Withdrawal Table
function loadApproveWithdrawals() {
    const table = document.getElementById("approveWithdrawalTable");
    table.innerHTML = "";

    if(withdrawalRequests.length === 0){
        table.innerHTML = `<tr><td colspan="7">No withdrawal requests.</td></tr>`;
        return;
    }

    withdrawalRequests.forEach((req, index) => {

        let statusClass = "";
        if(req.status === "Pending") statusClass = "withdraw-pending";
        if(req.status === "Approved") statusClass = "withdraw-approved";
        if(req.status === "Rejected") statusClass = "withdraw-rejected";

        table.innerHTML += `
            <tr>
                <td data-label="Username">${req.username}</td>
                <td data-label="Amount">$${req.amount}</td>
                <td data-label="Method">${req.method}</td>
                <td data-label="Account / Wallet">${req.account}</td>
                <td data-label="Date">${req.date}</td>
                <td data-label="Status">
                    <span class="withdraw-status ${statusClass}">
                        ${req.status}
                    </span>
                </td>
                <td data-label="Action">
                    ${req.status === "Pending" ? 
                       ` <button class="withdraw-btn withdraw-approve" onclick="approveWithdrawal(${index})">Approve</button>
                        <button class="withdraw-btn withdraw-reject" onclick="rejectWithdrawal(${index})">Reject</button>`
                     : "-"}
                </td>
            </tr>`
        ;
    });
}

// Approve Withdrawal
function approveWithdrawal(index) {
    withdrawalRequests[index].status = "Approved";
    loadApproveWithdrawals();
}

// Reject Withdrawal
function rejectWithdrawal(index) {
    withdrawalRequests[index].status = "Rejected";
    loadApproveWithdrawals();
}

// Load on page start
loadApproveWithdrawals();





const investmentPlans = [
    {
        id: 1,
        name: "Starter Plan",
        minDeposit: 100,
        maxDeposit: 999,
        duration: 7,
        profit: 10
    },
    {
        id: 2,
        name: "Pro Plan",
        minDeposit: 1000,
        maxDeposit: 4999,
        duration: 14,
        profit: 25
    },
    {
        id: 3,
        name: "Premium Plan",
        minDeposit: 5000,
        maxDeposit: 20000,
        duration: 30,
        profit: 50
    }
];

let currentPlanId = null;

function loadPlans() {
    const grid = document.getElementById("plansGrid");
    grid.innerHTML = "";

    investmentPlans.forEach(plan => {
        grid.innerHTML += `
            <div class="plan-card">
                <div class="plan-title">${plan.name}</div>
                <div class="plan-details">
                    Min: $${plan.minDeposit} <br>
                    Max: $${plan.maxDeposit} <br>
                    Duration: ${plan.duration} Days <br>
                    Profit: ${plan.profit}%
                </div>
                <button class="edit-btn" onclick="editPlan(${plan.id})">Edit</button>
            </div>`
        ;
    });
}

function editPlan(id) {
    const plan = investmentPlans.find(p => p.id === id);
    currentPlanId = id;

    document.getElementById("editPlanName").value = plan.name;
    document.getElementById("editMinDeposit").value = plan.minDeposit;
    document.getElementById("editMaxDeposit").value = plan.maxDeposit;
    document.getElementById("editDuration").value = plan.duration;
    document.getElementById("editProfit").value = plan.profit;

    document.getElementById("editPlanModal").style.display = "flex";
}

function savePlan() {
    const plan = investmentPlans.find(p => p.id === currentPlanId);

    plan.name = document.getElementById("editPlanName").value;
    plan.minDeposit = document.getElementById("editMinDeposit").value;
    plan.maxDeposit = document.getElementById("editMaxDeposit").value;
    plan.duration = document.getElementById("editDuration").value;
    plan.profit = document.getElementById("editProfit").value;

    closeModal();
    loadPlans();
}

function closeModal() {
    document.getElementById("editPlanModal").style.display = "none";
}

loadPlans();

function openAddModal(){
    document.getElementById("addPlanModal").style.display = "flex";
}

function closeAddModal(){
    document.getElementById("addPlanModal").style.display = "none";
}

function addPlan(){
    const name = document.getElementById("newPlanName").value.trim();
    const min = document.getElementById("newMinDeposit").value;
    const max = document.getElementById("newMaxDeposit").value;
    const duration = document.getElementById("newDuration").value;
    const profit = document.getElementById("newProfit").value;

    if(!name || !min || !max || !duration || !profit){
        alert("Please fill all fields");
        return;
    }

    const newPlan = {
        id: Date.now(),
        name: name,
        minDeposit: parseFloat(min),
        maxDeposit: parseFloat(max),
        duration: parseInt(duration),
        profit: parseFloat(profit)
    };

    investmentPlans.push(newPlan);

    closeAddModal();
    loadPlans();

    // Clear form
    document.getElementById("newPlanName").value = "";
    document.getElementById("newMinDeposit").value = "";
    document.getElementById("newMaxDeposit").value = "";
    document.getElementById("newDuration").value = "";
    document.getElementById("newProfit").value = "";
}





const transaction = [
    { username: "johndoe", type: "Deposit", amount: 500, date: "2026-02-01", status: "Approved" },
    { username: "johndoe", type: "Withdrawal", amount: 200, date: "2026-02-03", status: "Pending" },
    { username: "sarahj", type: "Deposit", amount: 800, date: "2026-02-04", status: "Approved" },
    { username: "sarahj", type: "Withdrawal", amount: 300, date: "2026-02-06", status: "Rejected" }
];

const transactionTable = document.getElementById("transactionTable");
const searchInput = document.getElementById("searchTransaction");
const filterType = document.getElementById("filterType");
const filterStatus = document.getElementById("filterStatus");

function loadTransactions() {
    transactionTable.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();
    const selectedType = filterType.value;
    const selectedStatus = filterStatus.value;

    const filtered = transaction.filter(tx => {
        return (
            tx.username.toLowerCase().includes(searchValue) &&
            (selectedType === "all" || tx.type === selectedType) &&
            (selectedStatus === "all" || tx.status === selectedStatus)
        );
    });

    if(filtered.length === 0){
        transactionTable.innerHTML = `<tr><td colspan="5">No transactions found</td></tr>`;
        return;
    }

    filtered.forEach(tx => {
        transactionTable.innerHTML += `
            <tr>
                <td>${tx.username}</td>
                <td>${tx.type}</td>
                <td>$${tx.amount}</td>
                <td>${tx.date}</td>
                <td><span class="status-badge status-${tx.status}">
                    ${tx.status}
                </span></td>
            </tr>`
        ;
    });

    updateSummary();
}

function updateSummary() {
    document.getElementById("totalTransactions").textContent = transaction.length;

    const deposits = transaction.filter(t => t.type === "Deposit")
        .reduce((sum, t) => sum + t.amount, 0);

    const withdrawals = transaction.filter(t => t.type === "Withdrawal")
        .reduce((sum, t) => sum + t.amount, 0);

    const pending = transaction.filter(t => t.status === "Pending").length;

    document.getElementById("totalDeposits").textContent = "$" + deposits;
    document.getElementById("totalWithdrawals").textContent = "$" + withdrawals;
    document.getElementById("totalPending").textContent = pending;
}

searchInput.addEventListener("input", loadTransactions);
filterType.addEventListener("change", loadTransactions);
filterStatus.addEventListener("change", loadTransactions);

loadTransactions();


// Show Section function (integrate with all sections)
function showSection(id){
    // Hide all sections
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');

    // Show selected section
    const section = document.getElementById(id);
    if(section) section.style.display = 'block';

    // Update top bar title
    const pageTitle = document.getElementById('pageTitle');
    if(pageTitle) pageTitle.innerText = id.charAt(0).toUpperCase() + id.slice(1);

    // Optional: hide sidebar on small screens
    const sidebar = document.querySelector('.sidebar');
    if(window.innerWidth < 900 && sidebar) sidebar.classList.remove('active'); 
}

// Save Site Settings
document.getElementById("saveSiteSettings").addEventListener("click", function() {
    const siteName = document.getElementById("siteName").value;
    const smtpEmail = document.getElementById("smtpEmail").value;
    const paymentWallets = document.getElementById("paymentWallets").value;
    const enable2FA = document.getElementById("enable2FA").checked;
    const maintenanceMode = document.getElementById("maintenanceMode").checked;
    const logoFile = document.getElementById("siteLogo").files[0];

    // Validation
    if(siteName.trim() === "" || smtpEmail.trim() === "") {
        alert("Site name and SMTP email cannot be empty!");
        return;
    }

    // Example save action
    const settings = {
        siteName,
        smtpEmail,
        paymentWallets,
        enable2FA,
        maintenanceMode,
        logoFileName: logoFile ? logoFile.name : null
    };

    console.log("Saved settings:", settings);
    alert("Site settings saved successfully!");
});





// Sample referral data
let referralPlans = [
    { planName: "Basic Plan", referralPercent: 5 },
    { planName: "Premium Plan", referralPercent: 10 },
    { planName: "VIP Plan", referralPercent: 15 }
];

const referralTable = document.getElementById("referralTable");
const referralModal = document.getElementById("referralModal");
const closeBtn = document.querySelector(".close-btn");
const planNameInput = document.getElementById("planName");
const referralPercentInput = document.getElementById("referralPercent");
const referralForm = document.getElementById("referralForm");

let currentEditingIndex = null;

// Load referral table
function loadReferralTable() {
    referralTable.innerHTML = "";
    referralPlans.forEach((plan, index) => {
        referralTable.innerHTML += `
            <tr>
                <td>${plan.planName}</td>
                <td>${plan.referralPercent}%</td>
                <td><button onclick="openReferralModal(${index})">Edit</button></td>
            </tr>`
        ;
    });
}

// Open modal to edit
function openReferralModal(index) {
    currentEditingIndex = index;
    planNameInput.value = referralPlans[index].planName;
    referralPercentInput.value = referralPlans[index].referralPercent;
    referralModal.style.display = "block";
}

// Close modal
closeBtn.onclick = () => referralModal.style.display = "none";
window.onclick = (e) => { if(e.target === referralModal) referralModal.style.display = "none"; }

// Save changes
referralForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = Number(referralPercentInput.value);
    if(value < 0 || value > 100){
        alert("Please enter a valid percentage (0-100)");
        return;
    }
    referralPlans[currentEditingIndex].referralPercent = value;
    referralModal.style.display = "none";
    loadReferralTable();
});

// Initialize
loadReferralTable();