document.addEventListener("DOMContentLoaded", function () {

    document.body.style.margin = "0";
    document.body.style.fontFamily = "Arial, sans-serif";
    document.body.style.display = "flex";
    document.body.style.flexDirection = "column";
    document.body.style.minHeight = "100vh";

    // ===== HEADER =====
    const header = document.createElement("div");
    header.textContent = "My JavaScript Website";
    header.style.background = "#2563eb";
    header.style.color = "white";
    header.style.padding = "15px";
    header.style.textAlign = "center";
    header.style.fontSize = "20px";
    document.body.appendChild(header);

    // ===== CONTAINER =====
    const container = document.createElement("div");
    container.style.display = "flex";
    container.style.flex = "1"; // si container u buuxiyo inta ka hartay
    document.body.appendChild(container);

    // ===== SIDEBAR =====
    const sidebar = document.createElement("div");
    sidebar.style.width = "220px";
    sidebar.style.background = "#0f172a";
    sidebar.style.color = "white";
    sidebar.style.padding = "20px";

    const menuItems = ["HOME", "SERVICE", "ABOUT US", "CONTACT US"];
    menuItems.forEach(item => {
        const p = document.createElement("p");
        p.textContent = item;
        p.style.cursor = "pointer";
        p.style.margin = "15px 0";
        p.onclick = () => showPage(item);
        sidebar.appendChild(p);
    });

    container.appendChild(sidebar);

    // ===== MAIN =====
    const main = document.createElement("div");
    main.style.flex = "1";
    main.style.padding = "40px";
    main.style.background = "#f8fafc";
    container.appendChild(main);

    // ===== DIV BOX for chapters =====
    const divBox = document.createElement("div");
    main.appendChild(divBox);

    // ===== FOOTER =====
    const footer = document.createElement("div");
    footer.textContent = "© 2025 Dheeman Othman Ali. All rights reserved.";
    footer.style.background = "#2563eb";
    footer.style.color = "white";
    footer.style.textAlign = "center";
    footer.style.padding = "10px";
    footer.style.marginTop = "auto"; // si footer uu hoosta u istaago
    document.body.appendChild(footer);

    // ===== PAGES =====
    function showPage(page) {
        divBox.innerHTML = "";

        if (page === "HOME") {
            const h = document.createElement("h2");
            h.textContent = "Welcome";
            const p = document.createElement("p");
            p.textContent = "Ku soo dhawoow JavaScript Learning Website";
            divBox.append(h, p);
        }

        if (page === "SERVICE") {
            showServicePage();
        }

        if (page === "ABOUT US") {
            divBox.style.width = "300px";
            const card = document.createElement("div");
            card.style.width = "100%";
            card.style.background = "white";
            card.style.padding = "20px";
            card.style.borderRadius = "10px";
            card.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
            card.style.textAlign = "center";

            const img = document.createElement("img");
            img.src = "image copy.jpg";
            img.style.width = "120px";
            img.style.height = "120px";
            img.style.borderRadius = "50%";
            img.style.marginBottom = "15px";

            const name = document.createElement("h3");
            name.textContent = "Dheeman Othman Ali";

            const id = document.createElement("p");
            id.textContent = "ID: CS1500934";

            const desc = document.createElement("p");
            desc.textContent = "JavaScript Student & Future Developer";

            card.append(img, name, id, desc);
            divBox.appendChild(card);
        }

        if (page === "CONTACT US") {
            divBox.style.width = "400px";
            const h = document.createElement("h2");
            h.textContent = "Contact Us";
            divBox.appendChild(h);

            ["Full Name", "Email", "Your Message"].forEach(text => {
                const input = document.createElement(
                    text === "Your Message" ? "textarea" : "input"
                );
                input.placeholder = text;
                input.style.display = "block";
                input.style.margin = "10px 0";
                input.style.padding = "8px";
                input.style.width = "100%";
                divBox.appendChild(input);
            });

            const btn = document.createElement("button");
            btn.textContent = "Send Message";
            btn.style.marginTop = "10px";
            btn.onclick = () => alert("Message Sent ✔");
            divBox.appendChild(btn);
        }
    }

    // ===== SERVICE PAGE =====
    function showServicePage() {
        divBox.innerHTML = "";
        divBox.style.width = "90%";
        divBox.style.maxWidth = "1200px";
        divBox.style.overflowX = "auto";
        divBox.style.fontFamily = "Arial";

        const chapters = [7, 8, 9];

        chapters.forEach((num) => {
            const btn = document.createElement("button");
            btn.textContent = "Chapter " + num;
            btn.style.margin = "5px";
            btn.onclick = () => loadChapter(num);
            divBox.appendChild(btn);
        });
    }

    // ===== LOAD CHAPTER =====
    function loadChapter(num) {
        divBox.innerHTML = "";
        divBox.style.width = "90%";
        divBox.style.maxWidth = "1200px";

        const title = document.createElement("h2");
        title.textContent = "Chapter " + num;
        divBox.appendChild(title);

        function createExample(titleText, codeText, runFn) {
            const box = document.createElement("div");
            box.style.border = "1px solid black";
            box.style.padding = "10px";
            box.style.marginBottom = "20px";

            const h3 = document.createElement("h3");
            h3.textContent = titleText;

            const pre = document.createElement("pre");
            pre.textContent = codeText;
            pre.style.background = "#f0f0f0";
            pre.style.padding = "10px";

            const btn = document.createElement("button");
            btn.textContent = "Run Example";

            const output = document.createElement("div");
            output.style.marginTop = "10px";
            output.style.fontWeight = "bold";

            btn.onclick = () => runFn(output);

            box.append(h3, pre, btn, output);
            divBox.appendChild(box);
        }

        // ===== EXAMPLES =====
        if (num === 7) {
            createExample(
                "Object Example",
                `let student = {name:"Ali", age:20}; student;`,
                (out) => { let student = {name:"Ali", age:20}; out.textContent = JSON.stringify(student);}
            );
            createExample(
                "Access Property",
                `let car = {brand:"Toyota", year:2023}; car.brand;`,
                (out) => { let car = {brand:"Toyota", year:2023}; out.textContent = car.brand; }
            );
        }
        if (num === 8) {
            createExample(
                "getElementById Example",
                `document.getElementById("demo").style.color = "blue";`,
                (out) => {
                    const p = document.createElement("p");
                    p.id = "demo";
                    p.textContent = "Hello DOM";
                    out.appendChild(p);
                    document.getElementById("demo").style.color = "blue";
                }
            );
        }
        if (num === 9) {
            createExample(
                "Click Event Example",
                `button.addEventListener("click", function(){ alert("Clicked!"); });`,
                (out) => {
                    const b = document.createElement("button");
                    b.textContent = "Click Me";
                    b.onclick = () => out.textContent = "Button Clicked!";
                    out.appendChild(b);
                }
            );
        }

        // ===== BACK BUTTON =====
        const backBtn = document.createElement("button");
        backBtn.textContent = "⬅ Back to Service";
        backBtn.style.marginTop = "20px";
        backBtn.onclick = showServicePage;
        divBox.appendChild(backBtn);
    }

    // ===== INITIAL =====
    showPage("HOME");
});
