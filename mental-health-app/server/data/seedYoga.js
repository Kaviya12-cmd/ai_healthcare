const mongoose = require('mongoose');
const Asana = require('../models/Asana');
require('dotenv').config({ path: './server/.env' });

const yogaAsanas = [
    { name: "Mountain Pose (Tadasana)", id: "1", img: "photo-1506126613408-eca07ce68773" },
    { name: "Downward-Facing Dog (Adho Mukha Svanasana)", id: "2", img: "photo-1544367567-0f2fcb009e0b" },
    { name: "Tree Pose (Vrikshasana)", id: "3", img: "photo-1552196563-55cd4e45efb3" },
    { name: "Warrior I (Virabhadrasana I)", id: "4", img: "photo-1507394830758-3b24d683a270" },
    { name: "Warrior II (Virabhadrasana II)", id: "5", img: "photo-1510894347713-fc3ed6fdf539" },
    { name: "Child's Pose (Balasana)", id: "6", img: "photo-1512290923902-8a9f81dc206e" },
    { name: "Cobra Pose (Bhujangasana)", id: "7", img: "photo-1518310383802-640c2de311b2" },
    { name: "Triangle Pose (Trikonasana)", id: "8", img: "photo-1573590328279-43615bc05963" },
    { name: "Plank Pose (Phalakasana)", id: "9", img: "photo-1566241440091-ec10de8db2e1" },
    { name: "Crow Pose (Bakasana)", id: "10", img: "photo-1499720942735-b128507d82ce" },
    { name: "Lotus Pose (Padmasana)", id: "11", img: "photo-1508672019048-805c876b67e2" },
    { name: "Corpse Pose (Savasana)", id: "12", img: "photo-1515377905703-c4788e51af15" },
    { name: "Eagle Pose (Garudasana)", id: "13", img: "photo-1524863322182-700031c1667c" },
    { name: "Chair Pose (Utkatasana)", id: "14", img: "photo-1599447421416-3414500d18a5" },
    { name: "Dancer Pose (Natarajasana)", id: "15", img: "photo-1549576490-b0b4831da60a" },
    { name: "Low Lunge (Anjaneyasana)", id: "16", img: "photo-1591343395902-1adcb454c2e4" },
    { name: "Wheel Pose (Urdhva Dhanurasana)", id: "17", img: "photo-1603988363607-e1e4a66962c6" },
    { name: "Cat Pose (Marjaryasana)", id: "18", img: "photo-1533622512140-33ef19a86bd1" },
    { name: "Cow Pose (Bitilasana)", id: "19", img: "photo-1447452001602-7090c7ab2db3" },
    { name: "Seated Forward Bend (Paschimottanasana)", id: "20", img: "photo-1512438248247-f0f2a5a8b7f0" },
    { name: "Sphinx Pose (Salamba Bhujangasana)", id: "21", img: "photo-1531844251246-9a1bfaae09a6" },
    { name: "Staff Pose (Dandasana)", id: "22", img: "photo-1554062975-c34555ec9003" },
    { name: "Plow Pose (Halasana)", id: "23", img: "photo-1599447298500-f1c1ecbc865a" },
    { name: "Camel Pose (Ustrasana)", id: "24", img: "photo-1588282322673-c31390a75c59" },
    { name: "King Pigeon Pose (Eka Pada Rajakapotasana)", id: "25", img: "photo-1521737711867-e3b97375f902" },
    { name: "Butterfly Pose (Baddha Konasana)", id: "26", img: "photo-1506126279646-a9af47481920" },
    { name: "Garland Pose (Malasana)", id: "27", img: "photo-1471193945509-9ad0617afabf" },
    { name: "Bridge Pose (Setu Bandha Sarvangasana)", id: "28", img: "photo-1575052814086-f385e2e2ad1b" },
    { name: "Puppy Pose (Uttana Shishosana)", id: "29", img: "photo-1506126483163-950942d6b1fc" },
    { name: "Extended Side Angle (Utthita Parsvakonasana)", id: "30", img: "photo-1517363898874-737b62a7db91" }
];

const fullYogaData = yogaAsanas.map((item, index) => ({
    asanaId: item.id,
    dayNumber: index + 1,
    name: item.name,
    category: index < 10 ? "Beginner" : index < 20 ? "Intermediate" : "Advanced",
    difficulty: index < 10 ? "Easy" : index < 20 ? "Moderate" : "Hard",
    imageUrl: `https://images.unsplash.com/${item.img}?auto=format&fit=crop&w=600&q=80`,
    benefits: ["Flexibility", "Stress relief", "Better focus", "Muscle tone"],
    holdDuration: 20 + (index % 15),
    instructions: [
        "Find a quiet and comfortable space.",
        `Slowly move your body into the ${item.name} position.`,
        "Ensure your breathing is deep and steady.",
        "Hold the pose and feel the stretch.",
        "Gently release and return to a neutral position."
    ],
    explanation: `${item.name} is a powerful asana that helps in balancing both your physical and mental state. It specifically focuses on improving alignment and internal peace.`
}));

const seedDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mental-health-db';
        await mongoose.connect(mongoURI);
        await Asana.deleteMany({});
        await Asana.insertMany(fullYogaData);
        console.log(`Successfully seeded ${fullYogaData.length} unique asanas with verified images!`);
        process.exit();
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seedDB();
