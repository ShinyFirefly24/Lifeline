// Lifeline content. Summaries of standard public guidance; see each article's source.
// Categories: aid = First aid, dis = Disasters, surv = Survival, home = Home safety
window.CATS = { aid: 'First aid', dis: 'Disasters', home: 'Home safety', surv: 'Survival skills' };

window.ART = [
{ id:'cpr', t:'CPR (adult)', c:'aid', e:'🫀', tool:'cpr',
  k:'not breathing unconscious cardiac arrest heart stopped compressions resuscitation aed defibrillator collapse collapsed gasping',
  s:'American Heart Association; American Red Cross',
  warn:'Call emergency services first (or have someone call) and send someone for an AED.',
  steps:[
    'Make sure the scene is safe.',
    'Tap the person and shout "Are you OK?" Check for normal breathing for no more than 10 seconds. Gasping is NOT normal breathing.',
    'If unresponsive and not breathing normally: call emergency services and put the phone on speaker.',
    'Kneel beside them. Put the heel of one hand on the center of the chest (lower half of the breastbone), other hand on top.',
    'Push hard and fast: at least 2 in (5 cm) deep, 100–120 pushes per minute. Let the chest come all the way back up each time. Use the CPR beat tool.',
    'If you are trained and willing: give 30 compressions, then 2 rescue breaths (tilt head, lift chin, pinch nose, 1 second each, watch the chest rise). Otherwise do hands-only CPR: compressions without stopping.',
    'As soon as an AED arrives, turn it on and follow its voice prompts. Keep clear when it says to.',
    'Keep going until help takes over, the AED tells you to stop, the person starts breathing normally, or you are too exhausted to continue. Swap with another person every 2 minutes if you can.'
  ],
  dont:['Don\'t stop compressions for more than 10 seconds.','Don\'t worry about hurting them. Broken ribs heal; without CPR they will die.'],
  more:[{h:'Children (1 year to puberty)', i:['Use one or two hands, about 2 in (5 cm) deep, same rate.','If you are alone and did not see the collapse, give about 2 minutes of CPR, then call.']},
        {h:'Infants (under 1 year)', i:['Use 2 fingers (or two thumbs with hands circling the chest) just below the nipple line, about 1.5 in (4 cm) deep, 100–120 per minute.','Give gentle puffs of breath covering mouth and nose, if trained.']}]
},
{ id:'choking', t:'Choking', c:'aid', e:'😮',
  k:'choke choking airway heimlich abdominal thrusts back blows cant breathe food stuck throat',
  s:'American Red Cross; American Heart Association',
  warn:'If they can cough forcefully, let them keep coughing and stay with them.',
  steps:[
    'Ask "Are you choking?" If they cannot speak, cough or breathe, act now and have someone call emergency services.',
    'Stand to the side and slightly behind them. Support their chest with one hand and lean them forward.',
    'Give 5 firm back blows between the shoulder blades with the heel of your hand.',
    'Then give 5 abdominal thrusts: stand behind, make a fist just above the belly button, grab it with your other hand, and pull sharply inward and upward.',
    'Keep alternating 5 back blows and 5 abdominal thrusts until the object comes out or they become unresponsive.',
    'If they become unresponsive: lower them to the ground, call emergency services if no one has, and start CPR. Before giving breaths, look in the mouth and remove an object only if you can see it.'
  ],
  dont:['Don\'t do blind finger sweeps in the mouth.','Don\'t give abdominal thrusts to infants.'],
  more:[{h:'Pregnant or very large person', i:['Use chest thrusts instead: hands in the center of the breastbone, pull straight back.']},
        {h:'If you are alone', i:['Call emergency services. Give yourself abdominal thrusts with your fist, or thrust your upper belly hard against the back of a chair or counter edge.']},
        {h:'Infant (under 1 year)', i:['Hold face-down along your forearm, head lower than chest, supporting the jaw. Give 5 back blows.','Turn face-up, give 5 chest thrusts with 2 fingers in the center of the chest just below the nipple line.','Repeat until the object comes out or the baby becomes unresponsive, then start infant CPR.']}]
},
{ id:'bleeding', t:'Severe bleeding', c:'aid', e:'🩸',
  k:'bleeding bleed blood hemorrhage haemorrhage wound cut laceration stab gash tourniquet pressure amputation',
  s:'American College of Surgeons "Stop the Bleed"; American Red Cross',
  warn:'Call emergency services for bleeding that is spurting, pooling, or won\'t stop.',
  steps:[
    'Protect yourself: gloves or a plastic bag over your hands if available.',
    'Find where the blood is coming from. Open or cut away clothing if needed.',
    'Press firmly and directly on the wound with a clean cloth, gauze or your hands. Push hard and don\'t let up.',
    'If blood soaks through, add more cloth on top and keep pressing. Don\'t lift to check.',
    'Arm or leg bleeding that won\'t stop with pressure: apply a tourniquet 2–3 in (5–8 cm) above the wound, not on a joint. Tighten until the bleeding stops. Note the time (use the Event log tool).',
    'Deep wound in the neck, shoulder or groin: pack it tightly with gauze or clean cloth, then press hard with both hands for at least 3 minutes.',
    'Keep them lying down and warm until help arrives. Watch for shock.'
  ],
  dont:['Don\'t remove a tourniquet once applied. Leave it for medical staff.','Don\'t remove an object stuck in a wound. Pad around it and press around it.'],
  more:[{h:'Improvised tourniquet', i:['A strip of cloth at least 1–2 in (3–5 cm) wide, tied around the limb, with a stick through the knot twisted until bleeding stops, then secured. Thin cords cut tissue and work poorly.']}]
},
{ id:'burns', t:'Burns', c:'aid', e:'🔥',
  k:'burn burns burned scald scalded blister fire hot water steam chemical burn electrical burn sunburn',
  s:'American Red Cross; Mayo Clinic first aid',
  steps:[
    'Stop the burning: move away from the heat source. If clothing is on fire: stop, drop and roll.',
    'Cool the burn under cool (not ice-cold) running water for at least 10 minutes; 20 minutes is better.',
    'Remove rings, watches, belts and tight clothing near the burn before it swells. Don\'t pull off anything stuck to the skin.',
    'Cover loosely with a sterile non-stick dressing or clean plastic wrap (lay it on, don\'t wrap tightly).',
    'Keep the person warm. Cool the burn, not the whole person.'
  ],
  dont:['Don\'t use ice, butter, oil, toothpaste or creams.','Don\'t break blisters.'],
  more:[{h:'Get medical help if', i:['The burn is larger than the person\'s palm, deep, white, leathery or charred.','It is on the face, hands, feet, genitals or a major joint, or goes all the way around a limb.','It is a chemical or electrical burn, or the person is a young child or elderly.','They breathed in smoke or have burns around the mouth or nose. Call emergency services.']},
        {h:'Chemical burn', i:['Brush off dry chemicals, then rinse with lots of running water for at least 20 minutes. Remove contaminated clothing.']},
        {h:'Electrical burn', i:['Don\'t touch the person until the power is off. Call emergency services. Electrical injuries can stop the heart even if the burn looks small.']}]
},
{ id:'heart', t:'Heart attack', c:'aid', e:'💔',
  k:'heart attack chest pain pressure tightness arm jaw pain cardiac angina',
  s:'American Heart Association',
  warn:'Call emergency services immediately. Don\'t drive yourself.',
  steps:[
    'Know the signs: chest pressure, squeezing or pain lasting more than a few minutes or coming and going; pain in one or both arms, back, neck, jaw or stomach; shortness of breath; cold sweat, nausea, lightheadedness.',
    'Women, older adults and people with diabetes more often have shortness of breath, nausea, or back or jaw pain without obvious chest pain.',
    'Call emergency services. Have the person stop and rest in a comfortable position, usually sitting up.',
    'Loosen tight clothing. If they take prescribed nitroglycerin, help them take it as prescribed.',
    'Ask the emergency dispatcher about aspirin. They may advise chewing aspirin if the person isn\'t allergic and has no reason to avoid it.',
    'Stay with them. If they become unresponsive and stop breathing normally, start CPR and use an AED.'
  ]
},
{ id:'stroke', t:'Stroke (BE FAST)', c:'aid', e:'🧠',
  k:'stroke face drooping slurred speech arm weakness numbness confusion be fast brain',
  s:'American Stroke Association; CDC',
  warn:'Every minute matters. Call emergency services and note the time symptoms started.',
  steps:[
    'B — Balance: sudden loss of balance or coordination?',
    'E — Eyes: sudden trouble seeing in one or both eyes?',
    'F — Face: ask them to smile. Does one side droop?',
    'A — Arms: ask them to raise both arms. Does one drift down?',
    'S — Speech: is speech slurred or strange? Can they repeat a simple sentence?',
    'T — Time: call emergency services right away. Note the time symptoms started (use the Event log). Doctors need it.',
    'Keep them still and comfortable. If drowsy or vomiting, place them on their side in the recovery position.'
  ],
  dont:['Don\'t give food, drink or medication, including aspirin.','Don\'t let them "sleep it off".']
},
{ id:'allergy', t:'Severe allergic reaction', c:'aid', e:'🐝',
  k:'allergy allergic anaphylaxis anaphylactic epipen epinephrine adrenaline bee sting peanut swelling hives throat closing',
  s:'American Red Cross; American Academy of Allergy, Asthma & Immunology',
  warn:'Trouble breathing, throat or tongue swelling, or faintness after a trigger: use epinephrine and call emergency services.',
  steps:[
    'Signs: trouble breathing or wheezing, swelling of lips, tongue or throat, hives over the body, vomiting, dizziness or fainting, a sense of doom.',
    'Call emergency services.',
    'If they have an epinephrine auto-injector, help them use it: outer middle thigh, through clothing is fine. Follow the instructions on the device for how long to hold it.',
    'Have them lie down with legs raised. If breathing is hard, let them sit up. If vomiting, put them on their side.',
    'If there is no improvement after 5–15 minutes and a second auto-injector is available, a second dose may be given.',
    'They need to go to hospital even if they feel better, because symptoms can return.',
    'If they stop breathing normally, start CPR.'
  ],
  dont:['Don\'t rely on antihistamine tablets for a severe reaction. They are too slow.']
},
{ id:'shock', t:'Shock', c:'aid', e:'🥶',
  k:'shock pale clammy cold sweaty weak pulse fainting faint blood loss',
  s:'American Red Cross',
  steps:[
    'Signs: pale, cool, clammy skin; fast, weak pulse; fast breathing; confusion, anxiety or drowsiness; thirst; nausea.',
    'Call emergency services.',
    'Treat the cause if you can, for example stop severe bleeding.',
    'Have the person lie on their back. Keep them warm with a blanket or coat underneath and on top.',
    'Stay with them, reassure them and watch their breathing. Be ready to give CPR.'
  ],
  dont:['Don\'t give food or drink.']
},
{ id:'recovery', t:'Unresponsive but breathing', c:'aid', e:'🛌',
  k:'unconscious unresponsive passed out fainted recovery position breathing drunk overdose',
  s:'American Red Cross',
  steps:[
    'Check: no response when you tap and shout, but breathing normally.',
    'Call emergency services.',
    'If you don\'t suspect a head, neck or back injury, roll them onto their side: bottom arm out at a right angle, top hand under their cheek, top knee bent to stop them rolling.',
    'Tilt the head back slightly so the airway stays open and fluids can drain from the mouth.',
    'Keep checking breathing. If it stops or becomes gasping, roll them onto their back and start CPR.'
  ]
},
{ id:'fracture', t:'Broken bones & sprains', c:'aid', e:'🦴',
  k:'broken bone fracture sprain strain twisted ankle splint dislocation neck injury back injury spine',
  s:'American Red Cross',
  steps:[
    'If you suspect a head, neck or back injury, don\'t move the person unless they are in danger. Hold their head still in the position you found it and call emergency services.',
    'Call emergency services if bone is sticking out, the limb is badly bent, the area below is cold, pale or numb, or there is heavy bleeding.',
    'Stop any bleeding with pressure around (not on) protruding bone.',
    'Support the injury in the position you found it. Splint with something rigid (board, rolled newspaper) padded and tied above and below the injured area. Don\'t try to straighten it.',
    'Check that fingers or toes stay warm and pink after splinting. Loosen ties if not.',
    'Apply a cold pack wrapped in cloth for up to 20 minutes at a time.'
  ]
},
{ id:'seizure', t:'Seizure', c:'aid', e:'⚡',
  k:'seizure fit convulsion epilepsy epileptic shaking jerking',
  s:'CDC; Epilepsy Foundation',
  steps:[
    'Stay calm and time the seizure (use the Event log).',
    'Move hard or sharp objects away. Cushion their head with something soft.',
    'Loosen anything tight around the neck. Remove glasses.',
    'When you can, gently turn them onto their side to keep the airway clear.',
    'Stay with them until they are fully awake and aware. Speak calmly.'
  ],
  dont:['Don\'t put anything in their mouth.','Don\'t hold them down or try to stop the movements.','Don\'t give food or drink until fully alert.'],
  more:[{h:'Call emergency services if', i:['The seizure lasts longer than 5 minutes, or another one follows.','It is their first seizure, or they don\'t wake up afterward.','They are injured, pregnant, diabetic, or it happened in water.','They have trouble breathing afterward.']}]
},
{ id:'hypothermia', t:'Hypothermia & frostbite', c:'aid', e:'❄️',
  k:'cold hypothermia frostbite freezing shivering numb winter exposure wet cold',
  s:'CDC; American Red Cross',
  steps:[
    'Signs of hypothermia: shivering, clumsiness, slurred speech, confusion, drowsiness. In severe cases shivering STOPS, which is a danger sign.',
    'Call emergency services for anything beyond mild shivering.',
    'Get them out of the cold and wind. Handle gently.',
    'Remove wet clothing and replace with dry layers. Insulate from the ground.',
    'Warm the core first (chest, neck, head, groin) with blankets, warm (not hot) packs wrapped in cloth, or skin-to-skin contact.',
    'Give warm, sweet drinks only if they are fully alert and can swallow. No alcohol.',
    'If they stop breathing normally, start CPR.'
  ],
  dont:['Don\'t rub or massage limbs.','Don\'t use hot water, heating pads or direct heat on the skin.'],
  more:[{h:'Frostbite', i:['Skin is white, grayish or waxy, firm, and numb.','Don\'t rub it. Don\'t walk on frostbitten feet if avoidable.','Rewarm in warm (not hot, about body temperature) water only if there is no chance it will refreeze. Then get medical care.']}]
},
{ id:'heat', t:'Heat exhaustion & heat stroke', c:'aid', e:'🌡️',
  k:'heat hot heatstroke heat stroke sunstroke heat exhaustion dehydration overheating',
  s:'CDC; National Weather Service',
  warn:'Heat stroke (hot skin, confusion, collapse) is life-threatening. Call emergency services and cool them immediately.',
  steps:[
    'Heat exhaustion: heavy sweating, cool clammy skin, weakness, dizziness, nausea, headache, cramps.',
    '→ Move to a cool place, loosen clothing, apply cool wet cloths, and have them sip water. Get help if they vomit or get worse, or it lasts more than 1 hour.',
    'Heat stroke: body very hot, hot red skin (dry or damp), confusion, slurred speech, seizures, passing out.',
    '→ Call emergency services. Cool them as fast as possible: cold-water immersion up to the neck is best; otherwise soak with cold water and fan, and put ice packs on the neck, armpits and groin.',
    'Keep cooling until help arrives or they become alert.'
  ],
  dont:['Don\'t give fluids to someone who is confused or not fully alert.']
},
{ id:'poison', t:'Poisoning & overdose', c:'aid', e:'☠️',
  k:'poison poisoning overdose swallowed ingested chemical medicine pills cleaning product eye splash',
  s:'America\'s Poison Centers; American Red Cross',
  warn:'Unresponsive, seizing or trouble breathing: call emergency services. Otherwise call Poison Control (US 1-800-222-1222).',
  steps:[
    'Get the person away from the source. For fumes, get to fresh air.',
    'Find the container or substance and have it with you when you call.',
    'Follow the instructions of Poison Control or the dispatcher.',
    'Skin: remove contaminated clothing, rinse skin with running water for 15–20 minutes.',
    'Eyes: flush with lukewarm running water for 15–20 minutes, holding the eyelids open.',
    'If they become unresponsive and not breathing normally, start CPR.'
  ],
  dont:['Don\'t make them vomit unless told to by Poison Control.'],
  tool:'call'
},
// ---------- DISASTERS ----------
{ id:'earthquake', t:'Earthquake', c:'dis', e:'🌍',
  k:'earthquake quake tremor shaking aftershock tsunami drop cover hold',
  s:'Ready.gov; USGS',
  warn:'DROP, COVER, and HOLD ON.',
  steps:[
    'DROP to your hands and knees wherever you are.',
    'COVER your head and neck with your arms. Crawl under a sturdy table if one is close; otherwise get next to an interior wall away from windows.',
    'HOLD ON until the shaking stops.',
    'In bed: stay there and cover your head with a pillow.',
    'Outdoors: move away from buildings, trees, streetlights and power lines, then drop.',
    'Driving: pull over away from bridges and overpasses, set the parking brake, and stay inside.',
    'Don\'t run outside during shaking. Most injuries come from falling objects and debris.'
  ],
  more:[{h:'After the shaking', i:['Expect aftershocks. Drop, cover and hold on again each time.','Check yourself and others for injuries.','If you smell gas, leave immediately. Don\'t use flames, light switches or phones near it.','Wear sturdy shoes; watch for broken glass and damaged structures.','Near the coast: if shaking was strong or lasted long, go to high ground or inland right away. A tsunami can arrive within minutes. Don\'t wait for an official warning.']}]
},
{ id:'tornado', t:'Tornado', c:'dis', e:'🌪️',
  k:'tornado twister funnel cloud storm warning siren wind',
  s:'National Weather Service; Ready.gov',
  warn:'Tornado WARNING means take shelter now.',
  steps:[
    'Go to a basement or storm shelter. If you have none, go to a small interior room on the lowest floor with no windows (bathroom, closet, hallway).',
    'Get down low and cover your head and neck with your arms, a mattress, blankets or a helmet.',
    'Stay away from windows, doors and outside walls.',
    'Mobile homes and vehicles are NOT safe. Go to a sturdy building or storm shelter if you can get there in time.',
    'Caught in a car with no shelter: stay buckled, get your head below the windows and cover it, OR if you can get noticeably lower than the road, leave the car and lie in that area covering your head.',
    'Don\'t shelter under highway overpasses.'
  ]
},
{ id:'flood', t:'Flood', c:'dis', e:'🌊',
  k:'flood flooding flash flood water rising river storm surge',
  s:'National Weather Service; Ready.gov',
  warn:'Turn Around, Don\'t Drown. Never walk, swim or drive through floodwater.',
  steps:[
    'Move to higher ground immediately if a flash flood warning is issued. Don\'t wait to be told.',
    'Evacuate if told to by authorities.',
    '6 in (15 cm) of moving water can knock you down. 1 ft (30 cm) can float a car. 2 ft (60 cm) can sweep away most vehicles, including SUVs.',
    'If your car stalls in rising water, get out and go to higher ground if you can do so safely. If water is rushing around the car, stay inside; if water fills the car, get onto the roof.',
    'Trapped in a building: go to the highest level. Avoid a closed attic, where you could be trapped. Go onto the roof only if needed, and signal for help.',
    'Stay away from downed power lines.'
  ],
  more:[{h:'After a flood', i:['Floodwater can be contaminated with sewage and chemicals, and hide sharp debris and live wires.','Follow boil-water notices. Throw away food that touched floodwater.','Don\'t enter a building if there is structural damage or the smell of gas.']}]
},
{ id:'hurricane', t:'Hurricane', c:'dis', e:'🌀',
  k:'hurricane cyclone typhoon tropical storm storm surge wind evacuation',
  s:'National Hurricane Center; Ready.gov',
  steps:[
    'Know your evacuation zone and route. If authorities say evacuate, go.',
    'Before it hits: charge phones and power banks, fill the car\'s tank, get cash, fill containers and the bathtub with water, bring in or tie down outdoor objects.',
    'During the storm: stay indoors, away from windows. Go to an interior room on the lowest floor that is not likely to flood.',
    'If the wind suddenly calms, you may be in the eye. Stay inside, because the other side of the storm is coming.',
    'Storm surge and flooding cause most deaths. Leave areas at risk of surge before the storm arrives.'
  ],
  more:[{h:'After', i:['Watch for downed power lines and flooded roads.','Run generators outdoors only, at least 20 ft (6 m) from doors and windows.','Check on neighbors.']}]
},
{ id:'wildfire', t:'Wildfire', c:'dis', e:'🔥',
  k:'wildfire bushfire forest fire brush fire smoke evacuation ash',
  s:'Ready.gov; CAL FIRE',
  warn:'If told to evacuate, leave immediately. Leaving early saves lives.',
  steps:[
    'Keep a go-bag ready and the car fueled during fire season. Park facing out.',
    'Close all windows and doors when you leave (not locked, so firefighters can get in). Turn off gas if instructed.',
    'Smoke: stay indoors with windows closed and use an N95 mask outside. Cloth masks don\'t filter smoke.',
    'Trapped in a car: park away from vegetation, keep the engine running, close windows and vents, turn on headlights, get on the floor and cover yourself with a wool or cotton blanket. Call emergency services.',
    'Trapped at home: stay inside away from outside walls, keep doors and windows closed, fill sinks and tubs with water.',
    'Trapped on foot: go to an area with little fuel (bare ground, a road, a body of water). Lie face-down and cover your body. Call emergency services.'
  ]
},
{ id:'winter', t:'Winter storm', c:'dis', e:'🌨️',
  k:'winter storm blizzard snow ice cold stranded car snowed in',
  s:'National Weather Service; Ready.gov',
  steps:[
    'Stay indoors. Wear layers; keep a hat on.',
    'Never use a generator, grill, camp stove or charcoal indoors or in a garage. Carbon monoxide kills.',
    'If the heat goes out, close off unused rooms, stuff towels under doors and gather in one room.',
    'Stranded in a car: stay with the car. Tie a bright cloth to the antenna.',
    'Run the engine about 10 minutes every hour for heat, with a window slightly open. Keep the exhaust pipe clear of snow.',
    'Move your arms and legs to stay warm. Huddle with others. Drink fluids.'
  ]
},
{ id:'outage', t:'Power outage', c:'dis', e:'🔌',
  k:'power outage blackout electricity out no power generator fridge freezer food',
  s:'Ready.gov; USDA Food Safety',
  steps:[
    'Use flashlights, not candles.',
    'Keep the fridge and freezer closed. A closed fridge keeps food cold about 4 hours; a full freezer about 48 hours (half-full about 24).',
    'Throw out perishable food (meat, dairy, eggs, leftovers) that has been above 40°F (4°C) for more than 2 hours. When in doubt, throw it out.',
    'Generators go outdoors only, at least 20 ft (6 m) from windows and doors. Never in a garage.',
    'Unplug appliances and electronics to protect them from surges when power returns.',
    'If you depend on a powered medical device, have a backup power plan and contact your provider.',
    'Make sure you have a working battery-powered carbon monoxide alarm.'
  ]
},
{ id:'evacuate', t:'Evacuate or shelter in place?', c:'dis', e:'🧭',
  k:'evacuate evacuation shelter in place leave stay decision chemical spill',
  s:'Ready.gov',
  steps:[
    'Always follow official instructions from local authorities.',
    'EVACUATE for: evacuation orders, approaching wildfire, rising floodwater, storm surge zones, gas leaks, structural damage.',
    'SHELTER IN PLACE for: tornado warnings, chemical or radiation release (when told), active danger outside.',
    'Chemical shelter-in-place: go inside, close windows, doors and vents, turn off fans and HVAC, go to an interior room above ground level, and seal gaps with plastic and tape if instructed.',
    'Radiation: get inside, stay inside, stay tuned. Go to the center of the building or the basement.',
    'Before leaving: take your go-bag, medications, phone and charger, and documents. Tell your out-of-area contact where you are going.'
  ]
},
// ---------- HOME ----------
{ id:'housefire', t:'House fire', c:'home', e:'🏠',
  k:'house fire fire smoke alarm escape burning building',
  s:'U.S. Fire Administration; NFPA',
  warn:'Get out, stay out, and call from outside.',
  steps:[
    'When the alarm sounds, get out immediately. Don\'t stop for belongings.',
    'Crawl low under smoke, where the air is cleaner.',
    'Before opening a door, feel it and the handle with the back of your hand. If hot, use another way out.',
    'Close doors behind you to slow the fire.',
    'Go to your outside meeting place, then call emergency services.',
    'Never go back inside.',
    'If trapped: close doors between you and the fire, seal gaps with towels, call emergency services, and signal from a window.'
  ],
  more:[{h:'Clothes on fire', i:['STOP, DROP and ROLL, covering your face with your hands. Then cool burns with water.']},{h:'Grease fire', i:['Turn off the heat and cover the pan with a lid. Never use water.']}]
},
{ id:'co', t:'Carbon monoxide', c:'home', e:'💨',
  k:'carbon monoxide co gas poisoning generator headache dizzy alarm fumes',
  s:'CDC',
  warn:'CO has no color or smell. If the alarm sounds or people feel sick, get everyone outside now.',
  steps:[
    'Symptoms: headache, dizziness, weakness, nausea, vomiting, chest pain, confusion. Sleeping or drunk people can die before noticing.',
    'If several people or pets feel sick at the same time indoors, suspect CO.',
    'Get everyone into fresh air immediately.',
    'Call emergency services from outside.',
    'Don\'t go back in until responders say it\'s safe.'
  ]
},
{ id:'gas', t:'Gas leak', c:'home', e:'⚠️',
  k:'gas leak smell gas rotten eggs natural gas propane',
  s:'Ready.gov',
  steps:[
    'If you smell gas (rotten eggs) or hear hissing, leave right away and leave the door open.',
    'Don\'t switch lights on or off, use phones, light matches or start cars nearby. Sparks can ignite gas.',
    'Once well away, call emergency services or the gas company.',
    'Only turn off gas at the meter if you know how and it\'s safe. Only a professional should turn it back on.'
  ]
},
// ---------- SURVIVAL ----------
{ id:'water', t:'Making water safe', c:'surv', e:'💧',
  k:'water purify purification boil bleach drinking safe clean filter disinfect thirst dehydration',
  s:'CDC; U.S. EPA',
  steps:[
    'If water is cloudy, let it settle, then filter it through a clean cloth, paper towel or coffee filter first.',
    'BEST — Boil: bring to a rolling boil for 1 minute (3 minutes above 6,500 ft / 2,000 m). Let cool.',
    'Bleach: use only plain unscented household bleach (6% or 8.25% sodium hypochlorite). Check the label.',
    '6% bleach: 2 drops per liter, 8 drops per gallon. 8.25% bleach: 2 drops per liter, 6 drops per gallon.',
    'Double the bleach if the water is cloudy, colored or very cold.',
    'Stir and wait 30 minutes. It should smell slightly of chlorine. If not, repeat the dose and wait another 15 minutes.',
    'Purification tablets: follow the package directions exactly.'
  ],
  dont:['Bleach and boiling don\'t remove chemicals, fuel or toxins. Don\'t drink water with a chemical smell or oily sheen.','Most portable filters don\'t remove viruses unless rated to.'],
  more:[{h:'Hidden water at home', i:['Water heater tank (turn off power or gas first; drain from the bottom valve).','Ice cubes, and water in house pipes (open the highest tap, drain from the lowest).','Never drink water from radiators, toilet bowls, waterbeds or pools.']},
        {h:'How much', i:['Store at least 1 gallon (about 4 liters) per person per day, for at least 3 days; 2 weeks if you can.']}]
},
{ id:'priorities', t:'Survival priorities (rule of 3s)', c:'surv', e:'🎯',
  k:'survival priorities rule of threes what first stranded wilderness',
  s:'General wilderness survival guidance',
  steps:[
    'You can survive roughly 3 minutes without air, 3 hours without shelter in harsh weather, 3 days without water, 3 weeks without food.',
    'So in order: 1) immediate dangers and first aid, 2) shelter from cold, heat and wet, 3) signal for rescue, 4) water, 5) food.',
    'Staying calm is a survival skill. Use STOP: Stop, Think, Observe, Plan.'
  ]
},
{ id:'lost', t:'Lost outdoors', c:'surv', e:'🥾',
  k:'lost outdoors hiking wilderness woods stranded missing stay put',
  s:'U.S. National Park Service; Search and rescue guidance',
  steps:[
    'STOP: Stop moving, Think, Observe, Plan. Panic leads to bad decisions.',
    'Stay where you are, especially if someone knows your route. Searchers look along your planned route first.',
    'Try your phone: call or text emergency services. A text may get through when a call can\'t. Then save battery (airplane mode between tries, low brightness).',
    'Make yourself visible: bright clothing in the open, signals in groups of 3.',
    'Shelter before dark. Stay dry and out of the wind.',
    'Children: teach them to "hug a tree", staying in one place and answering when called.'
  ]
},
{ id:'signal', t:'Signaling for rescue', c:'surv', e:'🆘',
  k:'signal rescue sos help whistle mirror morse distress three fires ground signal',
  s:'Search and rescue guidance; U.S. Coast Guard',
  tool:'sos',
  steps:[
    'Three of anything is a distress signal: 3 whistle blasts, 3 flashes, 3 fires in a triangle.',
    'SOS in Morse: ··· — — — ··· (3 short, 3 long, 3 short). Use the SOS strobe tool.',
    'A whistle carries much farther than your voice and uses less energy.',
    'Signal mirror (or phone screen, CD, foil): aim the reflected sunlight at planes or distant searchers. Use your fingers in a V to guide the flash.',
    'Ground signals: make large shapes (at least 10 ft / 3 m) in contrasting material. "SOS", or a large X meaning "unable to proceed / need help".',
    'Fire: green leaves on a fire make white smoke for daytime; bright flames at night.'
  ]
},
{ id:'shelter', t:'Emergency shelter', c:'surv', e:'⛺',
  k:'shelter cold night outdoors stranded insulation tarp debris hut warm',
  s:'General wilderness survival guidance',
  steps:[
    'Pick a spot out of the wind, on high ground (not a dry creek bed), away from dead trees and branches overhead.',
    'Insulate from the ground first. You lose more heat to cold ground than to air. Use a thick layer of leaves, pine needles, branches or a pack.',
    'Keep it small. A small space holds body heat better.',
    'Use what you have: a tarp, emergency blanket or garbage bag as a roof or windbreak; a debris pile of branches with thick leaves on top.',
    'Stay dry. Wet clothing loses most of its insulation. Change out of sweaty layers if possible.',
    'In a car or building, it is usually your best shelter. Stay with it.'
  ]
},
{ id:'fire', t:'Making a fire', c:'surv', e:'🪵',
  k:'fire start fire campfire tinder kindling warmth matches lighter',
  s:'General wilderness survival guidance; U.S. Forest Service',
  steps:[
    'Clear a spot down to bare soil, away from overhanging branches. Ring it with rocks if available.',
    'Gather three sizes before lighting: tinder (dry grass, bark shavings, cotton balls, paper), kindling (pencil-thick sticks), and fuel (wrist-thick wood).',
    'Use dead, dry wood that snaps cleanly. Standing dead branches are drier than wood on the ground.',
    'Make a loose pile of tinder, lean kindling over it in a teepee, leaving gaps for air, and light the tinder from the upwind side.',
    'Add bigger pieces gradually as it catches. Fires need air. Don\'t smother them.',
    'Never leave a fire unattended. Put it out completely: drown with water, stir, drown again, and check it is cold to the touch.'
  ]
},
{ id:'navigate', t:'Finding direction', c:'surv', e:'🧭',
  k:'navigation direction north south east west compass sun stars shadow stick lost',
  s:'General navigation guidance',
  tool:'compass',
  steps:[
    'The sun rises roughly in the east and sets roughly in the west.',
    'Shadow stick: push a stick upright into the ground, mark the tip of its shadow. Wait 15 minutes and mark it again. A line from the first mark to the second points roughly east.',
    'At night (Northern Hemisphere): find the Big Dipper. The two stars at the end of its cup point to the North Star (Polaris), which is due north.',
    'Phone compass: use the Compass tool. Hold the phone flat and away from metal.',
    'Following water downstream often leads to people, but only when it\'s safe to travel. Usually staying put is better.'
  ]
},
{ id:'food', t:'Food in an emergency', c:'surv', e:'🥫',
  k:'food eat hunger emergency food wild plants rations canned',
  s:'Ready.gov; USDA',
  steps:[
    'Water matters far more than food in the short term. Healthy adults can go weeks without food.',
    'If water is limited, eat less, and especially avoid salty and high-protein foods, which increase thirst.',
    'Eat perishable food first, then freezer food, then non-perishables.',
    'Keep at least 3 days of non-perishable food that needs no cooking or water, plus a manual can opener.',
    'Throw out cans that are bulging, leaking, rusted or dented badly at the seams.'
  ],
  dont:['Don\'t eat wild plants or mushrooms unless you are completely certain what they are. Many are deadly and look like edible ones.']
}
];

window.SYN = [
 ['bleeding','bleed','blood','hemorrhage','haemorrhage','wound','cut','gash','stab','tourniquet'],
 ['cpr','resuscitation','cardiac','arrest','compressions','aed','defibrillator','not breathing','heart stopped'],
 ['choking','choke','heimlich','airway','stuck'],
 ['burn','burns','burned','scald','scalded','blister'],
 ['cold','hypothermia','freezing','frostbite','shivering'],
 ['heat','hot','heatstroke','sunstroke','overheating','dehydration'],
 ['water','drink','drinking','purify','purification','boil','bleach','filter','thirst'],
 ['earthquake','quake','tremor','shaking','aftershock'],
 ['hurricane','cyclone','typhoon'],
 ['tornado','twister','funnel'],
 ['flood','flooding','floodwater'],
 ['allergy','allergic','anaphylaxis','epipen','epinephrine','sting','bee'],
 ['fracture','broken','bone','sprain','splint','dislocation'],
 ['seizure','fit','convulsion','epilepsy','epileptic'],
 ['poison','poisoning','overdose','swallowed','toxic'],
 ['lost','navigation','direction','compass','north'],
 ['rescue','signal','sos','help','whistle','distress'],
 ['outage','blackout','power','electricity'],
 ['wildfire','bushfire','forest'],
 ['unconscious','unresponsive','fainted','passed'],
 ['stroke','face','slurred','droop'],
 ['heart','chest','attack','angina'],
 ['gas','smell','propane','leak'],
 ['co','monoxide','fumes','generator'],
 ['flashlight','torch','light'],
 ['siren','alarm','loud','noise']
];
