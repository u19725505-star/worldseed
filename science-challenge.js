/* WORLDSEED Science Challenge Lab
 * Original practice questions informed by public NGSS and NASA learning topic maps.
 * Question content is authored for WORLDSEED; it is not copied from source websites.
 */
const QUESTIONS = [];
const TOPIC_ALIASES = {"Life science":"Biology","Animals":"Biology","Biology":"Biology","Ecology":"Ecology & environment","Environment":"Ecology & environment","Ecology & environment":"Ecology & environment","Weather":"Weather & climate","Weather & climate":"Weather & climate","Physical science":"Physics","Physics":"Physics","Chemistry":"Chemistry & matter","Matter":"Chemistry & matter","Earth science":"Earth science","Space":"Space","Scientific thinking":"Scientific thinking","Engineering":"Engineering"};
function add(topic, age, level, question, choices, answer, why) {
  QUESTIONS.push({topic:TOPIC_ALIASES[topic]||topic, age, level, question, choices, answer, why});
}
const A = "6–8", B = "9–10", C = "11–12";

// AGES 6–8 · EASY
add("Life science",A,"easy","Which part of a plant takes in most of the water from the soil?",["Roots","Petals","Fruit","Seeds"],0,"Roots absorb water and minerals from the soil.");
add("Animals",A,"easy","Which animal is a mammal?",["Frog","Dolphin","Butterfly","Trout"],1,"Dolphins are mammals: they breathe air, are warm-blooded and feed milk to their young.");
add("Earth science",A,"easy","What do we call water that falls from clouds as rain, snow or hail?",["Shadows","Precipitation","Sunlight","Wind"],1,"Precipitation is water that falls from clouds to Earth's surface.");
add("Space",A,"easy","Which object gives Earth most of its daylight?",["The Moon","Mars","The Sun","Jupiter"],2,"The Sun is a star that gives Earth light and heat.");
add("Physical science",A,"easy","What happens when you push a toy car?",["It may start moving","It turns into water","It becomes heavier","It disappears"],0,"A push is a force. A force can make an object move or change its motion.");
add("Weather",A,"easy","Which tool is used to measure how hot or cold the air is?",["Thermometer","Ruler","Compass","Scale"],0,"A thermometer measures temperature.");
add("Life science",A,"easy","What do bees collect from many flowers?",["Sand","Nectar and pollen","Snow","Small stones"],1,"Bees collect nectar for energy and pollen, which also helps plants reproduce.");
add("Matter",A,"easy","Ice is water in which state of matter?",["Gas","Liquid","Solid","Steam"],2,"Ice is solid water. It can melt into liquid water when warmed.");

// AGES 6–8 · MEDIUM
add("Life science",A,"medium","A plant is kept in a dark cupboard for many days. What important resource is it missing?",["Sound","Light","Soil colour","Wind"],1,"Plants use light energy to make sugars through photosynthesis.");
add("Earth science",A,"medium","After rain, a puddle slowly gets smaller on a sunny day. What process is happening?",["Freezing","Evaporation","Magnetism","Condensation"],1,"Evaporation happens when liquid water changes into water vapour.");
add("Physical science",A,"medium","Which surface would usually make a rolling ball slow down fastest?",["Smooth ice","Polished tile","Thick carpet","Smooth glass"],2,"Carpet creates more friction against the ball than very smooth surfaces.");
add("Space",A,"medium","Why do we see the Moon shining at night?",["It makes its own sunlight","It reflects sunlight","It is made of fire","Earth shines through it"],1,"The Moon reflects light from the Sun; it does not make its own visible light.");
add("Animals",A,"medium","A duck has webbed feet. How do these help it?",["Help it swim","Help it fly to the Moon","Help it breathe underwater","Help it make seeds"],0,"Webbed feet push against water and help a duck swim.");
add("Weather",A,"medium","Dark clouds grow taller and the wind becomes strong. What weather might be approaching?",["A thunderstorm","A sunny drought ending immediately","An earthquake","A lunar eclipse"],0,"Tall storm clouds and strong winds can be signs of an approaching thunderstorm.");
add("Matter",A,"medium","You mix sand and water in a cup. Which statement is correct?",["The sand dissolves completely","The sand can settle to the bottom","The sand becomes a gas","A new metal forms"],1,"Sand does not dissolve in water; its grains can settle when the mixture stands.");
add("Scientific thinking",A,"medium","You want to find out which paper towel absorbs the most water. What should you keep the same?",["The amount of water tested","The towel brand only","The colour of the table","The time of day only"],0,"A fair test changes one factor while keeping other important conditions the same.");

// AGES 6–8 · DIFFICULT
add("Life science",A,"difficult","A seedling bends toward a sunny window. What is the best explanation?",["It is responding to light","It is trying to find rocks","It is following sound","It is turning into an animal"],0,"Many plants grow toward light. This growth response is called phototropism.");
add("Earth science",A,"difficult","A stream flows down a hill and carries tiny pieces of soil away. What is this process called?",["Erosion","Condensation","Photosynthesis","Reflection"],0,"Erosion is the movement of rock or soil by water, wind, ice or gravity.");
add("Physical science",A,"difficult","Two toy cars are pushed with equal force. One has much more mass. If other conditions are alike, which car is harder to speed up?",["The car with more mass","The lighter car","Both are impossible to move","Mass makes no difference"],0,"More mass means more resistance to a change in motion, called inertia.");
add("Space",A,"difficult","Why does the Sun appear to move across the sky during the day?",["Earth rotates","The Sun circles Earth every day","The Moon pushes the Sun","Clouds pull the Sun"],0,"Earth rotates on its axis, making the Sun appear to move across the sky.");
add("Animals",A,"difficult","A polar bear has thick fur and a layer of fat. How do these features help it?",["They help reduce heat loss","They make it breathe underwater","They turn sunlight into food","They make ice warmer"],0,"Fur and body fat provide insulation, helping the bear stay warm in a cold environment.");
add("Scientific thinking",A,"difficult","A student tests whether plants grow taller with more light. Which result would be the strongest evidence?",["One plant looks green","Several plants in a fair test are measured and compared","A friend guesses the answer","The tallest plant is chosen without measuring"],1,"Repeated measurements in a controlled comparison provide stronger evidence than a guess or single observation.");
add("Weather",A,"difficult","A puddle disappears on a warm, breezy day. Why can wind speed this up?",["Wind carries water vapour away from the surface","Wind turns water into soil","Wind makes water heavier","Wind stops molecules moving"],0,"Moving air removes moist air near the surface, helping more liquid water evaporate.");
add("Engineering",A,"difficult","You build a paper bridge between two books. Which change is most likely to help it hold more coins?",["Fold the paper into ridges","Make the paper thinner","Wet the paper","Use a longer unsupported span"],0,"Folds and ridges can make a sheet stiffer and spread a load more effectively.");

// AGES 9–10 · EASY
add("Life science",B,"easy","Which process allows green plants to make sugar using light energy?",["Photosynthesis","Digestion","Evaporation","Rusting"],0,"Photosynthesis uses light, water and carbon dioxide to make sugars and release oxygen.");
add("Space",B,"easy","Which planet is famous for its large, visible ring system?",["Mercury","Venus","Saturn","Mars"],2,"Saturn's rings are made mostly of pieces of ice and rock.");
add("Earth science",B,"easy","What is the name for the continuous movement of water between Earth's surface and atmosphere?",["Rock cycle","Water cycle","Food chain","Magnetic cycle"],1,"The water cycle includes evaporation, condensation, precipitation and collection.");
add("Physical science",B,"easy","Which material is usually a good conductor of electricity?",["Rubber","Dry wood","Copper","Plastic"],2,"Copper is a metal and conducts electric current well.");
add("Life science",B,"easy","Which gas do humans need to take in for cellular respiration?",["Oxygen","Helium","Hydrogen","Neon"],0,"Cells use oxygen to release usable energy from food during aerobic respiration.");
add("Weather",B,"easy","What instrument measures air pressure?",["Barometer","Thermometer","Rain gauge","Wind vane"],0,"A barometer measures atmospheric pressure.");
add("Matter",B,"easy","Which change is a physical change rather than a chemical change?",["Iron rusting","Wood burning","Ice melting","An egg cooking"],2,"Melting changes water's state but does not create a different substance.");
add("Ecology",B,"easy","In a simple food chain, which organism usually makes its own food?",["Producer such as grass","Hawk","Fox","Mushroom"],0,"Plants are producers because they make food using energy from sunlight.");

// AGES 9–10 · MEDIUM
add("Life science",B,"medium","In a food chain, grass is eaten by a rabbit, which is eaten by a fox. Where does the energy originally enter this chain?",["From sunlight","From the fox","From the soil alone","From moonlight"],0,"Grass captures energy from sunlight through photosynthesis; energy then passes through the food chain.");
add("Earth science",B,"medium","Why do coastal areas often have smaller daily temperature changes than places far inland?",["Water heats and cools more slowly than land","The ocean blocks all sunlight","Coasts have no wind","Salt removes heat"],0,"Water has a high specific heat capacity, so it warms and cools more slowly than land.");
add("Physical science",B,"medium","A cyclist travels 150 metres in 30 seconds. What is the average speed?",["3 m/s","5 m/s","30 m/s","180 m/s"],1,"Average speed equals distance divided by time: 150 ÷ 30 = 5 metres per second.");
add("Space",B,"medium","What causes the phases of the Moon that we see from Earth?",["The changing amount of the Moon's sunlit half we can see","Earth's shadow every night","Clouds covering the Moon","The Moon changing shape"],0,"As the Moon orbits Earth, we see different portions of its sunlit half.");
add("Matter",B,"medium","A sealed syringe contains air. When you push the plunger inward, what happens to the air?",["It can be compressed into a smaller volume","It turns into a solid immediately","Its particles disappear","Its mass becomes zero"],0,"Gas particles are far apart compared with liquids and solids, so a gas can be compressed.");
add("Ecology",B,"medium","What is biodiversity?",["The variety of living things in an area","The number of clouds","The amount of salt in a lake","The speed of a river"],0,"Biodiversity describes the variety of life, including different species and ecosystems.");
add("Scientific thinking",B,"medium","A class compares how quickly three soils drain water. What is the independent variable?",["The type of soil","The amount of water poured","The container size if kept fixed","The time measured"],0,"The independent variable is the factor deliberately changed: the soil type.");
add("Engineering",B,"medium","A water filter made with gravel, sand and cloth removes visible dirt. What should you conclude?",["It may remove some particles, but the water is not proven safe to drink","The water is definitely sterile","All dissolved chemicals are removed","The filter kills every germ"],0,"A simple filter can remove some particles but does not prove water is free of microbes or dissolved contaminants.");

// AGES 9–10 · DIFFICULT
add("Life science",B,"difficult","A population of insects has some individuals that resist a pesticide. After repeated spraying, resistant insects become more common. Which idea explains this?",["Natural selection","Evaporation","The water cycle","Reflection"],0,"Individuals with an inherited advantage are more likely to survive and reproduce, so the trait can become more common.");
add("Earth science",B,"difficult","A river carries sediment and deposits it where the water slows near its mouth. What landform may build up over time?",["Delta","Volcano","Glacier","Fault"],0,"Sediment can accumulate at a river mouth, forming a delta.");
add("Physical science",B,"difficult","A 4 kg cart accelerates at 2 m/s². What net force acts on it?",["2 N","6 N","8 N","16 N"],2,"Newton's second law is F = ma, so 4 × 2 = 8 newtons.");
add("Space",B,"difficult","Earth has seasons mainly because:",["Its axis is tilted as it orbits the Sun","Earth is much closer to the Sun in summer everywhere","The Sun changes size every season","The Moon blocks sunlight in winter"],0,"Earth's tilted axis changes the angle and duration of sunlight in each hemisphere during the year.");
add("Chemistry",B,"difficult","A substance has a pH of 3. Compared with a substance at pH 5, it is:",["More acidic","Less acidic","Neutral","Always a base"],0,"A lower pH means a more acidic solution; each pH unit represents a tenfold change in hydrogen-ion concentration.");
add("Ecology",B,"difficult","If a disease sharply reduces a predator population, what might happen to its prey population at first?",["It may increase","It must become extinct","It immediately turns into predators","It cannot change"],0,"With fewer predators, more prey may survive, although other factors also affect population size.");
add("Scientific thinking",B,"difficult","A student repeats an experiment five times and gets similar results. Why is this useful?",["It helps show the result is repeatable","It guarantees the hypothesis is true","It removes every possible error","It proves no other explanation exists"],0,"Repeated trials help reveal consistency and reduce the influence of random variation.");
add("Engineering",B,"difficult","A model boat tips when a heavy load is placed high above its deck. Which redesign would most likely improve stability?",["Move the load lower and spread it out","Add weight at the very top","Make the base narrower","Place all the load on one side"],0,"A lower centre of mass and balanced load generally make a floating object more stable.");

// AGES 11–12 · EASY
add("Biology",C,"easy","Which cell structure contains most of a plant or animal cell's genetic instructions?",["Nucleus","Cell wall","Vacuole","Cytoplasm"],0,"The nucleus contains most of the cell's DNA in plant and animal cells.");
add("Chemistry",C,"easy","What is the smallest unit of an element that still has the properties of that element?",["Atom","Tissue","Organ","Planet"],0,"An atom is the smallest unit of an element that retains its chemical identity.");
add("Physics",C,"easy","What is the SI unit of force?",["Watt","Newton","Joule","Volt"],1,"Force is measured in newtons, named after physicist Isaac Newton.");
add("Earth science",C,"easy","Which layer of Earth is the thin, outermost solid layer?",["Inner core","Outer core","Mantle","Crust"],3,"The crust is Earth's outermost solid layer.");
add("Space",C,"easy","What is the name of the galaxy that contains our Solar System?",["Andromeda","Milky Way","Whirlpool","Sombrero"],1,"Our Sun and Solar System are located in the Milky Way galaxy.");
add("Chemistry",C,"easy","What is the chemical formula for water?",["CO₂","O₂","H₂O","NaCl"],2,"A water molecule contains two hydrogen atoms bonded to one oxygen atom.");
add("Biology",C,"easy","Which blood cells help defend the body against many infections?",["Red blood cells","White blood cells","Platelets","All bone cells"],1,"White blood cells are part of the immune system and help fight infection.");
add("Environment",C,"easy","Which action helps reduce the amount of waste sent to landfill?",["Reuse and recycle suitable materials","Use more single-use packaging","Throw batteries into ordinary rubbish","Leave taps running"],0,"Reusing items and recycling suitable materials can reduce waste and conserve resources.");

// AGES 11–12 · MEDIUM
add("Biology",C,"medium","Which organelle releases much of the usable energy from food during cellular respiration?",["Mitochondrion","Chloroplast","Cell wall","Nucleus"],0,"Mitochondria are major sites of aerobic cellular respiration and ATP production.");
add("Chemistry",C,"medium","An atom has 11 protons. Which element is it?",["Oxygen","Carbon","Sodium","Chlorine"],2,"The number of protons is the atomic number. Atomic number 11 is sodium.");
add("Physics",C,"medium","A 12 V battery is connected to a 4 Ω resistor. What current flows?",["2 A","3 A","4 A","48 A"],1,"Ohm's law gives I = V ÷ R = 12 ÷ 4 = 3 amperes.");
add("Earth science",C,"medium","What mainly drives the movement of tectonic plates over geological time?",["Heat-driven processes inside Earth, including mantle convection and slab forces","The phases of the Moon","Ocean tides alone","Daily changes in air pressure"],0,"Heat inside Earth helps drive mantle motion, while forces such as slab pull also move tectonic plates.");
add("Space",C,"medium","Why does a year on Mars last longer than a year on Earth?",["Mars takes longer to orbit the Sun","Mars rotates more slowly once","Mars has two moons","Mars is colder"],0,"A Martian year is longer because Mars follows a larger orbit and takes more time to complete it.");
add("Physics",C,"medium","A 2 kg object moves at 3 m/s. What is its kinetic energy?",["3 J","6 J","9 J","18 J"],2,"Kinetic energy is ½mv² = ½ × 2 × 3² = 9 joules.");
add("Chemistry",C,"medium","What happens to particles when a liquid evaporates?",["Some particles gain enough energy to escape into the gas state","Every particle becomes a proton","The liquid changes into a new element","Particles stop moving"],0,"Particles at the liquid surface can gain enough energy to enter the gas state.");
add("Environment",C,"medium","Why can excess fertilizer entering a lake cause problems for fish?",["It can promote algal blooms that reduce dissolved oxygen","It makes the lake freeze instantly","It removes all sunlight from Earth","It turns freshwater into oil"],0,"Nutrient pollution can cause algal blooms; decomposition can use up dissolved oxygen and harm aquatic life.");

// AGES 11–12 · DIFFICULT
add("Biology",C,"difficult","A body cell has 24 chromosomes. After normal mitosis, how many chromosomes should each daughter cell have?",["12","24","48","96"],1,"Mitosis usually produces two daughter cells with the same chromosome number as the parent cell: 24.");
add("Chemistry",C,"difficult","A solution has a hydrogen-ion concentration of 1 × 10⁻⁴ mol/L. What is its pH?",["2","4","7","10"],1,"pH = −log₁₀[H⁺]. For 10⁻⁴ mol/L, pH is 4.");
add("Physics",C,"difficult","A 60 W lamp runs for 2 hours. How much electrical energy does it use?",["30 Wh","60 Wh","120 Wh","240 Wh"],2,"Energy = power × time = 60 watts × 2 hours = 120 watt-hours.");
add("Earth science",C,"difficult","Two rock layers are undisturbed. Layer A lies below Layer B. Which is generally older?",["Layer A","Layer B","They must be the same age","Neither can be dated"],0,"In an undisturbed sequence of sedimentary rocks, lower layers are generally older than layers above them.");
add("Space",C,"difficult","An astronaut on the International Space Station appears weightless mainly because the station and astronaut are:",["In continuous free fall while orbiting Earth","Beyond Earth's gravity","Outside the atmosphere's pull","Motionless in space"],0,"The station and astronaut fall together around Earth, creating the experience of apparent weightlessness.");
add("Physics",C,"difficult","A wave travels at 20 m/s and has a frequency of 5 Hz. What is its wavelength?",["2 m","4 m","10 m","100 m"],1,"Wave speed = frequency × wavelength, so wavelength = 20 ÷ 5 = 4 metres.");
add("Chemistry",C,"difficult","In a chemical reaction, the total mass in a closed system stays the same. Which principle does this illustrate?",["Conservation of mass","Conservation of temperature","Gravity","Radioactive decay"],0,"The law of conservation of mass states that matter is not created or destroyed in an ordinary chemical reaction.");
add("Scientific thinking",C,"difficult","A graph shows plant growth for two groups, but the groups received different amounts of water and light. What is the main problem?",["More than one variable changed, so the cause of the difference is unclear","The graph cannot show measurements","Plants never respond to light","The results must be false"],0,"Changing multiple factors at once makes it difficult to determine which factor caused the observed difference.");

// More mixed review questions to make random practice varied.
add("Life science",B,"easy","Which part of the human body pumps blood around the body?",["Lungs","Heart","Stomach","Kidneys"],1,"The heart is a muscular pump that moves blood through the circulatory system.");
add("Earth science",B,"medium","What is the main reason that fossils are most often found in sedimentary rock?",["Layers of sediment can bury and preserve remains","Lava always preserves every organism","Sedimentary rock is made of plastic","Fossils grow inside crystals"],0,"Burial in sediment can protect remains; heat and pressure in many other rock-forming processes can destroy them.");
add("Physics",C,"medium","If the same force acts on an object with twice the mass, what happens to its acceleration?",["It doubles","It is halved","It becomes zero","It stays the same"],1,"From a = F ÷ m, doubling mass while keeping force fixed halves acceleration.");
add("Space",B,"easy","What is the closest star to Earth?",["Sirius","The Sun","Polaris","Betelgeuse"],1,"The Sun is Earth's nearest star.");
add("Chemistry",B,"medium","Which method can separate dissolved salt from salt water and collect the water?",["Distillation","Sieving only","Using a magnet","Hand sorting"],0,"Distillation evaporates water and then condenses the vapour, leaving most dissolved salt behind.");
add("Environment",C,"difficult","Why is protecting wetlands helpful during heavy rainfall?",["Wetlands can store and slowly release water, reducing some flood impacts","Wetlands stop all storms","Wetlands create extra rainfall","Wetlands prevent rivers from flowing"],0,"Wetlands can absorb and temporarily store floodwater, though their protection depends on local conditions.");
add("Life science",A,"easy","Which sense do you use when you hear a bell?",["Sight","Hearing","Taste","Touch"],1,"Your ears detect sound vibrations.");
add("Scientific thinking",B,"difficult","A scientist's prediction is not supported by the results. What should the scientist do?",["Report the results and revise the explanation if needed","Hide the results","Change the measurements to fit the prediction","Stop asking questions"],0,"Science uses evidence. Unexpected results are useful and can lead to improved explanations.");
add("Physics",A,"medium","Which object is most likely to be attracted to a magnet?",["Iron nail","Paper cup","Wooden spoon","Rubber band"],0,"Iron is a magnetic material and is attracted to common magnets.");
add("Earth science",C,"medium","What is groundwater?",["Water stored beneath Earth's surface in soil and rock spaces","Water found only in clouds","Frozen water on the Sun","Water inside every mineral"],0,"Groundwater is water beneath the land surface, often stored in pores and cracks in rock and sediment.");
add("Biology",C,"difficult","In a simple dominant-recessive model, an organism with genotype Aa shows which allele's trait?",["A, the dominant allele","a, the recessive allele only","Both must disappear","Neither allele"],0,"In a simple model, one copy of a dominant allele is enough for the dominant trait to be expressed.");
add("Space",C,"medium","What keeps planets in orbit around the Sun?",["Gravity","Sound waves","Wind","Magnetism from Earth"],0,"The Sun's gravity provides the inward force that continually changes a planet's direction as it moves.");
add("Chemistry",A,"easy","Which of these is a gas at room temperature?",["A rock","Oxygen","Ice cube","Wood"],1,"Oxygen is a gas at typical room temperatures.");
add("Engineering",B,"difficult","When engineers improve a design after testing a prototype, what are they doing?",["Iterating","Evaporating","Pollinating","Orbiting"],0,"Iteration means using test results to make a design better and then testing again.");
add("Ecology",C,"medium","What is a decomposer's role in an ecosystem?",["Break down dead material and recycle nutrients","Make sunlight","Stop all plant growth","Create rocks from metal"],0,"Decomposers such as fungi and bacteria break down dead organisms and return nutrients to ecosystems.");
add("Weather",C,"difficult","Warm, moist air rises and cools. If water vapour condenses, what can form?",["Cloud droplets","Solid iron","A new planet","Electric wire"],0,"Cooling air can reach saturation, allowing water vapour to condense into tiny droplets or ice crystals that form clouds.");


// EXPANDED SUBJECT BANK · 45 additional original questions
// Each age band receives a question for every subject at every difficulty.
 // AGES 6–8
add("Biology",A,"easy","Which part of your body helps you breathe by taking air into your lungs?",["Lungs","Stomach","Knees","Ears"],0,"Your lungs take oxygen from the air into your blood and remove carbon dioxide.");
add("Chemistry",A,"easy","Which of these can dissolve in a glass of water?",["A spoonful of sugar","A pebble","A plastic button","A wooden block"],0,"Sugar dissolves in water and spreads through it, forming a solution.");
add("Physics",A,"easy","Which object makes a shadow when light shines on it?",["A solid book","A beam of light","An empty space","A sound wave"],0,"A book blocks light, so a darker shape called a shadow forms behind it.");
add("Space",A,"easy","What do astronauts call the protective clothing they wear outside a spacecraft?",["Spacesuit","Raincoat","Swimsuit","Lab apron"],0,"A spacesuit provides oxygen and protection in the harsh conditions of space.");
add("Earth science",A,"easy","What is soil mostly made from?",["Tiny pieces of rock and decayed living material","Melted plastic","Only water","Metal wires"],0,"Soil contains mineral particles, organic matter, water, air and living organisms.");
add("Biology",A,"medium","A caterpillar eats leaves and later becomes a butterfly. What is this change called?",["Metamorphosis","Evaporation","Erosion","Melting"],0,"Metamorphosis is a major change in an animal's body as it develops.");
add("Chemistry",A,"medium","You put an ice cube in a warm room. What must happen for it to melt?",["It takes in heat energy","It loses all its mass","It turns into metal","It absorbs sound"],0,"Ice absorbs heat from its surroundings and changes from solid water to liquid water.");
add("Physics",A,"medium","A flashlight has a battery and a bulb. What must connect them for the bulb to light?",["A complete electrical path","A piece of paper","A magnet nearby","A cup of water"],0,"Electric current flows when there is a complete circuit from the battery through the bulb and back.");
add("Space",A,"medium","Why can you not usually see stars clearly during the daytime?",["Bright sunlight scattered by the atmosphere makes the sky bright","Stars turn off each morning","The Moon covers every star","Stars move behind Earth"],0,"The Sun makes the daytime sky so bright that most stars are overwhelmed by its light.");
add("Earth science",A,"medium","What is a fossil?",["A preserved trace or remains of ancient life","A newly grown plant","A kind of cloud","A piece of fresh fruit"],0,"Fossils preserve evidence of organisms that lived long ago, such as bones, shells or footprints.");
add("Biology",A,"difficult","A rabbit's front teeth keep growing. Why does chewing tough plants help?",["It wears the teeth down","It changes teeth into bones","It stops the rabbit breathing","It makes the teeth disappear at once"],0,"Gnawing and chewing wear down a rabbit's continuously growing incisors.");
add("Chemistry",A,"difficult","You mix yellow paint and blue paint. What colour do you usually get?",["Green","Red","White","Black"],0,"When coloured paints mix, their pigments absorb and reflect light in a new combination; yellow and blue commonly make green.");
add("Physics",A,"difficult","A ball rolls down a ramp. What happens if the ramp is made steeper, with the same ball and surface?",["The ball usually speeds up more quickly","Gravity disappears","The ball loses its mass","The ramp creates light"],0,"A steeper ramp gives gravity a larger component pulling the ball down the slope.");
add("Space",A,"difficult","If it is daytime where you live, what is happening on the side of Earth facing away from the Sun?",["It is nighttime there","It is also daytime everywhere","That side has no gravity","That side has no atmosphere"],0,"The side facing away from the Sun is not receiving direct sunlight, so it experiences night.");
add("Earth science",A,"difficult","A mountain stream carries rocks that bump and scrape against one another. Over time, what may happen?",["The rocks become smoother and smaller","The rocks turn into clouds","The stream stops being water","The rocks become living things"],0,"Collisions and scraping wear rocks down through abrasion.");

// AGES 9–10
add("Biology",B,"easy","Which system carries blood, oxygen and nutrients around your body?",["Circulatory system","Digestive system","Skeletal system","Nervous system only"],0,"The heart and blood vessels form the circulatory system, which transports materials around the body.");
add("Chemistry",B,"easy","Which particle in an atom has a negative electric charge?",["Electron","Proton","Neutron","Nucleus"],0,"Electrons have a negative charge; protons are positive and neutrons have no electric charge.");
add("Physics",B,"easy","What kind of energy does a moving bicycle have?",["Kinetic energy","Chemical energy only","Sound energy only","Stored elastic energy only"],0,"Kinetic energy is the energy an object has because it is moving.");
add("Space",B,"easy","Which planet is closest to the Sun?",["Mercury","Earth","Neptune","Saturn"],0,"Mercury is the innermost planet in our Solar System.");
add("Earth science",B,"easy","What is magma?",["Molten rock beneath Earth's surface","Frozen rain","A type of soil","Water vapour in clouds"],0,"Magma is molten rock below Earth's surface; at the surface it is called lava.");
add("Biology",B,"medium","Which structure in a plant cell helps capture light energy for photosynthesis?",["Chloroplast","Mitochondrion","Nucleus","Cell membrane"],0,"Chloroplasts contain chlorophyll and are the main sites of photosynthesis in plant cells.");
add("Chemistry",B,"medium","A mixture contains iron filings and sand. Which tool can separate out the iron?",["Magnet","Filter paper alone","Thermometer","Magnifying glass"],0,"Iron is attracted to a magnet, while ordinary sand is not.");
add("Physics",B,"medium","A 100 N force pushes a box 3 metres in the direction of the force. How much work is done?",["300 J","30 J","103 J","0 J"],0,"Work equals force multiplied by distance in the force direction: 100 × 3 = 300 joules.");
add("Space",B,"medium","Why do astronauts aboard the International Space Station float around inside it?",["They and the station are falling together around Earth","There is no gravity in space","The station is beyond Earth's pull","The air pushes them upward all the time"],0,"The station and astronauts are in continuous free fall around Earth, producing apparent weightlessness.");
add("Earth science",B,"medium","Which type of boundary occurs when two tectonic plates move away from each other?",["Divergent boundary","Convergent boundary","Transform boundary","Stationary boundary"],0,"At a divergent boundary, plates separate and new crust can form as material rises between them.");
add("Biology",B,"difficult","A person has difficulty digesting starch. Which enzyme normally begins breaking starch down in the mouth?",["Amylase","Lipase","Pepsin","Lactase"],0,"Salivary amylase starts breaking starch into smaller carbohydrate molecules.");
add("Chemistry",B,"difficult","A sealed container has 10 grams of reactants. After a reaction, what total mass should the products have if nothing enters or leaves?",["10 grams","5 grams","20 grams","0 grams"],0,"The law of conservation of mass means total mass stays the same in a closed system.");
add("Physics",B,"difficult","A 2 kg cart changes speed from 2 m/s to 6 m/s in 2 seconds. What is its average acceleration?",["2 m/s²","4 m/s²","8 m/s²","16 m/s²"],0,"Acceleration is change in velocity divided by time: (6 − 2) ÷ 2 = 2 m/s².");
add("Space",B,"difficult","A planet is about twice as far from the Sun as Earth. Compared with Earth, its orbit is generally:",["Larger and takes longer to complete","Smaller and takes less time","Exactly the same size","Not affected by gravity"],0,"Planets farther from the Sun generally travel on larger orbits and have longer orbital periods.");
add("Earth science",B,"difficult","A region experiences frequent earthquakes along a long fault where plates slide sideways past each other. What boundary is this?",["Transform boundary","Divergent boundary","Convergent boundary","A weather front"],0,"At transform boundaries, plates slide horizontally past one another and earthquakes can occur along faults.");

// AGES 11–12
add("Biology",C,"easy","What is the main function of DNA in living organisms?",["Store inherited biological instructions","Digest food in the stomach","Carry oxygen in red blood cells","Make sunlight"],0,"DNA stores genetic information used in the growth, function and reproduction of organisms.");
add("Chemistry",C,"easy","What is the chemical symbol for oxygen?",["O","Ox","Oy","Og"],0,"The element oxygen has the chemical symbol O.");
add("Physics",C,"easy","Which quantity is measured in volts?",["Potential difference","Electric current","Resistance","Power"],0,"Voltage, or potential difference, is measured in volts.");
add("Space",C,"easy","What is the name of the path an object follows as it travels around another object in space?",["Orbit","Axis","Crater","Spectrum"],0,"An orbit is the curved path of an object moving under gravity around another body.");
add("Earth science",C,"easy","Which gas makes up the largest percentage of Earth's dry atmosphere?",["Nitrogen","Oxygen","Carbon dioxide","Argon"],0,"Nitrogen makes up about 78 percent of Earth's dry atmosphere.");
add("Biology",C,"medium","During photosynthesis, plants take in which gas from the air?",["Carbon dioxide","Oxygen only","Nitrogen only","Helium"],0,"Plants use carbon dioxide and water, powered by light, to produce sugars and release oxygen.");
add("Chemistry",C,"medium","How many protons does a neutral carbon-12 atom contain?",["6","12","18","24"],0,"Carbon's atomic number is 6, so every carbon atom has six protons. The 12 refers to protons plus neutrons.");
add("Physics",C,"medium","A circuit has a 9 V battery and a 3 Ω resistor. What current flows through the resistor?",["3 A","6 A","12 A","27 A"],0,"Using Ohm's law, I = V ÷ R = 9 ÷ 3 = 3 amperes.");
add("Space",C,"medium","What is a light-year?",["A unit of distance","A unit of time","A planet's year","The time sunlight takes to reach Earth"],0,"A light-year is the distance light travels in one year, about 9.46 trillion kilometres.");
add("Earth science",C,"medium","What is the main difference between weather and climate?",["Weather describes short-term conditions; climate describes long-term patterns","Weather is global and climate is local only","They mean exactly the same thing","Climate changes every hour but weather never changes"],0,"Weather is the state of the atmosphere over short periods; climate summarizes patterns over many years.");
add("Biology",C,"difficult","In a simple food web, why can removing a top predator affect several other populations?",["Food-web relationships connect many species","Predators are the only organisms that need water","Every species eats the same food","Energy flows from predators to the Sun"],0,"Changing one population can affect its prey, competitors and other linked organisms throughout a food web.");
add("Chemistry",C,"difficult","A sample contains 2 moles of a substance. Approximately how many particles does it contain?",["1.204 × 10²⁴","6.02 × 10²³","2.00 × 10²³","3.01 × 10²³"],0,"One mole contains about 6.02 × 10²³ particles, so two moles contain about 1.204 × 10²⁴.");
add("Physics",C,"difficult","A 6 Ω resistor is connected across a 12 V supply. What power does it use?",["24 W","2 W","18 W","72 W"],0,"Current is V ÷ R = 2 A. Power is V × I = 12 × 2 = 24 watts.");
add("Space",C,"difficult","A star's spectrum shows its light shifted toward longer wavelengths. If the shift is caused by its motion, what does this indicate?",["It is moving away from the observer","It is moving toward the observer","It has stopped emitting light","It has become a planet"],0,"A redshift can indicate that a light source is moving away from the observer.");
add("Earth science",C,"difficult","Why can subduction zones produce both deep earthquakes and volcanic arcs?",["One plate sinks beneath another, causing rock changes and melting that can feed volcanoes","Two plates always move apart there","Ocean water turns directly into lava","The magnetic field melts the crust"],0,"At subduction zones, a sinking plate drives earthquakes and helps generate magma that can rise to form volcanic arcs.");


add("Ecology & environment",A,"easy","Which place is a habitat for a frog?",["A pond with plants and insects","A dry bookcase","A metal spoon","A toy box"],0,"A habitat provides the food, water, shelter and space an organism needs.");
add("Ecology & environment",A,"medium","A garden has fewer flowers after many bees disappear. What is one likely effect?",["Some plants may receive less pollination","All plants will grow faster","The soil becomes sunlight","Every insect becomes a bee"],0,"Many flowering plants depend on pollinators such as bees to move pollen between flowers.");
add("Ecology & environment",A,"difficult","A pond becomes polluted and small water insects decline. Why might fish also be affected?",["They may lose part of their food supply","Pollution makes fish become plants","Fish no longer need oxygen","The pond becomes a planet"],0,"Organisms in a food web depend on one another, so a change in one population can affect others.");
add("Weather & climate",B,"medium","Why does warm air often rise above cooler air?",["Warm air is usually less dense","Warm air has no mass","Gravity stops acting on warm air","Cool air turns into rock"],0,"When air warms it expands and becomes less dense, so it tends to rise while cooler, denser air sinks.");
add("Weather & climate",B,"difficult","A cold front moves into a warm, humid region. Which weather change is commonly possible?",["Brief heavy rain or thunderstorms","A permanent end to wind","An immediate solar eclipse","A change in Earth's orbit"],0,"A cold front can force warm moist air upward quickly, sometimes producing showers or thunderstorms.");
add("Weather & climate",C,"easy","Which instrument measures wind speed?",["Anemometer","Barometer","Thermometer","Rain gauge"],0,"An anemometer measures wind speed.");
add("Weather & climate",C,"medium","Why can a large ocean influence the climate of nearby land?",["The ocean stores and releases heat slowly","Ocean water blocks Earth's gravity","Salt creates all regional winds","The ocean stops sunlight"],0,"Water has a high heat capacity, so oceans moderate nearby temperatures and influence moisture and weather.");
add("Scientific thinking",A,"easy","Which action is an observation rather than a guess?",["The leaf feels rough","The plant is probably unhappy","Tomorrow will be rainy for sure","The seed wants to grow"],0,"An observation records information gathered with the senses or tools.");
add("Scientific thinking",B,"easy","What should you do first when you want to investigate a science question?",["Ask a clear question","Choose the result you want","Change every variable at once","Ignore what you observe"],0,"A clear, testable question helps guide a fair investigation.");
add("Scientific thinking",C,"easy","Which tool is best for measuring the mass of a small rock?",["A balance","A thermometer","A stopwatch","A compass"],0,"A balance measures mass.");
add("Scientific thinking",C,"medium","A graph shows plant height measured every week. Which feature helps you see the trend over time?",["The ordered measurements along the time axis","The colour of the paper","The student's favourite plant","The title font"],0,"Putting measurements in time order makes patterns and changes easier to identify.");
add("Engineering",A,"easy","What is an engineer most likely to do when designing a safer playground bridge?",["Plan, build and test a model","Guess without testing","Use materials without checking them","Avoid learning about the problem"],0,"Engineering uses planning, building and testing to solve practical problems.");
add("Engineering",A,"medium","You need to build a tower from paper that stands by itself. Which design is a good first test?",["Fold the paper into a wide, stable base","Balance it on one tiny corner","Make the base narrower than the top","Use only a loose flat sheet"],0,"A wider base can improve stability and help the tower resist tipping.");
add("Engineering",B,"easy","A prototype is:",["An early model used to test a design","The final product in every case","A list of unrelated facts","A type of weather instrument"],0,"A prototype is a model or early version that helps designers test and improve an idea.");
add("Engineering",C,"easy","What does a design constraint describe?",["A limit such as cost, size, time or available materials","The colour chosen for a logo only","A result that must always be hidden","A type of chemical bond"],0,"Constraints are limits that a design must work within.");
add("Engineering",C,"medium","Two bridge designs hold the same load. Design A uses less material. Which statement is best?",["A meets the load requirement with greater material efficiency","A is automatically unsafe","B must always be better","Material use cannot be compared"],0,"If both meet the same requirement, using less material can make a design more efficient.");
add("Engineering",C,"difficult","A water-treatment prototype removes visible sediment but not dissolved salt. What is the best next step?",["Add or test a process designed to remove dissolved ions","Assume the water is now fresh","Use a larger label","Stop measuring water quality"],0,"Different contaminants require different treatment methods; dissolved salts need processes such as reverse osmosis or distillation.");

const TOPICS = ["Surprise me — all science","Biology","Chemistry & matter","Physics","Earth science","Space","Weather & climate","Ecology & environment","Scientific thinking","Engineering"];
const $ = (selector, root=document) => root.querySelector(selector);
const shuffle = values => {
  const result = [...values];
  for (let i=result.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
};
function initScienceChallenge() {
  const root=$("#scienceChallengeLab");
  if (!root || root.dataset.ready==="true") return;
  root.dataset.ready="true";
  root.innerHTML = `
    <div class="science-challenge-heading">
      <div><p class="eyebrow">WORLDSEED · AGES 6–12</p><h2>Science Challenge Lab</h2>
      <p>Explore living things, space, weather, matter, forces, the environment and engineering. Choose a level—or let the Lab surprise you with a fresh question.</p></div>
      <div class="science-challenge-orb" aria-hidden="true">✦</div>
    </div>
    <div class="science-challenge-filters">
      <label>Age range<select id="sciAge"><option value="6–8">Ages 6–8</option><option value="9–10">Ages 9–10</option><option value="11–12">Ages 11–12</option></select></label>
      <label>Science topic<select id="sciTopic">${TOPICS.map((t,i)=>'<option value="'+(i===0?"all":t)+'">'+t+'</option>').join("")}</select></label>
      <label>Difficulty<select id="sciLevel"><option value="all">Mixed · easy to difficult</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="difficult">Difficult</option></select></label>
      <button type="button" class="button primary" id="sciStart">Surprise me ↻</button>
    </div>
    <div class="science-challenge-stats"><span id="sciTag">READY TO EXPLORE</span><span id="sciCount">0 answered</span><span id="sciScore">Score 0 / 0</span></div>
    <article class="science-question-card" aria-live="polite">
      <p class="science-question-kicker" id="sciKicker">YOUR FIRST QUESTION</p>
      <h3 id="sciQuestion">Choose an age range and start exploring.</h3>
      <div class="science-answer-options" id="sciOptions"></div>
      <p class="science-answer-feedback" id="sciFeedback" role="status">Choose an answer to see an explanation. Every question is a chance to learn.</p>
      <div class="science-question-actions"><button type="button" class="button outline" id="sciHint">Give me a hint</button><button type="button" class="button primary" id="sciNext" disabled>Next question →</button></div>
    </article>
    <div class="science-challenge-footer"><span id="sciBankSize"></span><span>Questions are original WORLDSEED practice material, informed by public science-learning topic frameworks.</span></div>
  `;
  const age=$("#sciAge",root),topic=$("#sciTopic",root),level=$("#sciLevel",root);
  const question=$("#sciQuestion",root),options=$("#sciOptions",root),feedback=$("#sciFeedback",root);
  const next=$("#sciNext",root),hint=$("#sciHint",root);
  let deck=[],current=null,answered=false,asked=0,correct=0,sessionKey="ws-science-challenge-session";
  try {
    const saved=JSON.parse(localStorage.getItem(sessionKey)||"null");
    if(saved && saved.date===new Date().toDateString()){asked=Number(saved.asked)||0;correct=Number(saved.correct)||0;}
  } catch {}
  function updateStats(){
    $("#sciCount",root).textContent=asked+" answered";
    $("#sciScore",root).textContent="Score "+correct+" / "+asked;
  }
  function pool(){
    return QUESTIONS.filter(item=>item.age===age.value &&
      (topic.value==="all" || item.topic===topic.value) &&
      (level.value==="all" || item.level===level.value));
  }
  function draw(){
    if(!deck.length) deck=shuffle(pool());
    current=deck.shift()||null;
    answered=false;next.disabled=true;hint.disabled=!current;
    if(!current){
      question.textContent="No questions in this combination yet.";
      options.innerHTML="";
      feedback.textContent="Choose Mixed difficulty or Surprise me to explore more topics.";
      $("#sciTag",root).textContent="TRY ANOTHER FILTER";
      return;
    }
    $("#sciTag",root).textContent=current.topic.toUpperCase()+" · "+current.level.toUpperCase();
    $("#sciKicker",root).textContent="QUESTION "+(asked+1)+" · AGES "+age.value;
    question.textContent=current.question;
    options.innerHTML=current.choices.map((choice,index)=>
      '<button type="button" class="science-answer-option" data-answer="'+index+'"><span>'+String.fromCharCode(65+index)+'</span><b>'+choice+'</b></button>'
    ).join("");
    feedback.textContent="Choose the best answer. You can ask for a hint first.";
    feedback.className="science-answer-feedback";
    options.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>choose(Number(button.dataset.answer))));
  }
  function choose(index){
    if(answered||!current)return;
    answered=true;asked++;
    const isCorrect=index===current.answer;
    if(isCorrect)correct++;
    options.querySelectorAll("button").forEach((button,i)=>{
      button.disabled=true;
      if(i===current.answer)button.classList.add("is-correct");
      else if(i===index)button.classList.add("is-wrong");
    });
    feedback.textContent=(isCorrect?"That's right! ":"Good try! ")+current.why;
    feedback.className="science-answer-feedback "+(isCorrect?"is-good":"is-review");
    next.disabled=false;hint.disabled=true;updateStats();
    try{localStorage.setItem(sessionKey,JSON.stringify({date:new Date().toDateString(),asked,correct}));}catch{}
  }
  $("#sciStart",root).addEventListener("click",()=>{deck=shuffle(pool());draw();});
  next.addEventListener("click",draw);
  hint.addEventListener("click",()=>{
    if(!current||answered)return;
    const hints={
      easy:"Think about the basic science idea in the question.",
      medium:"Think about what you have observed in nature or in a classroom investigation.",
      difficult:"Break the question into smaller parts and use the scientific principle you know."
    };
    feedback.textContent=hints[current.level]+" Then choose the answer you think is best.";
  });
  [age,topic,level].forEach(control=>control.addEventListener("change",()=>{deck=shuffle(pool());draw();}));
  $("#sciBankSize",root).textContent=QUESTIONS.length+" original questions in the bank · new random order each round";
  updateStats();
  draw();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initScienceChallenge);
else initScienceChallenge();
