import { connectDB } from "./lib/mongodb";
import { LandingPage } from "./models/LandingPage";

async function check() {
  await connectDB();
  const docs = await LandingPage.find({});
  console.log("Landing Pages in DB:", docs.length);
  docs.forEach(d => {
    console.log(`- Slug: ${d.slug}, Title: ${d.hero?.titleLine1}`);
  });
  process.exit(0);
}

check();
