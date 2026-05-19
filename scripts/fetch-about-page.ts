import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function main() {
    console.log("Fetching http://localhost:3000/about-us...");
    const res = await fetch("http://localhost:3000/about-us");
    const text = await res.text();
    
    console.log("Includes 'redefine' (vision body):", text.includes("redefine"));
    console.log("Includes 'Khushi' (founder 1):", text.includes("Khushi"));
    console.log("Includes 'Aman' (founder 2):", text.includes("Aman"));
    console.log("Includes 'Aditya' (old founder 2):", text.includes("Aditya"));
    console.log("Includes 'Helping brands grow' (hero subtitle):", text.includes("Helping brands grow"));
    console.log("Includes 'We're a team of storytellers' (DB hero subtitle):", text.includes("We're a team of storytellers"));
}

main().catch(console.error);
