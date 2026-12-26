/* Independently written original curriculum-themed reading practice — Grades 5–7. */
CPictures("s1-5-mono",1,"A nature walk",["book","plant","map","bottle","bin","binoculars"],[
 ["Mariam fills this before the class leaves the school. She drinks from it when the group stops to rest.","bottle","A reusable water bottle is used for drinking."],
 ["The class uses this to find the path to the garden. It shows the roads and different places.","map","A map shows roads and locations."],
 ["Nadia sees a small green thing growing in the earth. It has leaves and needs water and sunlight.","plant","The picture shows a living plant."],
 ["A pupil looks through this object to see a bird high in a tree without moving closer.","binoculars","Binoculars help people see distant objects."],
 ["At the end of the walk, pupils put their empty paper bags into this object to keep the area clean.","bin","A waste bin receives rubbish."]
]);
CRegister("s1-5-mono",2,CText("A Seed for Tomorrow","A little patience helps a sunflower grow.",TEXT_INDEX["g5-garden"].paragraphs,TEXT_INDEX["g5-garden"].vocab),EXTRA["g5-garden"].t);
CContinuation("s2-5-mono",1,"Helping one another",[
 "Aisha saw her friend carrying a heavy box of books.", "The football team needed one more player.", "Khalid could not find his pencil before class.", "The group had finished making their school display.", "Maha's neighbour was carrying shopping bags."
],["She offered to carry one bag to the door.","His friend lent him a spare pencil.","They tidied the table and put the materials away.","She helped her friend carry it safely to the classroom.","The teacher opened a book to read alone.","They invited a classmate to join their game."],[3,5,1,2,0],[
 "Helping carry the heavy box follows the first action.","Inviting a classmate fills the missing player position.","Lending a spare pencil solves the missing-pencil problem.","Tidying follows finishing a display.","Carrying a bag helps the neighbour."
]);
CRegister("s2-5-mono",2,CText("An invitation to help","Read Jana's email about a school teamwork day.",[
 "Dear Sara, Our class is having a teamwork day next Monday. We will meet at the school library at nine o'clock.",
 "The teacher wants us to make reading boxes for younger pupils. I will bring coloured paper, and Fatima will bring scissors. You can help by bringing some clean cardboard boxes from home.",
 "We will work in groups of four. Before lunch, we will fill the boxes with books and put labels on them. Then the younger pupils can borrow stories to read at home.",
 "I hope you can join us. Please tell me on Sunday if you are coming. Your friend, Jana"
]),[
 CS("When is the teamwork day?","next Monday|Monday","Jana says the teamwork day is next Monday."),
 CS("Where will the group meet?","school library|the school library|at the school library","They will meet at the school library."),
 CS("What will Fatima bring?","scissors|some scissors","Fatima will bring scissors."),
 CS("How many pupils will be in each group?","four|4|four pupils|four students","They will work in groups of four."),
 CS("When should Sara tell Jana if she can come?","Sunday|on Sunday","Jana asks her to reply on Sunday.")
]);
CNotices("s1-5-bili",1,"Healthy choices at school",[
 "Fruit Day is on Thursday after lunch. Bring one piece of fruit to share. Wash it at home before coming to school.",
 "Water station: Fill reusable bottles here before your sports lesson. Do not put juice or other drinks in the water dispenser.",
 "The healthy snack club meets in Room 4. Please bring a small notebook. All ingredients are available at school.",
 "Keep food allergies safe: Read the label before sharing a snack. Ask your teacher if you do not know an ingredient.",
 "The school nurse will give a talk about healthy sleep at 9:30. Families can read a summary of her advice tomorrow."
],[
 CM("Notice A: What must students do before school?","Wash the fruit",["Buy juice","Bring a sandwich"],"The notice asks pupils to wash fruit at home."),
 CM("Notice B: What may students put in the dispenser?","Only water",["Juice","Milk"],"It is a water dispenser, and other drinks are not allowed."),
 CM("Notice C: Where does the club meet?","Room 4",["School library","Sports field"],"The notice identifies Room 4."),
 CM("Notice D: What should students check first?","The food label",["Their timetable","The weather"],"The notice tells students to read the label."),
 CM("Notice E: When is the nurse's talk?","9:30",["10:30","Tomorrow at 9:00"],"The notice gives 9:30.")
]);
CRegister("s1-5-bili",2,CText("The healthy picnic","Read Amal's story about a picnic and a kind decision.",[
 "Amal and her class visited a park on Tuesday morning. They carried picnic baskets with healthy snacks. Amal brought dates, a small cheese sandwich and a bottle of water.",
 "When the class stopped under a big tree, Amal noticed that her friend Rania had forgotten her snack. Rania looked worried, but Amal offered to share her dates and sandwich. Their teacher thanked Amal for being helpful.",
 "After lunch, the children walked around the park. They collected their rubbish in a large bag and put it into the proper bin near the entrance. Before returning to school, the teacher asked them to describe one healthy choice they had made.",
 "Amal wrote about drinking water during the walk. She felt proud of making a healthy choice and helping her friend."
 ]),[
 CS("When did the class visit the park?","Tuesday morning|on Tuesday morning|Tuesday","They visited on Tuesday morning."),
 CS("Where did they stop for their picnic?","under a big tree|under a tree|under the big tree","They stopped under a big tree."),
 CS("Why was Rania worried?","she had forgotten her snack|she forgot her snack|forgotten her snack|forgot her snack","Rania had forgotten her snack."),
 CS("Where was the proper bin?","near the entrance|at the entrance","The proper bin was near the entrance."),
 CS("What healthy choice did Amal describe?","drinking water|drinking water during the walk|she drank water","Amal wrote about drinking water.")
]);
CPictures("s2-5-bili",1,"Objects in an adventure story",["book","plant","map","bottle","bin","lantern"],[
 ["The main character opens this and reads a story about a journey. It has many pages and colourful pictures inside.","book","A book has pages and can contain stories."],
 ["The children study this to choose the correct path through the village. It shows the roads, places and the old bridge.","map","A map shows places and routes."],
 ["At the end of the story, the girl puts water on this every morning. It grows new green leaves beside the window.","plant","A plant grows when cared for."],
 ["The boy uses this when it becomes dark near the old house. It gives him light so he can see the path.","lantern","A lantern provides light in the dark."],
 ["The children drink from this container after walking a long way. They fill it again at home.","bottle","A water bottle is a refillable drink container."]
]);
CRegister("s2-5-bili",2,CText("The story-sharing afternoon","Read a message to a friend about a storytelling activity.",[
 "Dear Hamad, Our English teacher has planned a story-sharing afternoon for Wednesday. Each student will choose a short story to read and explain. We can bring a book from home or choose one from the school library.",
 "I have chosen a story about a brave girl who finds her way home after getting lost in a garden. My favourite part is when she asks a gardener for help. I will draw a picture of that scene.",
 "The activity starts at 1:15 in the English classroom. We should speak for two minutes and tell the class the story's message. We do not need to read every page aloud.",
 "Please tell me which story you have chosen by Tuesday morning. I hope you will enjoy the afternoon. Your friend, Rashid"
]),[
 CT("The story-sharing activity takes place on Wednesday.",true,"The message says Wednesday."),
 CT("Every student must bring a book from home.",false,"Students can choose one from the school library."),
 CT("Rashid's chosen story is about a girl who gets lost in a garden.",true,"The second paragraph describes the story."),
 CT("The activity takes place in the science laboratory.",false,"It takes place in the English classroom."),
 CT("Students must read every page of their story aloud.",false,"The message says they do not need to read every page aloud.")
]);
CStatements("s1-6-mono",1,"Three school roles",[
 ["A · The librarian","The librarian helps students choose suitable books. Every morning she checks which books have been returned. She prepares a small display of interesting titles near the entrance. On Thursday afternoons she runs a reading club where pupils can discuss stories they have read."],
 ["B · The science technician","The technician prepares materials before science lessons. He checks equipment to make sure it is clean and safe. He also labels containers and puts them in the correct cupboards. After each experiment, he collects the equipment and prepares the room for the next class."],
 ["C · The school caretaker","The caretaker arrives early to open the building. He checks classroom doors, reports broken lights and makes sure that paths are clear. When a desk is damaged, he arranges a repair. He also looks after the garden and makes sure the outdoor areas are tidy."]
],[
 CX("Who prepares a display of interesting books?",["A · Librarian","B · Technician","C · Caretaker"],0,"The librarian makes a display."),
 CX("Who checks equipment before lessons?",["A · Librarian","B · Technician","C · Caretaker"],1,"The technician checks science equipment."),
 CX("Who arranges repairs to damaged desks?",["A · Librarian","B · Technician","C · Caretaker"],2,"The caretaker arranges desk repairs."),
 CX("Who labels containers?",["A · Librarian","B · Technician","C · Caretaker"],1,"The technician labels containers."),
 CX("Who opens the building early?",["A · Librarian","B · Technician","C · Caretaker"],2,"The caretaker arrives early to open the building.")
]);
CRegister("s1-6-mono",2,CText("A day at the library","Read an email about helping the school librarian.",[
 "Dear Khalifa, Our school library is organising a book sorting day on Thursday. I have volunteered because I enjoy helping people find books. The librarian has asked us to arrive at 8:45, after the morning assembly.",
 "We will work in pairs. Two students will check the labels on returned books while another pair will arrange books on the correct shelves. I will help make a list of damaged books. The librarian will provide all materials, so please do not buy anything.",
 "At eleven o'clock we will stop for a short break in the courtyard. After the break, we will prepare a display of books about work and different jobs. We should finish before the last lesson. You can join us even if you have never worked in the library before.",
 "Please reply by Wednesday. Best wishes, Ali"
]),[
 CT("The book sorting day is on Thursday.",true,"The email specifies Thursday."),
 CT("Volunteers should arrive before the morning assembly.",false,"They arrive after the assembly."),
 CT("Everyone will work alone.",false,"They will work in pairs."),
 CT("Students must buy all their own materials.",false,"The librarian provides all materials."),
 CT("The group will prepare a display of books about jobs.",true,"The last paragraph describes the job display.")
]);
CNotices("s2-6-mono",1,"Travel around the world",[
 "Museum visitors: Guided tours begin every hour from 10:00 until 3:00. Please arrive at the information desk five minutes before your tour starts.",
 "Mountain path: Follow the marked route and wear suitable shoes. The route closes at sunset, so all visitors should return before it becomes dark.",
 "City bus notice: This bus travels to the old market and the harbour. Buy a ticket from the machine beside the station entrance.",
 "Beach visitor centre: Maps of the coast are available at reception. The centre is closed on Friday mornings but opens again at midday.",
 "Airport information: Passengers travelling to Salalah should go to Gate 7. Boarding begins twenty minutes before the scheduled departure listed on the screen."
],[
 CM("Notice A: Where should visitors go before the tour?","To the information desk",["To the airport gate","To the museum shop"],"The notice asks visitors to arrive at the information desk."),
 CM("Notice B: When should walkers return?","Before it becomes dark",["After sunset","At midnight"],"The route closes at sunset."),
 CM("Notice C: Where can passengers buy tickets?","At the machine beside the entrance",["At the harbour","On the bus only"],"The ticket machine is beside the station entrance."),
 CM("Notice D: When is the centre closed?","Friday morning",["Every afternoon","Saturday morning"],"It closes Friday mornings."),
 CM("Notice E: Which gate is for Salalah?","Gate 7",["Gate 2","Gate 10"],"The notice specifies Gate 7.")
]);
CRegister("s2-6-mono",2,CText("A journey to the old fort","A family trip to an Omani landmark.",[
 "Last Friday, Yousuf travelled with his parents and sister to a village in the mountains. They left Muscat at seven o'clock. His father had planned the route using a map because the family had not visited the village before.",
 "When they arrived, they walked to an old fort on a hill. A local guide welcomed them and explained how people had once used the fort to watch the roads. Yousuf took a photograph from the top of the stairs. His sister bought a small handmade basket from a nearby shop.",
 "In the afternoon, the family ate lunch under a shady tree next to the farms. Yousuf wrote the village name in his notebook so he could tell his classmates about the visit.",
 "On the journey home, he said that exploring a new place had helped him learn more about Oman."
]),[
 CS("When did the family leave Muscat?","seven o'clock|7 o'clock|7:00|at seven o'clock|at 7","They left at seven o'clock."),
 CS("Where was the fort?","on a hill|a hill","The fort was on a hill."),
 CS("Who explained the history of the fort?","local guide|a local guide|the guide|a guide","A local guide explained it."),
 CS("What did Yousuf's sister buy?","a handmade basket|handmade basket|a small handmade basket|basket|a basket","She bought a small handmade basket."),
 CS("Why did Yousuf write the village name in his notebook?","so he could tell his classmates about the visit|to tell his classmates about the visit|to tell his classmates","He wanted to tell his classmates about the visit.")
]);
CPictures("s1-6-bili",1,"Living things and their habitats",["bird","fish","butterfly","turtle","plant","tree"],[
 ["This living thing swims in water. It uses its fins and tail to move and breathes through special parts called gills.","fish","A fish swims with fins and uses gills."],
 ["This animal has a hard shell that protects its body. It moves slowly and may be found near water.","turtle","A turtle has a protective shell."],
 ["This small flying insect has colourful wings. It often visits flowers and helps move pollen from one flower to another.","butterfly","A butterfly is a colourful insect with wings."],
 ["This living thing has feathers and a beak. It can build a nest in a safe place to lay its eggs.","bird","A bird has feathers, a beak and lays eggs."],
 ["This living thing grows tall with a wooden trunk, branches and many leaves. It can provide shade for people.","tree","A tree has a trunk and branches."]
]);
CRegister("s1-6-bili",2,CText("The rescue by the garden","A student learns how to care for a living thing.",[
 "During a school visit to the garden on Monday, Fahad noticed a small bird sitting quietly under a tree. One wing appeared to be injured. He remembered that his teacher had warned students not to touch wild animals without adult help. Instead of trying to pick it up, he called the teacher immediately.",
 "The teacher asked the class to stand back so the bird would not become frightened. She contacted a local wildlife volunteer, who arrived with a special box. The volunteer examined the bird and explained that it needed care before it could fly safely again. Fahad listened carefully and asked how birds find food.",
 "Later, the class made a poster reminding pupils to respect the animals that live near the school. They placed a shallow bowl of clean water in a quiet corner of the garden, where birds could drink safely.",
 "Fahad felt pleased because he had helped the bird in a sensible way. He learnt that caring for living things also means understanding when to ask for help."
]),[
 CT("Fahad saw the bird under a tree.",true,"The first paragraph describes the bird under a tree."),
 CT("He picked the injured bird up without adult help.",false,"He called the teacher rather than picking it up."),
 CT("A wildlife volunteer arrived with a special box.",true,"The volunteer brought a special box."),
 CT("The pupils placed a bowl of milk in the garden.",false,"They placed a bowl of clean water."),
 CT("Fahad learnt that adults can help when a wild animal is injured.",true,"He learnt when to ask for help.")
]);
CNotices("s2-6-bili",1,"People at work",[
 "Library assistant needed: Help organise returned books on Monday morning. Volunteers should report to the librarian at 9:00 and wear their school identification card.",
 "The school nurse is meeting Grade 6 pupils in Room 8 today. Bring your health notebook. The meeting begins immediately after the morning break.",
 "Art workshop: A local designer will explain how to prepare a sketch on Thursday. Students should bring pencils; all other materials will be provided.",
 "Reception notice: Visitors must sign the register before entering the school building. Staff at the desk can help visitors find the correct classroom or office.",
 "Science technician demonstration: Meet in the science lab at 11:15. For safety, do not touch any equipment until the technician gives permission."
],[
 CM("Notice A: Who should volunteers report to?","The librarian",["The designer","The school nurse"],"Volunteers report to the librarian."),
 CM("Notice B: What should pupils bring?","Their health notebook",["A pencil case","A library card"],"The nurse asks for a health notebook."),
 CM("Notice C: What must students bring?","Pencils",["Paint","All other materials"],"Pencils are needed; other materials are provided."),
 CM("Notice D: What must visitors do first?","Sign the register",["Enter a classroom","Call the science technician"],"Visitors sign before entering."),
 CM("Notice E: When may students touch equipment?","After the technician gives permission",["Before the demonstration","As soon as they arrive"],"Permission is required for safety.")
]);
CRegister("s2-6-bili",2,CText("Meet the community workers","Read an email about the careers morning.",[
 "Dear Laila, Our school is holding a careers morning next Tuesday. We will meet in the assembly hall at 8:30 and listen to short talks by people who work in our community. I am excited because I want to learn more about jobs that help other people.",
 "The first speaker will be a nurse who works at a health centre. She will explain how she cares for patients and keeps records. Next, a landscape designer will show drawings of school gardens. She will tell us which skills are useful when planning outdoor spaces.",
 "After the morning break, a librarian will demonstrate how she organises books and helps readers find information. We can ask one question after each talk. Our teacher wants us to take notes about the skills needed for one job. We will discuss our notes in pairs during Thursday's English lesson.",
 "Please bring a notebook and a pencil. The school will provide all the other materials. Write to me if you would like to sit beside me. Your friend, Huda"
]),[
 CS("When will the careers morning take place?","next Tuesday|Tuesday|on Tuesday","The message specifies next Tuesday."),
 CS("Where will students meet?","assembly hall|the assembly hall|in the assembly hall","Students meet in the assembly hall."),
 CS("Who will show drawings of school gardens?","landscape designer|a landscape designer|the landscape designer","A landscape designer will show the drawings."),
 CS("How many questions may students ask after each talk?","one|1|one question","One question is allowed after each talk."),
 CS("When will students discuss their notes?","Thursday's English lesson|Thursday English lesson|Thursday|on Thursday","They discuss them during Thursday's English lesson.")
]);
CContinuation("s1-7-mono",1,"Everyday routines",[
 "Amna often forgot her notebook because she prepared her schoolbag in a hurry every morning. One evening, she decided to try a different routine.", 
 "Faisal noticed that he was using more water than necessary when washing his hands. He wanted to change this habit without affecting his daily routine.",
 "Maha had a free hour after school, but she did not want to spend it looking at her phone. She chose to prepare for the next day's lessons.",
 "The school bus arrived early on Monday. Ahmed was still searching for his sports shoes, so he asked his brother for help.",
 "At the end of each lesson, the teacher asked students to write one thing they had understood and one question they still had."
],[
 "They found the shoes beside the door just before the bus left.",
 "She wrote a checklist and organised her bag before going to bed.",
 "The class used these notes to decide what needed more explanation the next day.",
 "She reviewed two pages of her English book and then took a short walk.",
 "He turned off the tap while using soap and opened it again when needed.",
 "They travelled to a different country for an unexpected holiday."
],[1,4,3,0,2],["Preparing at night changes the hurried routine.","Turning off the tap helps reduce unnecessary water.","Reviewing lessons and walking uses the free hour.","Finding the shoes solves Ahmed's immediate problem.","The notes inform the next lesson."]);
CRegister("s1-7-mono",2,CText("Ten Minutes Earlier","A new daily routine makes Lina's mornings calmer.",[
 ...TEXT_INDEX["g7-time"].paragraphs,
 "On Friday, she checked her checklist and decided to keep it for the rest of the month. Her younger brother asked how she had become so organised. She showed him the list and suggested that he make his own."
],TEXT_INDEX["g7-time"].vocab),[
 CS("What did Lina often forget before changing her routine?","something important|important things|her school things","The first paragraph says she sometimes forgot something important."),
 CS("Who suggested preparing everything the night before?","her older sister|older sister|her sister|sister","Her older sister suggested this."),
 CS("How long did the evening routine take at first?","fifteen minutes|15 minutes|15 min","It initially took fifteen minutes."),
 CS("How much earlier did Lina arrive at the bus stop?","ten minutes|10 minutes|ten minutes earlier|10 minutes earlier","She arrived ten minutes earlier."),
 CS("What did Lina show her younger brother?","the checklist|her checklist|the list|a checklist|her list","She showed him the list.")
]);
CPictures("s2-7-mono",1,"A healthy snack stall",["apple","sandwich","bowl","bottle","dates","spoon"],[
 ["A student chooses a round, red fruit from the stall. She washes it before eating it during her morning break.","apple","The picture of an apple matches the fruit description."],
 ["Yusuf places cheese between two slices of bread to make a simple snack. He wraps it before putting it into his bag.","sandwich","Cheese between bread makes a sandwich."],
 ["This container is filled with clean drinking water. The pupil uses it again instead of buying a disposable plastic cup.","bottle","A reusable bottle can be filled with water."],
 ["The stall offers small sweet brown fruits that grow on palm trees. The children enjoy eating these with a healthy meal.","dates","Dates are sweet fruits from palm trees."],
 ["A pupil wants to eat soup from the dish. She uses this small utensil to lift the liquid to her mouth.","spoon","A spoon is used to eat soup."]
]);
CRegister("s2-7-mono",2,CText("A healthy food fair","Read an email about organising a balanced-meal stall.",[
 "Dear Ibrahim, Thank you for joining our class food fair. It will take place in the school hall on Thursday morning. Each team is preparing a healthy meal that visitors can learn about. Our team has chosen a traditional breakfast with dates, bread, cheese and fresh fruit. We will explain why different foods are useful rather than simply describing their taste.",
 "Our teacher has asked each group to prepare a small information card listing the ingredients. I will make this card on Wednesday evening. You are responsible for bringing a clean tablecloth. Mariam will bring reusable plates, and Rashid will fill a jug with drinking water. The school will provide the food, so nobody needs to buy ingredients.",
 "We should arrive at the hall by 8:15, fifteen minutes before the doors open. During the fair, we will describe the meal, answer questions and encourage visitors to choose suitable portion sizes. If someone has a food allergy, we should ask the teacher before offering anything. We must also keep our table tidy and avoid wasting food.",
 "At eleven o'clock the teacher will collect our information cards and ask us to evaluate our teamwork. I think the activity will help us understand how to make balanced food choices. Please confirm that you can bring the tablecloth by Tuesday. Best wishes, Salim"
]),[
 CS("Where will the food fair take place?","school hall|the school hall|in the school hall","The fair takes place in the school hall."),
 CS("Who will make the information card?","Salim|the writer","Salim says he will make the card."),
 CS("What is Ibrahim responsible for bringing?","a clean tablecloth|clean tablecloth|tablecloth|a tablecloth","Ibrahim brings the clean tablecloth."),
 CS("When should the group arrive?","8:15|8.15|at 8:15|8:15 am","The group should arrive by 8:15."),
 CS("What should students do if someone has a food allergy?","ask the teacher|ask the teacher before offering food|ask the teacher before offering anything","They should ask the teacher first.")
]);
CShortTF("s1-7-bili",1,"Getting around responsibly",[
 "Text A: The cycling club meets on Saturday beside the park gate. Riders must wear helmets and carry drinking water. The teacher will check bicycles before the group starts.",
 "Text B: The city bus stops near the museum every thirty minutes. Tickets can be bought from the station machine. Passengers should wait behind the yellow line.",
 "Text C: A local walking group follows the old village path twice a week. It starts early to avoid midday heat. The route is closed after heavy rain.",
 "Text D: The school transport survey asks students how they travel to lessons. Responses are anonymous. The committee will use the results to discuss safer arrival routes.",
 "Text E: The harbour ferry leaves at nine o'clock each morning. Visitors should arrive fifteen minutes earlier. The ferry does not carry private cars."
],[
 CT("Text A: Riders must wear helmets.",true,"The cycling notice requires helmets."),
 CT("Text B: The bus stops near the museum every hour.",false,"It stops every thirty minutes."),
 CT("Text C: The walking route remains open after heavy rain.",false,"It closes after heavy rain."),
 CT("Text D: Students' names are required in the survey.",false,"Responses are anonymous."),
 CT("Text E: The ferry leaves at nine o'clock.",true,"The text gives nine o'clock.")
]);
CRegister("s1-7-bili",2,CText("A safer journey to school","Read the transport committee's exchange.",[
 "Dear students, The school travel committee is planning a safe-journeys week. We want pupils to learn how different forms of transport affect road safety and the environment. Each class will investigate one method of travel. We are not asking students to change how they come to school without discussing it with their families.",
 "Dear organiser, Our group would like to study walking and cycling. We can compare the two journeys on a map. We suggest interviewing the crossing supervisor because he sees the busiest periods near the gate. We also want to make a poster about wearing a helmet and using marked crossings. Could we display it near the entrance?",
 "Thank you for the suggestion. Your group may use the notice board beside the reception desk. Please keep the route maps small so they do not cover other information. Interviews should take place on Wednesday at 10:30, when the supervisor is available. Bring a notebook to record your answers.",
 "We will prepare the poster on Thursday afternoon. Our group has decided to include a traffic-light symbol and three short safety messages. We will explain our findings in a five-minute talk on Sunday. We hope other pupils will understand which safety choices suit their journey.",
 "Agreed. Please send your finished poster to the committee before Saturday evening. We will print the display materials at school."
]),[
 CM("What is the main aim of safe-journeys week?","To learn about transport, safety and the environment",["To make everyone use one form of transport","To organise a long cycling race"],"The first message explains the aim."),
 CM("Why does the group want to interview the crossing supervisor?","He sees the busiest times by the gate",["He sells helmets","He designs school uniforms"],"The group says he observes busy periods."),
 CM("Which two methods will the group compare?","Walking and cycling",["Driving and flying","Bus and ferry"],"The group chooses walking and cycling."),
 CM("Why should the route maps be small?","So they do not cover other information",["To make the map difficult to read","To avoid using the notice board"],"The organiser states the reason."),
 CM("What must students discuss with their families?","Any change to how they travel to school",["Buying new textbooks","The colour of their poster"],"The opening message explains family discussion."),
 CM("How will the display materials be printed?","At school",["At the supervisor's home","By each student's family"],"The final message says printing will be done at school."),
 CG("Interview day: ____.",["Wednesday"],2,"The interview should take place on Wednesday."),
 CG("Take a ____ to record answers.",["notebook"],2,"The group should bring a notebook."),
 CG("Length of the presentation: ____ minutes.",["five","5"],2,"They plan a five-minute talk."),
 CG("Send the finished poster by Saturday ____.",["evening"],2,"The deadline is before Saturday evening.")
]);
CNotices("s2-7-bili",1,"Sports and games notices",[
 "Basketball practice begins in the sports hall at 3:30 on Tuesday. Bring clean indoor shoes. The coach will provide balls and explain the rules before the first game begins.",
 "School chess club: Players of all levels are welcome on Wednesday during lunch. Beginners can take part in friendly games. Experienced members will explain the rules and help new players.",
 "Cycling event: Meet beside the park entrance at 7:30 on Saturday. Helmets are required. Bring a water bottle and check your bicycle before the ride. Younger riders should attend with an adult.",
 "Volleyball tournament: Teams must register four players with the sports teacher before Thursday. All games will take place in the covered court. A timetable will be displayed near the reception desk.",
 "Swimming club notice: The introductory session is on Sunday. Students should bring a towel and suitable clothes. The instructor will explain pool safety before any student enters the water."
],[
 CM("Notice A: What must students bring?","Clean indoor shoes",["Basketballs","A chessboard"],"The coach provides balls, while shoes are required."),
 CM("Notice B: Who can join chess club?","Players of all levels",["Experienced players only","Teachers only"],"The notice welcomes all levels."),
 CM("Notice C: What is required for cycling?","A helmet",["A volleyball","A chess set"],"Helmets are required."),
 CM("Notice D: How many players must each team register?","Four",["Five","Six"],"Four players are registered."),
 CM("Notice E: What happens before students enter the pool?","The instructor explains safety",["They play volleyball","They buy a towel"],"Safety instruction comes before swimming.")
]);
CRegister("s2-7-bili",2,CText("Should every pupil join a sport?","Consider the benefits and choices involved in school sport.",[
 "Sport can make a school day more active and enjoyable. When pupils take part in games regularly, they learn to follow rules, communicate and cooperate with others. Team activities such as football and volleyball also give students a chance to practise sharing responsibility. A teacher can help pupils understand that playing fairly matters more than winning every game.",
 "However, asking every pupil to join the same sport would not be a good idea. Some students enjoy running and cycling, while others prefer walking, chess or a less competitive activity. Pupils with different physical abilities may need adapted rules or different equipment. A school can offer choices so that participation feels welcoming rather than stressful.",
 "One practical way to increase participation is to organise a weekly activity hour. Pupils could try different activities during the first four weeks and then choose the one they enjoy. Teachers should check whether the equipment is safe and whether every student has an opportunity to join in. Students could record their own enjoyment rather than comparing only scores and times.",
 "In my view, schools should encourage regular activity, but they should not force pupils into one particular sport. By offering different choices, schools can support health, confidence and cooperation. The most important goal is for every pupil to find an activity they can enjoy safely."
]),[
 CS("Give one skill pupils learn when taking part in games.","follow rules|following rules|communicate|communication|cooperate|cooperation|sharing responsibility|share responsibility","Paragraph 1 identifies rule-following, communication and cooperation."),
 CS("What matters more than winning every game?","playing fairly|fair play|to play fairly","The teacher highlights fair play."),
 CS("What may pupils with different physical abilities need?","adapted rules|different equipment|adapted rules or different equipment|different rules or equipment","The second paragraph identifies adapted rules or equipment."),
 CS("What weekly event could increase participation?","a weekly activity hour|weekly activity hour|activity hour","The writer proposes an activity hour."),
 CS("How long could pupils try different activities before choosing one?","four weeks|4 weeks|the first four weeks","They could try activities for four weeks."),
 CS("What could pupils record instead of comparing only scores and times?","their own enjoyment|enjoyment|how much they enjoy it","The third paragraph suggests recording enjoyment."),
 CT("The writer believes all pupils should join the same sport.",false,"The writer rejects a single compulsory sport."),
 CT("Team activities can teach pupils to share responsibility.",true,"The opening paragraph lists this benefit."),
 CT("Teachers should check that the equipment is safe.",true,"The activity-hour proposal includes safety."),
 CT("The writer's main goal is winning competitions.",false,"The main goal is enjoyable, safe participation.")
]);
