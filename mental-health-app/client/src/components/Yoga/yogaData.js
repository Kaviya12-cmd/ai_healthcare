const yogaData = [
    {
        "id": 1,
        "name": "Tadasana (Mountain Pose)",
        "category": "Beginner",
        "benefits": ["Improves posture", "Strengthens thighs and ankles", "Increases body awareness", "Calms the mind"],
        "duration": 30,
        "instructions": [
            "Stand tall with your feet together and your arms relaxed at your sides.",
            "Distribute your weight evenly across both feet.",
            "Gently engage your thigh muscles and lift your kneecaps slightly.",
            "Lengthen your spine upward and roll your shoulders back and down.",
            "Bring your palms together at your chest in prayer position.",
            "Fix your gaze softly at a point in front of you.",
            "Inhale deeply through your nose and exhale slowly through your mouth."
        ]
    },
    {
        "id": 2,
        "name": "Vrikshasana (Tree Pose)",
        "category": "Beginner",
        "benefits": ["Improves balance and concentration", "Strengthens legs and core", "Builds focus"],
        "duration": 20,
        "instructions": [
            "Stand straight with your feet hip-width apart.",
            "Shift your weight onto your right foot.",
            "Slowly lift your left foot and place the sole against your right inner thigh or calf. Avoid the knee.",
            "Bring your hands together in prayer position at your chest.",
            "Fix your gaze on a still point ahead of you.",
            "Hold the pose. Keep breathing steadily.",
            "Slowly lower your left foot. Shake it out gently.",
            "Repeat on the other side."
        ]
    },
    {
        "id": 3,
        "name": "Balasana (Child's Pose)",
        "category": "Beginner",
        "benefits": ["Releases tension in the back and hips", "Calms the nervous system", "Relieves stress and fatigue"],
        "duration": 45,
        "instructions": [
            "Kneel on your mat with your big toes touching and knees apart.",
            "Sit back on your heels gently.",
            "Lean your torso forward, stretching your arms out in front of you on the mat.",
            "Rest your forehead on the mat. Let your whole body relax.",
            "Close your eyes. Breathe naturally.",
            "Hold and melt deeper into the pose with each exhale."
        ]
    },
    {
        "id": 4,
        "name": "Sukhasana (Easy Seated Pose)",
        "category": "Beginner",
        "benefits": ["Calms the mind", "Opens the hips", "Improves posture", "Excellent for breathing exercises and meditation"],
        "duration": 60,
        "instructions": [
            "Sit on your mat with your legs crossed comfortably in front of you.",
            "Rest your hands on your knees with palms facing up.",
            "Sit tall — lengthen your spine upward from the base.",
            "Relax your shoulders away from your ears.",
            "Gently close your eyes.",
            "Breathe slowly in through your nose and out through your nose."
        ]
    },
    {
        "id": 5,
        "name": "Marjaryasana-Bitilasana (Cat-Cow Pose)",
        "category": "Beginner",
        "benefits": ["Warms up and mobilises the spine", "Relieves back tension", "Synchronises breath with movement"],
        "duration": 40,
        "instructions": [
            "Come onto your hands and knees — wrists under shoulders, knees under hips.",
            "Keep your spine neutral and look down at the mat.",
            "As you inhale: drop your belly toward the mat, lift your head and tailbone. This is Cow.",
            "As you exhale: round your spine up toward the ceiling, tuck your chin and tailbone. This is Cat.",
            "Flow smoothly between Cow on the inhale and Cat on the exhale."
        ]
    },
    {
        "id": 6,
        "name": "Adho Mukha Svanasana (Downward Dog)",
        "category": "Beginner",
        "benefits": ["Stretches hamstrings, calves, and shoulders", "Strengthens arms and legs", "Energises the body"],
        "duration": 30,
        "instructions": [
            "Start on your hands and knees.",
            "Tuck your toes under and press your hips up and back toward the ceiling.",
            "Straighten your arms and let your head hang between them.",
            "Press your heels gently toward the floor — they don't need to touch.",
            "Spread your fingers wide and press into your palms.",
            "Hold the pose and breathe deeply."
        ]
    },
    {
        "id": 7,
        "name": "Setu Bandhasana (Bridge Pose)",
        "category": "Beginner",
        "benefits": ["Strengthens the back, glutes, and hamstrings", "Opens the chest", "Reduces anxiety"],
        "duration": 30,
        "instructions": [
            "Lie flat on your back with your knees bent and feet flat on the floor, hip-width apart.",
            "Place your arms flat by your sides with palms facing down.",
            "Press your feet into the floor and slowly lift your hips toward the ceiling.",
            "Squeeze your glutes and engage your core gently.",
            "Interlace your fingers beneath your back if comfortable.",
            "Hold the pose. Keep your breath smooth."
        ]
    },
    {
        "id": 8,
        "name": "Virabhadrasana I (Warrior I)",
        "category": "Intermediate",
        "benefits": ["Builds strength in legs and core", "Opens hips and chest", "Builds stamina and focus"],
        "duration": 20,
        "instructions": [
            "Stand at the top of your mat.",
            "Step your left foot back about 3–4 feet.",
            "Turn your left foot out at a 45-degree angle and press it firmly into the ground.",
            "Bend your right knee so it's directly over your right ankle.",
            "Raise both arms overhead, palms facing each other.",
            "Square your hips forward as much as possible.",
            "Gaze forward or slightly upward."
        ]
    },
    {
        "id": 9,
        "name": "Virabhadrasana II (Warrior II)",
        "category": "Intermediate",
        "benefits": ["Strengthens legs and arms", "Opens hips and chest", "Improves endurance"],
        "duration": 20,
        "instructions": [
            "Stand with your feet wide apart — about 4 feet.",
            "Turn your right foot out 90 degrees and your left foot in slightly.",
            "Bend your right knee directly over your right ankle.",
            "Extend your arms out to the sides at shoulder height, parallel to the floor.",
            "Turn your head to gaze over your right hand.",
            "Keep your torso upright and shoulders relaxed."
        ]
    },
    {
        "id": 10,
        "name": "Trikonasana (Triangle Pose)",
        "category": "Intermediate",
        "benefits": ["Stretches legs, hips, and spine", "Opens the chest", "Improves balance"],
        "duration": 20,
        "instructions": [
            "Stand with feet wide apart.",
            "Turn your right foot out 90 degrees and left foot in slightly.",
            "Extend your arms to the sides at shoulder height.",
            "Reach your right hand forward, then lower it to your shin, ankle, or the floor outside your right foot.",
            "Extend your left arm straight up toward the ceiling.",
            "Look up at your left hand if comfortable, or gaze forward."
        ]
    },
    {
        "id": 11,
        "name": "Utkatasana (Chair Pose)",
        "category": "Intermediate",
        "benefits": ["Strengthens thighs, glutes, and core", "Builds heat", "Improves endurance"],
        "duration": 20,
        "instructions": [
            "Stand with feet together.",
            "Bend your knees and lower your hips as if sitting back into an imaginary chair.",
            "Raise your arms straight overhead, palms facing each other.",
            "Keep your chest lifted and spine long.",
            "Make sure your knees don't go past your toes.",
            "Hold steady. Feel the burn — you're getting stronger."
        ]
    },
    {
        "id": 12,
        "name": "Bhujangasana (Cobra Pose)",
        "category": "Intermediate",
        "benefits": ["Strengthens spine", "Stretches chest, shoulders, and abdomen", "Opens the heart"],
        "duration": 20,
        "instructions": [
            "Lie face down on your mat with your legs extended and tops of feet pressing into the floor.",
            "Place your palms flat under your shoulders.",
            "Press the tops of your feet, thighs, and hips gently into the floor.",
            "Inhale and slowly lift your chest off the floor, straightening your arms partially.",
            "Keep your elbows slightly bent and your shoulders away from your ears.",
            "Hold and breathe into your chest."
        ]
    },
    {
        "id": 13,
        "name": "Ardha Matsyendrasana (Seated Spinal Twist)",
        "category": "Intermediate",
        "benefits": ["Improves spinal flexibility", "Stimulates digestion", "Releases tension in the back"],
        "duration": 20,
        "instructions": [
            "Sit with your legs extended in front of you.",
            "Bend your right knee and cross your right foot over your left leg, placing it on the floor near your left knee.",
            "Place your right hand on the floor behind you for support.",
            "Inhale and lengthen your spine upward.",
            "Exhale and twist your torso to the right, bringing your left elbow to the outside of your right knee.",
            "Look over your right shoulder gently."
        ]
    },
    {
        "id": 14,
        "name": "Natarajasana (Dancer's Pose)",
        "category": "Intermediate",
        "benefits": ["Improves balance and focus", "Opens the chest and shoulders", "Stretches the hip flexors"],
        "duration": 15,
        "instructions": [
            "Stand tall with your feet together.",
            "Shift your weight onto your right foot.",
            "Bend your left knee and reach your left hand back to hold your left ankle.",
            "Raise your right arm straight up.",
            "Slowly kick your left foot back and up as you lean your torso slightly forward.",
            "Balance and breathe."
        ]
    },
    {
        "id": 15,
        "name": "Paschimottanasana (Seated Forward Bend)",
        "category": "Intermediate",
        "benefits": ["Deeply stretches the hamstrings and lower back", "Calms the mind", "Relieves stress"],
        "duration": 30,
        "instructions": [
            "Sit on your mat with both legs extended straight in front of you.",
            "Flex your feet, pointing your toes toward the ceiling.",
            "Inhale and sit tall, lengthening your spine.",
            "Exhale and slowly hinge forward from your hips — not your waist.",
            "Reach for your feet, ankles, or shins — wherever is comfortable.",
            "Let your head hang and your back soften with each exhale."
        ]
    },
    {
        "id": 16,
        "name": "Ustrasana (Camel Pose)",
        "category": "Intermediate",
        "benefits": ["Opens the chest and shoulders", "Stretches the hip flexors and thighs", "Improves posture"],
        "duration": 20,
        "instructions": [
            "Kneel on your mat with your knees hip-width apart.",
            "Place your hands on your lower back, fingers pointing down.",
            "Inhale and lift your chest toward the ceiling.",
            "Slowly begin to arch your back, leaning backward.",
            "If comfortable, reach your hands back to hold your heels.",
            "Let your head drop back gently — only if your neck is comfortable."
        ]
    },
    {
        "id": 17,
        "name": "Salabhasana (Locust Pose)",
        "category": "Intermediate",
        "benefits": ["Strengthens the back, glutes, and legs", "Improves posture", "Stimulates abdominal organs"],
        "duration": 20,
        "instructions": [
            "Lie face down with your arms along your sides, palms facing up.",
            "Rest your forehead on the mat.",
            "Inhale and simultaneously lift your head, chest, arms, and legs off the floor.",
            "Keep your gaze forward and down.",
            "Squeeze your glutes and feel the strength in your back."
        ]
    },
    {
        "id": 18,
        "name": "Parsvottanasana (Pyramid Pose)",
        "category": "Intermediate",
        "benefits": ["Stretches the hamstrings and hips", "Improves balance", "Calms the mind"],
        "duration": 20,
        "instructions": [
            "Stand with feet together, then step your right foot back about 2.5 feet.",
            "Square your hips forward to face the front foot.",
            "Place your hands on your hips or bring them into prayer position behind your back.",
            "Inhale and lengthen your spine.",
            "Exhale and fold forward over your left leg, keeping your spine long.",
            "Let your torso come toward your left thigh. Hold."
        ]
    },
    {
        "id": 19,
        "name": "Sirsasana (Headstand)",
        "category": "Advanced",
        "benefits": ["Increases blood flow to the brain", "Strengthens the shoulders and core", "Builds confidence"],
        "duration": 15,
        "instructions": [
            "Kneel and interlace your fingers on the mat, creating a triangular base with your forearms.",
            "Place the crown of your head on the mat, cradled by your hands.",
            "Lift your knees off the mat and walk your feet toward your face.",
            "When your hips are over your shoulders, slowly lift your legs together toward the ceiling.",
            "Engage your core firmly. Breathe steadily.",
            "Keep your weight on your forearms, not your head."
        ]
    },
    {
        "id": 20,
        "name": "Bakasana (Crow Pose)",
        "category": "Advanced",
        "benefits": ["Builds arm and core strength", "Improves balance and focus", "Builds confidence"],
        "duration": 10,
        "instructions": [
            "Squat down with your feet close together and knees wide apart.",
            "Place your palms flat on the floor shoulder-width apart.",
            "Bend your elbows slightly and place your knees on the back of your upper arms.",
            "Lean your weight forward onto your hands.",
            "Lift one foot, then the other off the floor.",
            "Balance on your hands. Engage your core strongly."
        ]
    },
    {
        "id": 21,
        "name": "Eka Pada Rajakapotasana (Pigeon Pose)",
        "category": "Advanced",
        "benefits": ["Deeply opens the hip flexors and rotators", "Relieves sciatic tension", "Releases emotional stress"],
        "duration": 30,
        "instructions": [
            "Start in Downward Dog.",
            "Bring your right knee forward toward your right wrist. Let your right shin angle across the mat.",
            "Extend your left leg back straight behind you.",
            "Square your hips toward the front of the mat.",
            "Inhale to lengthen your spine; exhale to fold forward over your front leg.",
            "Rest your forehead on the mat or on stacked hands. Surrender into the pose."
        ]
    },
    {
        "id": 22,
        "name": "Vasisthasana (Side Plank)",
        "category": "Advanced",
        "benefits": ["Strengthens the arms, wrists, and core", "Improves balance", "Tones the obliques"],
        "duration": 15,
        "instructions": [
            "Start in a standard plank position.",
            "Shift your weight onto your right hand and the outer edge of your right foot.",
            "Stack your left foot on top of your right.",
            "Raise your left arm toward the ceiling.",
            "Keep your body in a straight diagonal line from head to heel.",
            "Hold and breathe."
        ]
    },
    {
        "id": 23,
        "name": "Dhanurasana (Bow Pose)",
        "category": "Advanced",
        "benefits": ["Opens the chest", "Stretches the entire front body", "Strengthens the back muscles"],
        "duration": 20,
        "instructions": [
            "Lie on your belly with your arms by your sides.",
            "Bend your knees and reach your arms back to hold your ankles.",
            "Inhale and lift your chest and thighs off the mat simultaneously.",
            "Your body should look like a bow — arched and open.",
            "Keep your gaze forward. Breathe steadily."
        ]
    },
    {
        "id": 24,
        "name": "Chakrasana (Wheel Pose)",
        "category": "Advanced",
        "benefits": ["Deeply opens the chest and spine", "Strengthens arms and legs", "Invigorates the entire body"],
        "duration": 15,
        "instructions": [
            "Lie on your back with knees bent and feet flat on the floor, hip-width apart.",
            "Place your palms by your ears, fingers pointing toward your shoulders.",
            "Inhale and press into your hands and feet.",
            "Lift your hips and then your head off the floor, extending your arms.",
            "Let your head hang between your arms. Breathe into your chest."
        ]
    },
    {
        "id": 25,
        "name": "Mayurasana (Peacock Pose)",
        "category": "Advanced",
        "benefits": ["Strengthens the wrists, arms, and core", "Stimulates digestion", "Detoxifies the body"],
        "duration": 10,
        "instructions": [
            "Kneel on the mat and place your hands on the floor in front of you, fingers pointing back toward you.",
            "Bend your elbows and press them into your abdomen.",
            "Lean forward and shift your weight onto your arms.",
            "Extend your legs back one at a time.",
            "Lift your body parallel to the floor, balanced on your hands alone."
        ]
    }
];

export default yogaData;
