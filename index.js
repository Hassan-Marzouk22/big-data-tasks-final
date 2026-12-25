const mongoose = require("mongoose");

// غيّر الرابط ده لرابط MongoDB Atlas لو مش شغال Local
const MONGO_URI = "mongodb+srv://hassanmarzouk333_db_user:fVyjbsakcndb1WPt@cluster0.ftidlzw.mongodb.net/bigdata_quiz?retryWrites=true&w=majority";
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    track: String,
    score: Number,
});

const Student = mongoose.model("Student", studentSchema);

async function runCrud() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to MongoDB");

        // 1. CREATE
        const created = await Student.create({
            name: "Hassan",
            track: "Big Data",
            score: 90,
        });
        console.log("Created:", created);

        // 2. READ
        const students = await Student.find();
        console.log("Read:", students);

        // 3. UPDATE
        const updated = await Student.findByIdAndUpdate(
            created._id, { score: 96 }, { new: true }
        );
        console.log("Updated:", updated);

        // 4. DELETE
        const deleted = await Student.findByIdAndDelete(created._id);
        console.log("Deleted:", deleted);
    } catch (err) {
        console.error("Error:", err.message);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected");
    }
}

runCrud();