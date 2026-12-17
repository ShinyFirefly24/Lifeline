
// ===================== EXTRA GUIDES =====================
window.CATS = { aid:'First aid', dis:'Disasters', home:'Home & vehicle', surv:'Survival skills', danger:'Outdoor dangers', prep:'Mindset & prep' };

ART.push(
// ---------- WATER ----------
{ id:'findwater', t:'Finding water', c:'surv', e:'🫗',
  k:'find water source stream spring rain dew snow melt ice dig seep transpiration still thirst',
  s:'U.S. Army survival field guidance; CDC',
  warn:'Purify all water you find before drinking it (see Making water safe).',
  steps:[
    'Head downhill. Water collects in valleys, gullies and low ground.',
    'Look for signs: bright green plants, cottonwoods or willows, animal trails that join and run downhill, birds flying low at dawn and dusk, swarms of insects.',
    'Rain: spread a tarp, poncho, plastic sheet or even a jacket to funnel rain into any container.',
    'Dew: at dawn, tie an absorbent cloth or T-shirt around your ankles and walk through wet grass, then wring it out.',
    'Snow and ice: melt them before drinking. Eating snow chills you and burns energy. Ice gives more water than snow. Put a little water in the pot first so the snow doesn\'t scorch.',
    'Dry streambed: dig at the lowest point on the outside of a bend, where water last flowed. Wait for water to seep into the hole.',
    'Transpiration bag: tie a clear plastic bag around a leafy branch in the sun (not a poisonous plant). Water collects in the low corner over a few hours. Small but steady.'
  ],
  dont:['Don\'t drink seawater or urine. Both make dehydration worse.','Don\'t count on a dug "solar still". They make very little water for the sweat they cost.'],
  rel:['water','dehydration','desert']
},
{ id:'dehydration', t:'Dehydration & how much to drink', c:'surv', e:'🥤',
  k:'dehydration dehydrated thirst how much water ration electrolytes oral rehydration salt sugar urine',
  s:'CDC; World Health Organization',
  steps:[
    'Early signs: thirst, dark yellow urine or peeing less, dry mouth, headache, tiredness, dizziness when standing.',
    'Severe signs: confusion, very little or no urine, fast heartbeat, fainting, no sweat in the heat. This is an emergency. Call for help.',
    'At rest in mild weather, adults need roughly 2–3 liters a day. In heat or with hard work, you can lose around 1 liter an hour. Cold, dry air and high altitude also dry you out.',
    'Don\'t save your water while you dehydrate. Drink when you\'re thirsty, and save water by sweating less: rest in shade, work in the cool hours, keep covered.',
    'Sip regularly rather than gulping a lot at once.',
    'Homemade oral rehydration solution (WHO recipe): 1 liter of clean water + 6 level teaspoons of sugar + ½ level teaspoon of salt. Stir until dissolved.'
  ],
  dont:['During long, sweaty effort, don\'t drink huge amounts of plain water with no salt or food. It can dangerously lower blood salt. Eat salty snacks too.','Don\'t drink alcohol. It dehydrates you.'],
  rel:['heat','findwater','desert']
},
// ---------- FIRE ----------
{ id:'firenomatch', t:'Fire without matches & in wet weather', c:'surv', e:'✨',
  k:'fire without matches ferro rod ferrocerium flint steel wool battery magnifying glass lens wet weather damp fire feather stick birch bark fatwood',
  s:'U.S. Forest Service; general wilderness skills',
  warn:'Gather a large pile of very fine, dry tinder plus kindling and fuel BEFORE you try to light anything.',
  steps:[
    'Best tinder: cotton balls with petroleum jelly, dryer lint, birch bark, dry grass rubbed between your hands, fine wood shavings.',
    'Ferro rod: hold the striker still against the rod just above the tinder, then pull the rod back sharply so sparks shower into the tinder.',
    'Empty lighter: the flint wheel still makes sparks. Aim them into very fine tinder.',
    'Battery + steel wool: touch both terminals of a 9-volt battery to fine steel wool (grade #0000). It glows. Tuck it into a tinder nest and blow gently.',
    'Magnifying lens, reading glasses or a clear water-filled bottle: focus sunlight to the smallest, brightest dot on dark tinder and hold it very still.',
    'Once the tinder flames, add pencil-thin kindling, then thicker sticks gradually.',
    'Friction fire (bow drill) is very hard without lots of practice. Learn it before you need it.'
  ],
  more:[{h:'Wet weather', i:['Look for dead branches still attached to trees, wood under logs and overhangs, and the inner bark.','Split wet sticks. The center is often dry. Shave thin curls (feather sticks) with a knife.','Birch bark and resin-soaked pine wood (fatwood) burn even when damp.','Build on a platform of sticks or bark to keep the fire off wet ground, and shelter it from wind and rain.']}],
  dont:['Never use fire or stoves inside a tent, car or closed shelter. Carbon monoxide can kill.'],
  rel:['fire','warmnight']
},
// ---------- SHELTER ----------
{ id:'shelterbuild', t:'Building a shelter', c:'surv', e:'🛖',
  k:'build shelter lean-to lean to debris hut tarp a-frame snow cave quinzhee snow trench bushcraft',
  s:'General wilderness survival guidance',
  steps:[
    'Choose the type by what you have: a tarp is fastest; a debris hut is warmest without gear; a lean-to works with a fire in front.',
    'Insulate the floor in every case: at least 4 in (10 cm) of compressed leaves, pine boughs or a pack.'
  ],
  more:[
    {h:'Debris hut (warmest, no gear)', fig:'debrishut', i:['Find a ridgepole about 1½ times your height. Rest one end on a stump, rock or fork at about hip height; the other end on the ground.','Lean sticks along both sides close together, like ribs, leaving an entrance at the high end.','Pile leaves, needles and debris over it, at least 2–3 ft (60–90 cm) thick. Thicker is warmer.','Fill the inside with dry leaves, crawl in feet first, and plug the entrance with a pile of leaves or your pack.']},
    {h:'Lean-to (with a fire)', fig:'leanto', i:['Tie or wedge a pole horizontally between two trees at about chest height.','Lean branches against it at a steep angle on the side the wind comes from.','Cover with leaves, bark or a tarp, starting at the bottom so layers shed rain.','Build a fire in front, with a wall of logs or rocks behind it to reflect heat into the shelter.']},
    {h:'Tarp A-frame', fig:'aframe', i:['Tie a line tight between two trees at about waist height.','Drape the tarp over it and stake or weigh down the edges.','Set it lower and steeper in wind and rain; turn the closed end toward the wind.']},
    {h:'Snow shelters', i:['Snow trench (fastest): dig a trench as long as you are, roof it with branches or a tarp, then pile snow on top.','Quinzhee: pile snow about 6–7 ft (2 m) high, let it settle 1–2 hours. Push 1 ft (30 cm) sticks into it all over. Dig in from a low entrance and hollow it out until you reach the stick ends.','Always poke a ventilation hole. Make the sleeping platform higher than the entrance so cold air drains out.','Never use a stove or candle in a snow shelter without good ventilation.']}
  ],
  rel:['shelter','warmnight','priorities']
},
{ id:'warmnight', t:'Staying warm overnight', c:'surv', e:'🌙',
  k:'stay warm night cold sleeping bag layers insulation hot water bottle camping freezing',
  s:'General cold-weather guidance',
  steps:[
    'Insulate from the ground first: you lose more heat into cold ground than into air.',
    'Change into dry clothes for sleeping. Damp clothes from the day steal heat all night.',
    'Wear a hat and dry socks. Loosen tight boots and clothing so blood flows.',
    'Eat something with fat or sugar before bed, and drink water. Your body needs fuel to make heat.',
    'Pee before sleeping. Your body wastes heat keeping a full bladder warm.',
    'Hot water bottle: fill a sealed, heat-safe bottle with hot water, wrap it in a sock and put it between your thighs or on your chest.',
    'Breathe outside the sleeping bag. Breath moisture makes insulation damp.',
    'If cold in the night, do some sit-ups or clench muscles for a minute to make heat, then cuddle up with others.'
  ],
  rel:['hypothermia','shelterbuild','griddown']
},
{ id:'desert', t:'Desert & heat stranding', c:'surv', e:'🏜️',
  k:'desert heat stranded car breakdown hot sun shade dehydration sweat ration',
  s:'U.S. National Park Service; general desert survival guidance',
  warn:'Stay with your vehicle. It gives shade and is much easier for searchers to spot than a person.',
  steps:[
    'Tell someone your route before driving through remote desert. Carry far more water than you think you need.',
    'Get out of the sun: shade beside the car, under a tarp, or with the hood up and doors open. Sit off the hot ground.',
    'Save your sweat, not your water: rest during the day; move or work only in early morning, evening or night.',
    'Drink the water you have when you are thirsty. People have died with water still in their bottles.',
    'Keep covered: hat, long loose light-colored clothes, and cloth over the neck. Bare skin loses more water.',
    'Signal: hood up, bright cloth on the antenna, a mirror or shiny surface to flash at aircraft, headlights or hazard lights at night.',
    'Don\'t run the AC for long: save fuel for when you can drive or need heat at night. Deserts get cold after dark.'
  ],
  dont:['Don\'t drink radiator coolant, urine or alcohol.','Don\'t walk out in the heat of the day.'],
  rel:['dehydration','heat','signal','findwater']
},
// ---------- SKILLS ----------
{ id:'knots', t:'Essential knots', c:'surv', e:'🪢',
  k:'knots knot rope tie bowline clove hitch taut-line hitch tautline square knot reef knot trucker\'s hitch sheet bend guyline',
  s:'Animated Knots / Scouting handbooks (common practice)',
  steps:[
    'Practice each knot at home until you can tie it with cold hands and in the dark.',
    'The "working end" is the end you move; the "standing part" is the rest of the rope.'
  ],
  more:[
    {h:'Bowline — a loop that won\'t slip (rescue, tying to things)', i:['Make a small overhand loop in the standing part, with the working end on top. This is the "rabbit hole".','"The rabbit comes up through the hole" — pass the working end up through the small loop from underneath.','"Around the tree" — take it around behind the standing part.','"And back down the hole" — pass it back down through the small loop.','Hold the working end and the side of the big loop together and pull the standing part to tighten. Leave a tail at least a few inches long.']},
    {h:'Clove hitch — quick tie to a post or tree', i:['Wrap the rope around the post.','Cross over the standing part and wrap around the post a second time.','Tuck the working end under that second wrap, so both ends come out in opposite directions between the wraps.','Pull tight. It can slip on its own, so add two half hitches around the standing part when it matters.']},
    {h:'Taut-line hitch — adjustable guyline (tents, tarps)', i:['Pass the rope around a stake or tree.','Wrap the working end twice around the standing part, working back toward the stake, inside the loop.','Make one more wrap around the standing part outside (beyond) the first two wraps, and tuck it under itself.','Slide the knot along the line to tighten or loosen. It holds under load.']},
    {h:'Square (reef) knot — join two ends of the same rope', i:['"Right over left and under": cross the right end over the left and tuck it under.','"Left over right and under": cross the (new) left end over the right and tuck it under.','Both ends of each rope should come out on the same side, side by side. If they don\'t, it\'s a weaker "granny knot". Retie it.','Good for bandages and bundles. Don\'t use it for climbing, rescue or loads. It can spill.']},
    {h:'Sheet bend — join two different ropes', i:['Make a U (bight) in the thicker rope.','Pass the thinner rope up through the U, around behind both legs of the U, then tuck it under itself (not through the U).','Pull tight. Double it (wrap around twice) for slippery or very different ropes.']},
    {h:'Trucker\'s hitch — pull a line really tight', i:['Tie a fixed loop in the middle of the standing part (a slipped overhand loop is fine).','Pass the working end around the anchor (tree, tie-down point) and back up through that loop.','Pull down on the working end. The loop acts like a pulley and roughly doubles your pull.','Lock it off with two half hitches below the loop.']}
  ],
  rel:['shelterbuild']
},
{ id:'mapcompass', t:'Map & compass', c:'surv', e:'🗺️',
  k:'map compass bearing declination orient map pace count contour lines topo topographic navigation handrail',
  s:'U.S. Forest Service; orienteering basics',
  fig:'compassparts',
  steps:[
    'Hold a baseplate compass flat at your waist, with the direction-of-travel arrow pointing at your target.',
    'Turn the dial until the orienting arrow (outline in the housing) lines up under the red magnetic needle: "red in the shed".',
    'Read your bearing (in degrees) at the index line. Remember it.',
    'To follow it: keep "red in the shed", pick a landmark straight along the travel arrow, walk to it, and repeat.',
    'Declination: magnetic north isn\'t true (map) north. The difference is printed on topo maps and varies by place. Add or subtract it when moving bearings between map and compass.',
    'Orient the map: set the compass to 0° (plus declination), lay it on the map with the edge along a north line, and turn the map and compass together until "red is in the shed". Now the map matches the land.'
  ],
  more:[{h:'Reading the land', i:['Contour lines: close together means steep; far apart means gentle.','Contour Vs point uphill in valleys and streams, and downhill on ridges.','Pace count: count every time your right foot lands. Most adults take 60–70 such paces per 100 m on flat ground. Measure yours.','Handrails: follow a stream, ridge, road or power line that leads toward your goal.','Aiming off: when heading for a point on a road or stream, aim deliberately to one side so you know which way to turn when you hit it.']}],
  rel:['navigate','lost']
},
{ id:'lightning', t:'Lightning & thunderstorms', c:'danger', e:'🌩️',
  k:'lightning thunder thunderstorm storm struck strike 30 minute rule outdoors hiking',
  s:'National Weather Service',
  warn:'When thunder roars, go indoors. If you can hear thunder, you are close enough to be struck.',
  steps:[
    'Safe places: an enclosed building with wiring and plumbing, or a hard-topped metal car or truck with the windows closed.',
    'NOT safe: tents, picnic shelters, open-sided structures, sheds, under trees.',
    'Wait 30 minutes after the last thunder before going back outside.',
    'Caught outside: there is no safe place, but lower the risk. Get off peaks and ridges. Leave open fields, water, isolated tall trees and metal fences. Keep moving toward safer shelter.',
    'In a group, spread out at least 50 ft (15 m) apart, so one strike can\'t hit everyone.',
    'Indoors: stay off corded phones, away from plumbing (no showers or dishes), windows and doors.',
    'Someone struck by lightning carries no charge. It is safe to touch them. Call emergency services and start CPR right away if they are not breathing.'
  ],
  more:[{h:'Weather warning signs outdoors', i:['Towering clouds building quickly, especially by early afternoon in the mountains. Plan to be off summits by noon.','Sudden wind shift, temperature drop, or darkening sky.','In canyons: rain anywhere upstream, a rumble, rising or muddy water, or floating debris means a flash flood may be coming. Climb to high ground immediately.','A halo around the sun or moon often means moisture moving in and rain within a day or so.','Carry a weather radio or check forecasts when you have signal.']}],
  rel:['cpr','flood']
},
{ id:'wildfood', t:'Fishing & wild food', c:'surv', e:'🎣',
  k:'fishing fish hook trap snare insects bugs wild food forage edible plants universal edibility test',
  s:'General wilderness survival guidance',
  warn:'Food is the lowest survival priority. Don\'t spend energy or take risks for it in a short emergency.',
  steps:[
    'Improvised fishing: make a hook from a safety pin, wire, a thorn or a carved bone; use fishing line, thread or inner strands of paracord.',
    'Bait with worms, insects or bits of other fish. Fish in shade, near cover, at dawn and dusk.',
    'Insects are high in protein. Cook them. Avoid ones that are brightly colored, hairy, smell bad or sting.',
    'Cook all fish and animals thoroughly to kill parasites.',
    'Snares and traps are illegal in many places outside real emergencies, and rarely catch enough to be worth the effort.'
  ],
  more:[{h:'Why not the "universal edibility test"?', i:['The test (touching, tasting and waiting) can\'t detect many deadly plants and mushrooms. Some, like water hemlock and death cap mushrooms, cause fatal poisoning hours or days later.','Only eat wild plants you are 100% certain of, ideally ones you have learned in person.']}],
  rel:['food','priorities']
},
// ---------- OUTDOOR DANGERS ----------
{ id:'bears', t:'Bear encounters', c:'danger', e:'🐻',
  k:'bear black bear grizzly brown bear attack bear spray encounter play dead',
  s:'U.S. National Park Service',
  warn:'Never run from a bear. Running can trigger a chase, and bears are faster than you.',
  steps:[
    'Prevent it: make noise on the trail, hike in groups, keep food and trash sealed and away from camp.',
    'If you see a bear: stay calm, stand still, talk in a low, calm voice so it knows you are human. Pick up small children.',
    'Make yourself look large. Slowly back away sideways, watching the bear. Don\'t climb a tree.',
    'Carry bear spray and know how to use it: when a charging bear is close (about 30–60 ft / 10–20 m), aim slightly down in front of it and spray in bursts so it runs into the cloud.'
  ],
  more:[
    {h:'If a grizzly / brown bear attacks', i:['Leave your pack on. Play dead: lie flat on your stomach, hands clasped behind your neck, legs spread so it\'s hard to flip you.','Stay still until the bear leaves the area.','If the attack continues for a long time or the bear starts to feed, fight back hard, aiming at the face.']},
    {h:'If a black bear attacks', i:['Don\'t play dead. Fight back with everything you have: rocks, sticks, fists, aimed at the face and muzzle.','Try to escape to a car or building.']}
  ],
  rel:['bleeding','cougar']
},
{ id:'cougar', t:'Mountain lion (cougar)', c:'danger', e:'🐆',
  k:'mountain lion cougar puma big cat attack encounter',
  s:'U.S. National Park Service; state wildlife agencies',
  steps:[
    'Don\'t run. Stay calm and face the animal.',
    'Pick up small children so they don\'t panic and run.',
    'Make yourself look as big as possible: raise your arms, open your jacket, stand on something.',
    'Speak firmly and loudly. Throw rocks or sticks toward it without crouching down to pick them up if you can avoid it.',
    'Back away slowly and give it a way to leave.',
    'If attacked: fight back hard and try to stay on your feet. Protect your head and neck.'
  ],
  rel:['bears','bleeding']
},
{ id:'snakebite', t:'Snakebite', c:'danger', e:'🐍',
  k:'snake bite snakebite rattlesnake venom venomous copperhead cottonmouth coral snake',
  s:'CDC / NIOSH; American Red Cross',
  warn:'Call emergency services and get to a hospital. Antivenom is the only real treatment.',
  steps:[
    'Move away from the snake. Don\'t try to catch or kill it; a photo from a safe distance helps doctors.',
    'Keep the person calm and as still as possible. Carry them out if you can, rather than letting them walk.',
    'Remove rings, watches and tight clothing near the bite before swelling starts.',
    'Keep the bitten limb still, in a comfortable, neutral position.',
    'Note the time of the bite. Mark the edge of any swelling with a pen and the time, every 15–30 minutes.',
    'Cover the bite loosely with a clean, dry dressing.'
  ],
  dont:['Don\'t cut the wound or try to suck out venom.','Don\'t use a tourniquet or ice, and don\'t drink alcohol or caffeine.'],
  more:[{h:'Australia & other regions with elapid snakes', i:['Where local guidance says so (e.g., Australia), apply a firm pressure-immobilization bandage over the bite and up the whole limb, then splint it. Follow local first-aid guidance for your area.']}],
  rel:['shock','fracture']
},
{ id:'ticks', t:'Ticks', c:'danger', e:'🕷️',
  k:'tick ticks lyme disease remove tick bite deer tick rash',
  s:'CDC',
  steps:[
    'Check your whole body after time outdoors: hairline, behind ears, armpits, waist, groin, behind knees.',
    'Remove a tick with fine-tipped tweezers: grasp it as close to the skin as possible.',
    'Pull upward with steady, even pressure. Don\'t twist or jerk.',
    'If mouthparts stay in, try to remove them with the tweezers; if you can\'t, leave them and let the skin heal.',
    'Clean the bite and your hands with soap and water or rubbing alcohol.',
    'Watch for rash (especially a growing red ring), fever, aches or fatigue in the next several weeks, and see a doctor if they appear. Note the date of the bite.'
  ],
  dont:['Don\'t use heat, nail polish or petroleum jelly to make it detach. Remove it as soon as possible.']
},
{ id:'dogs', t:'Aggressive dog', c:'danger', e:'🐕',
  k:'dog attack aggressive dog bite stray dog rabies animal bite',
  s:'CDC; American Veterinary Medical Association',
  steps:[
    'Don\'t run or scream. Stand still, "like a tree", with hands at your sides.',
    'Avoid direct eye contact. Turn slightly sideways and speak in a calm, firm voice ("No. Go home.").',
    'Back away slowly once the dog loses interest.',
    'If it attacks, put something between you and it: a bag, jacket, bike or umbrella.',
    'If knocked down, curl into a ball, protect your face and neck with your arms, and stay still.'
  ],
  more:[{h:'After a bite', i:['Wash the wound well with soap and running water for several minutes.','Control bleeding with pressure, then cover it.','See a doctor. Animal bites often get infected, and rabies must be considered, especially for unknown dogs or wild animals.']}],
  rel:['bleeding']
},
{ id:'coldwater', t:'Cold water immersion', c:'danger', e:'🥶',
  k:'cold water fall in water immersion cold shock 1-10-1 boating capsized overboard drowning',
  s:'U.S. Coast Guard; National Center for Cold Water Safety',
  warn:'Remember 1-10-1: 1 minute to control breathing, 10 minutes of useful movement, about 1 hour before passing out from hypothermia.',
  steps:[
    '1 minute: cold shock makes you gasp. Keep your face out of the water, don\'t panic, and focus on slowing your breathing.',
    '10 minutes: you have only minutes of useful muscle use. Use them to get out, or onto something that floats.',
    'Get as much of your body out of the water as you can, even onto an overturned boat.',
    'If you can\'t get out: don\'t try to swim far. Keep still, float with your life jacket, and pull your knees to your chest (HELP position).',
    'In a group, huddle together, side by side, to keep warm and be easier to spot.',
    'After rescue: handle the person gently and treat for hypothermia.'
  ],
  rel:['hypothermia','ice','rip']
},
{ id:'ice', t:'Falling through ice', c:'danger', e:'🧊',
  k:'ice fall through ice frozen lake pond thin ice rescue ice picks',
  s:'Minnesota DNR; U.S. Coast Guard',
  steps:[
    'Don\'t panic. Control your breathing for the first minute (see Cold water immersion).',
    'Turn back toward the direction you came from. That ice held your weight.',
    'Put your arms flat on the ice. Kick your legs hard to get your body horizontal.',
    'Kick and pull yourself forward onto the ice like a seal. Ice picks worn around the neck help grip.',
    'Once out, don\'t stand. Roll away from the hole, then crawl back along your own tracks.',
    'Get warm and dry immediately and treat for hypothermia.'
  ],
  more:[{h:'Helping someone else', i:['Don\'t run out to them. Call emergency services.','REACH with a pole or branch, or THROW a rope or anything that floats, while you stay on solid ice or shore.','If you must go out, lie flat to spread your weight.']},
        {h:'Ice thickness', i:['Stay off ice less than 4 in (10 cm) of clear, solid ice. Snow-covered, cloudy or slushy ice and ice near moving water are weaker.']}],
  rel:['coldwater','hypothermia']
},
{ id:'rip', t:'Rip currents', c:'danger', e:'🏖️',
  k:'rip current riptide undertow beach ocean swimming pulled out to sea',
  s:'National Weather Service; U.S. Lifesaving Association',
  fig:'rip',
  warn:'Don\'t fight the current. Swim parallel to the shore, or float.',
  steps:[
    'Spot rips from the beach: a gap in the breaking waves, a channel of darker, choppy water, or foam and debris moving out to sea.',
    'If you\'re caught: stay calm. Rip currents pull you out, not under.',
    'Swim parallel to the shoreline until you\'re out of the current, then swim at an angle back toward shore.',
    'If you can\'t swim out, float or tread water. Many rips circle back toward shore.',
    'Face the shore, wave your arm and yell for help.',
    'Swim at beaches with lifeguards whenever possible.'
  ],
  more:[{h:'Helping someone else', i:['Don\'t swim in after them. Get a lifeguard or call emergency services.','Throw them something that floats and shout to them to swim parallel to the shore.']}],
  rel:['coldwater']
},
{ id:'blisters', t:'Blisters & foot care', c:'danger', e:'🦶',
  k:'blister blisters feet foot care hot spot hiking boots moleskin trench foot wet feet',
  s:'American Academy of Dermatology; general hiking guidance',
  steps:[
    'Stop at the first hot spot (rubbing, warmth). Cover it with tape, moleskin or a blister plaster right away.',
    'Keep feet dry. Change wet socks and let your feet air out at breaks.',
    'If a blister is small and intact, leave it closed and pad around it.',
    'If it is large and painful: clean it, puncture the edge with a sterilized needle, let the fluid drain, and keep the roof of skin on as a natural bandage. Cover it.',
    'Watch for infection: spreading redness, warmth, pus, or red streaks.'
  ],
  more:[{h:'Trench (immersion) foot', i:['Feet that stay cold and wet for many hours can become numb, swollen, blotchy and painful.','Dry them, warm them gently, elevate them, and keep them dry. Get medical care if severe.']}]
},
{ id:'altitude', t:'Altitude sickness', c:'danger', e:'⛰️',
  k:'altitude sickness mountain sickness ams hace hape high altitude elevation headache',
  s:'CDC Yellow Book',
  warn:'Confusion, stumbling, or breathlessness at rest at altitude is an emergency. Go down immediately.',
  steps:[
    'Usually starts above about 8,000 ft (2,500 m). Signs: headache plus nausea, tiredness, dizziness or poor sleep.',
    'With mild symptoms: don\'t go higher. Rest at the same altitude until symptoms go away.',
    'If symptoms get worse, go down. Even 1,000–2,000 ft (300–600 m) can help a lot.',
    'Danger signs: confusion, loss of coordination (can\'t walk heel-to-toe), severe breathlessness at rest, a wet cough. Descend now and get help.',
    'Prevent it: go up gradually. Above 10,000 ft (3,000 m), raise your sleeping altitude by no more than about 1,600 ft (500 m) a day, and take a rest day every 3–4 days.'
  ],
  dont:['Don\'t continue upward with symptoms.','Don\'t leave someone with altitude sickness alone.']
},
{ id:'snowblind', t:'Snow blindness & sun', c:'danger', e:'🕶️',
  k:'snow blindness sunburn eyes uv sunglasses goggles glare',
  s:'American Academy of Ophthalmology',
  steps:[
    'Snow, water and high altitude reflect strong UV that can sunburn your eyes in a few hours.',
    'Prevent it: wear sunglasses or goggles that block UV, even on cloudy days.',
    'No sunglasses? Make slit goggles from cardboard, bark or cloth with thin horizontal slits.',
    'Signs: painful, gritty, red, watery eyes and light sensitivity, often hours later.',
    'Treatment: rest in the dark, cool damp cloths over closed eyes, remove contact lenses, don\'t rub. It usually heals in 1–3 days. See a doctor if it doesn\'t improve.'
  ]
},
{ id:'poisonivy', t:'Poison ivy, oak & sumac', c:'danger', e:'🍃',
  k:'poison ivy poison oak sumac rash itch plant leaves of three',
  s:'American Academy of Dermatology; CDC',
  steps:[
    '"Leaves of three, let it be." Poison ivy and oak have three leaflets; poison sumac has rows of leaflets.',
    'After touching it, wash skin with soap and cool water as soon as possible. The sooner, the better.',
    'Wash clothes, shoes, tools and pets that touched it. The oil stays on them.',
    'For the rash: cool compresses, calamine lotion, and don\'t scratch. Blisters aren\'t contagious.',
    'See a doctor if the rash is on the face, eyes, genitals or large areas of the body, or if it looks infected.'
  ],
  dont:['Never burn these plants. Breathing the smoke can severely damage the lungs. Get medical care right away if exposed.']
},
// ---------- VEHICLE & HOME ----------
{ id:'sinkingcar', t:'Car sinking in water', c:'home', e:'🚗',
  k:'car sinking water submerged vehicle flood drive into water escape window breaker seatbelt cutter',
  s:'Prof. Gordon Giesbrecht (SWCO method); National Safety Council',
  warn:'Act immediately. You have about a minute while the car floats. Don\'t call first. Get out first.',
  steps:[
    'S — SEATBELTS: unbuckle.',
    'W — WINDOW: open or break a side window right away. Power windows often still work for a short time. Break a side window, not the windshield, with a window-breaker tool near a corner.',
    'C — CHILDREN: unbuckle them and push them out the window first, oldest first so they can help the younger ones.',
    'O — OUT: climb out the window and swim to safety. Get onto the roof if you can\'t reach shore.',
    'Call emergency services once you are out.'
  ],
  more:[{h:'If the window won\'t open', i:['Once water rises above the windows, the doors won\'t open against the pressure.','Last resort: as the car fills, take a deep breath when the water nears the roof, and push the door open when the inside and outside water levels are about even.']},
        {h:'Prepare now', i:['Keep a window-breaker and seatbelt-cutter tool within reach of the driver\'s seat, not in the glove box or trunk.']}],
  rel:['flood','coldwater']
},
{ id:'griddown', t:'Long power & water outage at home', c:'home', e:'🏚️',
  k:'grid down long outage no power no water sanitation toilet bucket toilet hygiene cooking without power keep house warm',
  s:'Ready.gov; CDC',
  steps:[
    'Water: use stored water first, then water in the water heater and pipes (see Making water safe). Save it for drinking, cooking and hand washing.',
    'Cooking: use camp stoves and grills OUTDOORS only. Eat fridge food first, then freezer, then shelf-stable food.',
    'Warmth: pick one small room, close it off, cover windows and doors with blankets, wear layers and hats, and sleep together. A tent set up indoors traps heat.',
    'Never heat the house with an oven, grill, camp stove or generator. Only use a fireplace or wood stove that is properly vented.',
    'Charging: power banks, solar chargers, or a car charger with the car OUTSIDE, never in a garage.',
    'News: a battery or hand-crank radio. Check on neighbors, especially older people.'
  ],
  more:[{h:'If toilets don\'t work', i:['If water or sewer service is out, don\'t flush. It can back up into the house.','Bucket toilet: line a sturdy bucket with two heavy-duty bags. After each use, cover waste with sawdust, cat litter, dirt or ash, and keep the lid on.','When about half full, tie the bags and store them in a covered bin away from living areas and water sources until local guidance says how to dispose of them.','If you can, keep urine separate. It greatly reduces smell.','Wash hands with soap and water, or use hand sanitizer, every time.']}],
  rel:['outage','water','co','warmnight']
},
{ id:'heatwave', t:'Heat wave at home', c:'home', e:'🥵',
  k:'heat wave heatwave hot weather air conditioning cooling center fan elderly',
  s:'CDC; National Weather Service',
  steps:[
    'Stay in air conditioning as much as you can. No AC? Go to a cooling center, library or mall during the hottest hours.',
    'Fans alone don\'t prevent heat illness in very hot weather (high 90s °F / about 35°C+). Use cool showers and wet cloths.',
    'Drink water regularly; don\'t wait until you\'re thirsty. Limit alcohol and very sugary drinks.',
    'Close curtains on sunny windows by day; open windows at night if it\'s cooler outside.',
    'Avoid hard activity in the middle of the day. Use the oven as little as possible.',
    'Check twice a day on older adults, babies and people who are ill or live alone.',
    'Never leave a child, adult or pet in a parked car, not even for a minute.'
  ],
  rel:['heat','dehydration','outage']
},
// ---------- MINDSET & PREP ----------
{ id:'panic', t:'Handling panic & fear', c:'prep', e:'🧘',
  k:'panic fear calm down anxiety stress breathing mindset mental keep calm group leadership',
  s:'Wilderness and disaster psychology guidance',
  steps:[
    'Stop. Don\'t act in the first rush of fear unless you\'re in immediate danger.',
    'Box breathing: breathe in for 4 counts, hold 4, out for 4, hold 4. Repeat 4 times.',
    'Say out loud what is happening, plainly: "I\'m lost, but I\'m warm and have water."',
    'Choose just the next small task: put on a layer, drink, make a signal. Small wins rebuild control.',
    'Make a simple plan and, if you can, write it down.',
    'Keep a routine: eat, drink, rest, and talk to yourself calmly and kindly.'
  ],
  more:[{h:'In a group', i:['Agree on one person to make final decisions, and give everyone a job.','Stay together. Use a buddy system and count heads often.','Share information honestly; rumors make fear worse.','Watch for people who go quiet or withdraw. They may be cold, hurt or overwhelmed.','Give children simple, real tasks and keep them close.']}],
  rel:['priorities','lost']
},
{ id:'comms', t:'Communication when networks fail', c:'prep', e:'📻',
  k:'communication phone battery text satellite sos radio noaa weather radio walkie talkie frs gmrs ham no signal',
  s:'FCC; Ready.gov; NOAA',
  steps:[
    'Save phone battery: low-power mode, dim the screen, turn off Bluetooth, Wi-Fi and location when not needed, and use airplane mode between checks. Keep the phone warm in the cold.',
    'Text instead of calling. Texts often get through when calls can\'t. Keep messages short.',
    'Text-to-911 works in many US areas, but call if you can.',
    'Satellite SOS: some newer phones (recent iPhones, Google Pixels and others) can message emergency services by satellite with no signal. Check in your settings now whether yours can, and try its demo.',
    'A NOAA Weather Radio (US) or battery or crank radio gives warnings and news when the internet is down.',
    'Walkie-talkies (FRS) work between family members within a short range. Agree on a channel in advance. (GMRS radios need a license in the US.)',
    'Long-distance calls sometimes work when local lines are jammed. That\'s why you choose an out-of-area contact.'
  ],
  link:{href:'#/me', label:'Set your out-of-area contact'},
  rel:['signal','outage']
},
{ id:'kits', t:'Emergency kits', c:'prep', e:'🎒',
  k:'kit kits go bag bug out bag car kit everyday carry edc first aid kit supplies checklist prepare',
  s:'Ready.gov; American Red Cross',
  steps:[
    'Go-bag: everything you need for 3 days if you have to leave home fast.',
    'Car kit: for breakdowns, getting stuck, and being stranded in heat or snow.',
    'Everyday carry: small things in your pocket or bag every day.',
    'First-aid kit: one at home, one in the car.',
    'All four are checklists in the Me tab. Check them off as you pack, and review them twice a year (for example when clocks change).'
  ],
  link:{href:'#/me', label:'Open my checklists'},
  rel:['water','food']
}
);

// related links for original guides
const _REL = {
  cpr:['choking','recovery','heart'], choking:['cpr'], bleeding:['shock','fracture'], burns:['housefire','shock'],
  heart:['cpr','stroke'], stroke:['recovery','heart'], allergy:['cpr','shock'], shock:['bleeding','recovery'],
  recovery:['cpr','seizure'], fracture:['bleeding','snakebite'], seizure:['recovery'],
  hypothermia:['coldwater','warmnight','winter'], heat:['heatwave','dehydration','desert'], poison:['co','recovery'],
  earthquake:['housefire','gas'], tornado:['evacuate'], flood:['sinkingcar','water'], hurricane:['flood','griddown','evacuate'],
  wildfire:['evacuate','kits'], winter:['hypothermia','warmnight','griddown'], outage:['griddown','co','comms'],
  evacuate:['kits','comms'], housefire:['burns'], co:['outage'], water:['findwater','dehydration'],
  priorities:['shelterbuild','findwater','signal'], lost:['signal','navigate','panic'], signal:['comms','lost'],
  shelter:['shelterbuild','warmnight'], fire:['firenomatch'], navigate:['mapcompass','lost'], food:['wildfood']
};
for (const a of ART) if (_REL[a.id] && !a.rel) a.rel = _REL[a.id];
// figures on original guides
const _FIG = { recovery:'recovery', fracture:'splint', navigate:'shadowstick' };
for (const a of ART) if (_FIG[a.id]) a.fig = _FIG[a.id];

// "What's happening?" situations
window.SITS = [
  { id:'hurt', e:'🩹', t:'Someone is hurt', ids:['cpr','bleeding','choking','recovery','burns','fracture','heart','stroke','allergy','shock','seizure','poison'] },
  { id:'lost', e:'🥾', t:'I\'m lost outdoors', ids:['lost','panic','signal','shelterbuild','findwater','water','warmnight','navigate','mapcompass','firenomatch'] },
  { id:'car', e:'🚗', t:'Car trouble / stranded', ids:['sinkingcar','winter','desert','flood','signal','kits'] },
  { id:'power', e:'🔌', t:'Power or water is out', ids:['outage','griddown','co','water','heatwave','warmnight','comms'] },
  { id:'weather', e:'⛈️', t:'Severe weather', ids:['tornado','lightning','flood','hurricane','winter','heatwave','wildfire','evacuate'] },
  { id:'fire', e:'🔥', t:'Fire or smoke', ids:['housefire','wildfire','burns','co','evacuate'] },
  { id:'animal', e:'🐻', t:'Animal or plant danger', ids:['bears','cougar','snakebite','dogs','ticks','allergy','poisonivy'] },
  { id:'water', e:'🌊', t:'In or near water', ids:['rip','coldwater','ice','sinkingcar','flood','cpr'] }
];

// extra synonyms
SYN.push(
 ['knot','knots','rope','bowline','hitch','tie'],
 ['bear','grizzly','bears'], ['cougar','puma','lion','mountain'], ['snake','snakebite','rattlesnake','venom'],
 ['tick','ticks','lyme'], ['dog','dogs','bite'], ['ice','frozen','lake'], ['rip','riptide','undertow','beach','ocean'],
 ['car','vehicle','sinking','stranded','truck'], ['toilet','sanitation','bucket','sewer'],
 ['panic','fear','anxiety','calm','scared'], ['radio','walkie','satellite','signal','phone','battery'],
 ['kit','kits','bag','gear','supplies','checklist'], ['map','bearing','declination','compass'],
 ['desert','sand','dry'], ['altitude','elevation','mountain'], ['blister','blisters','feet','foot'],
 ['shelter','hut','tarp','lean','quinzhee','snow'], ['lightning','thunder','thunderstorm'],
 ['fish','fishing','hook','insects','forage','edible']
);
