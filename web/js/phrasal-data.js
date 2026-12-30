/*
 * The phrasal verb bank. To add one, copy a block and push: the tests check it.
 *
 *   [ id, level, phrasal verb, hint, [other accepted answers], [sentence patterns] ]
 *
 * id     Never change it: flashcard progress is stored under it.
 * level  1 Everyday, 2 Confident, 3 Fluent
 *
 * In a pattern:
 *   [b] [s] [d] [n] [g]   the gap, and the form that fits it:
 *                         base, -s, past, past participle, -ing
 *   {tea|coffee}          one of these is picked each time
 *   {@n}                  a first name
 *
 * The gap must be one unbroken piece, so with verbs that split ("pick her up")
 * use a noun after the gap, never a pronoun.
 */
var PHRASAL_NAMES = ['Emma', 'Tom', 'Priya', 'Jack', 'Olivia', 'Ben', 'Grace', 'Leo', 'Amara', 'Lucas'];

var PHRASAL_BANK = [
  // ───────────── Everyday ─────────────
  ['get-up', 1, 'get up', 'Leave your bed after sleeping', [], [
    'I usually [b] at {six|seven|half past six} on {weekdays|Mondays|workdays}.',
    '{@n} [d] {late|early|before sunrise} this morning.',
    'I hate [g] {early|before seven|in the dark} in {winter|January}.']],
  ['wake-up', 1, 'wake up', 'Stop sleeping', [], [
    "I [d] at {three|four|five} in the morning and couldn't get back to sleep.",
    'Please be quiet, or the {baby|kids|neighbours} will [b].',
    'She keeps [g] {in the middle of the night|before her alarm|with a headache}.']],
  ['turn-on', 1, 'turn on', 'Start a machine or light with a switch', ['switch on', 'put on'], [
    'Could you [b] the {light|TV|heating|radio}, please?',
    'I [d] the {oven|heating|fan} {ten minutes ago|an hour ago|before lunch}.',
    "He's [g] the {computer|projector} now, so we can start soon."]],
  ['turn-off', 1, 'turn off', 'Stop a machine or light with a switch', ['switch off', 'shut off'], [
    "Don't forget to [b] the {lights|oven|heating} before you leave.",
    'Has anyone [n] the {TV|iron|printer}?',
    'She [d] her {phone|laptop} and went {to bed|straight home|for a walk}.']],
  ['turn-down-reduce', 1, 'turn down', 'Reduce the volume or heat', [], [
    "Can you [b] the {music|TV|radio}? I can't {concentrate|hear you|sleep}.",
    'I [d] the {radio|volume|music} as soon as {the phone rang|the baby fell asleep}.',
    'Would you mind [g] the {TV|heating|music} a little?']],
  ['look-for', 1, 'look for', 'Try to find', ['search for', 'hunt for'], [
    "I'm [g] my {keys|glasses|headphones}. Have you seen them?",
    'We [d] a {hotel|car park|pharmacy} for {an hour|ages|forty minutes}.',
    'What are you [g] in {that drawer|my bag|the garage}?']],
  ['look-after', 1, 'look after', 'Be responsible for someone or something and keep them safe', ['take care of', 'care for'], [
    "Who's going to [b] the {dog|children|plants} while you're away?",
    'My {grandmother|aunt|neighbour} [d] me when I was {little|ill|a baby}.',
    '{@n} is [g] the {twins|shop|cat} this {weekend|afternoon|evening}.']],
  ['find-out', 1, 'find out', 'Discover a fact or piece of information', [], [
    'How did you [b] about {the party|the accident|my new job}?',
    "I've just [n] that {the museum is closed on Mondays|our flight is delayed|she speaks Japanese}.",
    'We need to [b] {what time the train leaves|who broke the window|how much it costs}.']],
  ['give-up', 1, 'give up', 'Stop trying, or stop a habit', [], [
    "Don't [b]! You're {nearly there|so close|doing really well}.",
    'He [d] {smoking|sugar|fast food} {last year|two years ago|for good}.',
    'After {three hours|ten attempts|weeks of searching}, they [d] and went home.']],
  ['put-on', 1, 'put on', 'Dress yourself in something', [], [
    "It's {cold|freezing|snowing} outside, so [b] your {coat|gloves|scarf}.",
    'She [d] her {glasses|shoes|jacket} and left the {house|office}.',
    'I was just [g] my {boots|coat|helmet} when {the phone rang|it started to rain}.']],
  ['take-off-clothes', 1, 'take off', 'Remove clothes or shoes', [], [
    'Please [b] your {shoes|boots|hat} before you {come in|enter the temple}.',
    'He [d] his {jacket|tie|gloves} and sat by the {fire|window}.',
    "You don't need to [b] your {coat|scarf}; we're leaving in {a minute|five minutes}."]],
  ['take-off-fly', 1, 'take off', 'Leave the ground and begin to fly', ['lift off'], [
    'Our {plane|flight} [d] {forty minutes|an hour|two hours} late.',
    'What time does your {flight|plane} [b]?',
    'The {helicopter|jet} was [g] when {the storm began|we arrived}.']],
  ['run-out-of', 1, 'run out of', 'Have none left', [], [
    "We've [n] {milk|coffee|bread}. Could you buy some?",
    "I'm [g] {time|patience}, so {please be quick|let's decide now}.",
    'They [d] {petrol|water|food} in the middle of {nowhere|the desert|the journey}.']],
  ['pick-up', 1, 'pick up', 'Collect someone or something', [], [
    "I'll [b] {the kids|your parents|the cake} {at five|after work|on my way home}.",
    'She [d] the {parcel|tickets|dry cleaning} on her way home.',
    'Can you [b] {some milk|a pizza|my prescription} on your way back?']],
  ['drop-off', 1, 'drop off', 'Take someone or something to a place and leave them there', [], [
    "I [d] the kids at {school|the pool|their grandma's} and {drove to work|went shopping}.",
    'Could you [b] this {parcel|letter|package} at the {post office|reception desk}?',
    'The {bus|shuttle} [s] passengers right outside the {hotel|museum|stadium}.']],
  ['grow-up', 1, 'grow up', 'Change from a child into an adult', [], [
    'I [d] in {a small town|the countryside|Lisbon}, but I live in {London|Toronto|Dublin} now.',
    'What do {the twins|your kids|your nephews} want to be when they [b]?',
    'Children [b] so {fast|quickly} {these days|nowadays}.']],
  ['come-back', 1, 'come back', 'Return', ['get back'], [
    'When are you [g] from {Spain|your trip|holiday}?',
    'She [d] {an hour|two days|a week} later with {good news|a surprise|a solution}.',
    "I'll [b] {tomorrow|in ten minutes|after lunch} if you're busy now."]],
  ['fill-in', 1, 'fill in', 'Complete a form with information', ['fill out'], [
    'Please [b] this {form|questionnaire} {in black ink|in capital letters|before your appointment}.',
    "I've already [n] the {form|survey|paperwork}.",
    'She [d] the {form|application} and {handed it back|posted it the same day}.']],
  ['hurry-up', 1, 'hurry up', 'Do something faster', ['get a move on'], [
    "Please [b], or we'll miss the {train|film|last bus}.",
    "If you don't [b], {the shops will close|we'll be late|your dinner will get cold}.",
    "We'd better [b]: {the taxi is waiting|it's nearly eight|the gates close soon}."]],
  ['sit-down', 1, 'sit down', 'Go from standing to being on a chair', ['take a seat'], [
    'Please [b] and {relax|make yourself comfortable|tell me everything}.',
    'He [d] {next to me|on the sofa|by the window} and {smiled|sighed|started talking}.',
    "I haven't [n] since {breakfast|six o'clock|we opened this morning}."]],
  ['try-on', 1, 'try on', 'Wear something briefly to see if it fits', [], [
    'Can I [b] {these jeans|this jacket|a smaller size}, please?',
    'She [d] {six|ten|a dozen} {dresses|pairs of shoes} before she found the right one.',
    'You should always [b] {shoes|trousers|boots} before you buy them.']],
  ['throw-away', 1, 'throw away', 'Put something in the bin', ['throw out', 'chuck out', 'chuck away', 'toss out'], [
    "Don't [b] that {box|bag|bottle}; {I still need it|we can reuse it}.",
    'He [d] all his old {letters|magazines|trainers} when he moved house.',
    'We [b] too much {food|plastic|paper} {every week|in this country}.']],
  ['look-forward-to', 1, 'look forward to', 'Feel excited about something in the future', [], [
    "I'm really [g] {the weekend|seeing you|your visit}.",
    '{@n} has [n] this {trip|concert|day} for {months|weeks|years}.',
    'The children always [b] {Christmas|the school holidays|their birthdays}.']],
  ['get-on-with', 1, 'get on with', 'Have a good relationship with someone', ['get along with'], [
    'Do you [b] your {neighbours|new boss|flatmates}?',
    "I've always [n] my {sister|cousins|colleagues} {really well|very well}.",
    "She didn't [b] her {manager|roommate|stepfather}, so life wasn't easy."]],
  ['clean-up', 1, 'clean up', 'Remove dirt and mess from a place', ['tidy up', 'clear up'], [
    'I need to [b] the {kitchen|garage|living room} before {the guests arrive|my parents come over}.',
    "Who's going to [b] {this mess|the kitchen|all these crumbs}?",
    'We [d] the {garden|flat|hall} after the party.']],
  ['slow-down', 1, 'slow down', 'Move or act less quickly', [], [
    "Please [b]! {The road is wet|There's a school ahead|I feel sick}.",
    'The train [d] as it {approached the station|reached the village|came to the bridge}.',
    'The doctor told {him|her|my dad} to [b] and {rest|work less|enjoy life}.']],
  ['break-down', 1, 'break down', 'Stop working (a machine or vehicle)', ['conk out', 'pack up'], [
    'Our {car|van|bus} [d] {on the motorway|in the middle of nowhere|halfway home}.',
    'The {washing machine|lift|boiler} has [n] again.',
    'My old {car|motorbike|scooter} keeps [g] {in cold weather|on hills}.']],
  ['give-back', 1, 'give back', 'Return something to its owner', ['hand back'], [
    'When are you going to [b] the {bike|book|money} you borrowed?',
    'He never [d] the {umbrella|charger|drill} I lent him.',
    'The teacher [d] our {essays|tests|exercise books} {this morning|after the break}.']],
  ['check-in', 1, 'check in', 'Register when you arrive at a hotel or airport', [], [
    'What time can we [b] at the {hotel|hostel|guest house}?',
    'You should [b] {two|three} hours before your {flight|plane leaves}.',
    'They [d] {late at night|just before midnight|at noon} and went straight to their room.']],
  ['go-on', 1, 'go on', 'Happen (often used to ask about a situation)', [], [
    "What's [g] {in here|next door|over there}?",
    'Nobody {would tell me|seemed to know|could explain} what was [g].',
    "There's a lot [g] {at work|in town|at school} {this week|at the moment}.",
    'You have no idea what [s] in {that house|their kitchen|his head}.']],
  ['check-out-leave', 1, 'check out', 'Pay and leave a hotel', [], [
    'We have to [b] {by eleven|before noon|by ten o\'clock}.',
    'They [d] of the {hotel|hostel} {early|after breakfast|at dawn}.',
    'Has the {couple|family|guest} in room {12|205|31} [n] yet?']],
  ['give-away-free', 1, 'give away', 'Let people have something without paying', [], [
    'The shop is [g] {free samples|balloons|old stock} {today|this morning}.',
    'He [d] most of his {books|money|clothes} before he moved abroad.',
    "I'm going to [b] {these toys|my old bike|this sofa}."]],
  ['hang-out', 1, 'hang out', 'Spend time relaxing with people or in a place', ['hang around'], [
    "We usually [b] {at the beach|in the park|at Ben's house} {after school|at weekends}.",
    "She's [g] with {her cousins|some friends|her flatmates} {tonight|this afternoon}.",
    'They [d] {at the café|by the pool} {all day|until sunset}.']],
  ['blow-up-inflate', 1, 'blow up', 'Fill with air', ['pump up'], [
    'Can you help me [b] {these balloons|the airbed|this beach ball}?',
    'He [d] {thirty|fifty|a hundred} balloons for the party.',
    "She's [g] the {paddling pool|airbed|balloons} {in the garden|now}."]],
  ['cheer-up', 1, 'cheer up', 'Become, or make someone, happier', ['perk up'], [
    "Please [b]! {It's only a game|Things will get better|The sun is out}.",
    'I [d] my {sister|flatmate|grandad} with {a silly joke|some chocolate|flowers}.',
    'He soon [d] when {the food arrived|his friends came|he heard the news}.']],
  ['hold-on', 1, 'hold on', 'Wait for a short time', ['hang on'], [
    "Please [b] {a second|a minute|a moment}; I'll {get a pen|check for you|call him}.",
    'Could you [b] while I {find my glasses|close the door|ask my boss}?',
    'She [d] for {ten minutes|half an hour}, but nobody {answered|came}.']],

  // ───────────── Confident ─────────────
  ['come-up-with', 2, 'come up with', 'Think of, invent or produce', ['think up', 'dream up'], [
    'Can you [b] a better {excuse|name|plan} than that?',
    '{@n} [d] a {brilliant|crazy|surprisingly simple} {idea|solution|plan}.',
    'We need to [b] {a slogan|some answers|three new ideas} by {Friday|tomorrow morning|the end of the day}.']],
  ['put-up-with', 2, 'put up with', 'Accept something annoying without complaining', [], [
    "I can't [b] this {noise|heat|behaviour} any longer.",
    'How do you [b] {his constant complaining|such rude customers|that awful smell}?',
    'She [d] {the long commute|her noisy flatmate|the cold} for {years|two winters|months}.']],
  ['turn-down-refuse', 2, 'turn down', 'Refuse an offer or request', ['knock back'], [
    'Why did you [b] such a {good|generous|tempting} offer?',
    'They [d] our {request|proposal|application} without {any explanation|a second thought}.',
    "I'd never [b] {a free meal|a chance to travel|an invitation to a party}."]],
  ['look-into', 2, 'look into', 'Investigate', [], [
    'The police are [g] the {matter|theft|complaint}.',
    "We'll [b] {the problem|your complaint|what went wrong} and {call you back|let you know}.",
    'The {bank|manager|council} [d] the {claim|error|delay} {at once|straight away}.']],
  ['look-up', 2, 'look up', 'Search for information in a book or online', [], [
    'I [d] the {word|recipe|address} on my phone.',
    'You can [b] {train times|the rules|any word} online.',
    "She's [g] {the meaning of 'blimey'|cheap flights|the opening hours} right now."]],
  ['make-up-invent', 2, 'make up', "Invent something that isn't true", ['cook up', 'come up with', 'think up', 'dream up'], [
    'He [d] a {story|silly excuse|whole conversation} to avoid {trouble|the party|paying}.',
    'Did you just [b] that {word|rule|statistic}?',
    'My {grandfather|dad|uncle} used to [b] bedtime stories about {pirates|dragons|talking cats}.']],
  ['make-up-friends', 2, 'make up', 'Become friends again after an argument', ['patch things up', 'make it up'], [
    'They had a {huge|silly} argument, but they [d] {the next day|within an hour|by dinner time}.',
    'Have you and {@n} [n] yet?',
    'I hope they [b] before {the wedding|Christmas|the trip}.']],
  ['get-over', 2, 'get over', 'Recover from', [], [
    'It took me {a week|two weeks|ages} to [b] that {cold|virus|shock}.',
    'She never really [d] {losing that match|their break-up|the disappointment}.',
    "You'll [b] it {in time|sooner than you think|eventually}."]],
  ['get-away-with', 2, 'get away with', 'Do something bad without being punished', [], [
    'He {cheated|lied|broke the rules}, and he nearly [d] it.',
    "You'll never [b] {this|such a terrible lie|stealing my lunch}!",
    'How does she always [b] {arriving late|doing so little|breaking the rules}?']],
  ['run-into', 2, 'run into', 'Meet someone by chance', ['bump into', 'run across'], [
    'I [d] {an old friend|my ex|our maths teacher} at the {supermarket|airport|gym}.',
    'Guess who I [d] {yesterday|on the bus|in town}!',
    'I keep [g] {@n} {at the station|everywhere I go|in the lift}.']],
  ['come-across', 2, 'come across', 'Find something by chance', ['stumble across', 'stumble upon', 'stumble on', 'run across', 'happen upon'], [
    'I [d] {some old photos|this letter|a beautiful necklace} while I was {tidying the attic|cleaning}.',
    'Where did you [b] such a {strange|rare|lovely} {book|map}?',
    "You don't often [b] a {bargain|garden|building} like this."]],
  ['turn-up', 2, 'turn up', 'Arrive, often late or unexpectedly', ['show up'], [
    '{@n} [d] {an hour late|without an invitation|in a limousine}.',
    'Only {three|five|a few} people [d] to the {meeting|rehearsal|class}.',
    'What if nobody [s] to {my party|the opening|the show}?']],
  ['let-down', 2, 'let down', 'Disappoint someone', [], [
    "Don't [b] the {team|side|others}!",
    "I feel I've [n] {my parents|everyone|the whole team}.",
    'He promised to help, but he [d] {his friends|everybody|the whole group}.']],
  ['bring-up-topic', 2, 'bring up', 'Mention a subject', [], [
    'Why did you have to [b] {politics|money|his ex} at dinner?',
    'She [d] {an interesting point|the question of pay|the subject} {during the meeting|right at the end}.',
    "I didn't want to [b] {the accident|her exam results} in front of {everyone|the children}."]],
  ['bring-up-child', 2, 'bring up', 'Care for a child until it is an adult', [], [
    'She [d] {two|three|four} children {on her own|in a tiny flat}.',
    'He was [n] by his {grandparents|aunt|older sister}.',
    'They want to [b] their {children|kids|son} in {the countryside|a quieter place|a bilingual home}.']],
  ['take-up', 2, 'take up', 'Start a new hobby or activity', [], [
    "I've decided to [b] {painting|yoga|chess}.",
    'She [d] {running|golf|the cello} {when she retired|at the age of fifty|last year}.',
    'Have you thought about [g] a {sport|new hobby|musical instrument}?']],
  ['take-after', 2, 'take after', 'Look or behave like an older relative', [], [
    'She really [s] her {mother|father|grandmother}.',
    'Who do you [b] most, your {mum or your dad|mother or your father}?',
    'He [s] his {uncle|dad|grandad}: {always late|terribly stubborn|funny and loud}.']],
  ['work-out-solve', 2, 'work out', 'Find an answer by thinking or calculating', ['figure out'], [
    "I can't [b] {how to open this|what he means|the answer}.",
    'Have you [n] {how much we owe|who did it|the total} yet?',
    'She [d] the {puzzle|answer|code} in {seconds|under a minute|her head}.']],
  ['work-out-gym', 2, 'work out', 'Do physical exercise', [], [
    'I try to [b] {three times a week|before breakfast|every other day}.',
    "She's at the gym, [g] with her {sister|trainer|best friend}.",
    "He hasn't [n] since {his injury|the summer|January}."]],
  ['keep-up-with', 2, 'keep up with', 'Move or progress at the same speed as', [], [
    "It's hard to [b] {technology|the news|all these changes}.",
    "I ran as fast as I could, but I couldn't [b] the {others|leaders|group}.",
    'How do you [b] {all your emails|three children|the latest fashions}?']],
  ['catch-up-on', 2, 'catch up on', "Do something you haven't had time for", [], [
    'I need to [b] {some sleep|my emails|the housework} this weekend.',
    'She spent {Sunday|the flight|the evening} [g] {her reading|work|her favourite series}.',
    "Once I've [n] {my messages|my paperwork}, I'll {call you|join you}."]],
  ['cut-down-on', 2, 'cut down on', 'Use, eat or drink less of something', ['cut back on'], [
    "I'm trying to [b] {sugar|coffee|salt}.",
    'The doctor told me to [b] {red meat|alcohol|fried food}.',
    "We've [n] {plastic|takeaways|car journeys} this year."]],
  ['fall-out-with', 2, 'fall out with', 'Argue with someone and stop being friends', [], [
    "She's [n] her {sister|best friend|flatmate} over {money|something silly|a parking space}.",
    "I don't want to [b] you over {this|politics|a board game}.",
    'He [d] his {brother|boss|business partner} {years ago|last summer}.']],
  ['break-up-with', 2, 'break up with', 'End a romantic relationship with someone', ['split up with', 'finish with'], [
    "She [d] him {by text message|last week|on Valentine's Day}.",
    'Why did you [b] such a {nice|funny|kind} person?',
    "He's thinking of [g] his {girlfriend|boyfriend|partner}."]],
  ['ask-out', 2, 'ask out', 'Invite someone on a date', [], [
    'He finally [d] the {girl next door|barista|woman from the bookshop}.',
    'Are you ever going to [b] {@n}?',
    "She's too {shy|busy|proud} to [b] the {guy|boy|man} she likes."]],
  ['show-off', 2, 'show off', 'Try to impress people', [], [
    'Stop [g]! We know you can {sing|dance|speak French}.',
    'He {bought that car|wore that watch|ordered in Italian} just to [b].',
    'She [d] {in front of the whole class|all evening|during the entire match}.']],
  ['calm-down', 2, 'calm down', 'Become less angry or excited', ['cool down', 'settle down', 'chill out', 'simmer down'], [
    'Please [b] and {tell me what happened|take a deep breath|listen}.',
    'He needed {an hour|a few minutes|a cup of tea} to [b].',
    'Once everyone had [n], we {started again|found a solution|finished the game}.']],
  ['point-out', 2, 'point out', 'Tell someone a fact they may not have noticed', [], [
    'She [d] {a mistake|two errors|a small problem} in my {report|essay|code}.',
    "I'd like to [b] that {we're already late|nobody asked you|this was your idea}.",
    'Thanks for [g] {the typo|that risk|my mistake}.']],
  ['hand-in', 2, 'hand in', 'Give work to a teacher or boss', ['turn in'], [
    'You must [b] your {essay|project|homework} by {Friday|noon|the end of the week}.',
    'She [d] her {notice|resignation|report} {this morning|yesterday}.',
    'Has everybody [n] their {tests|assignments|forms}?']],
  ['sort-out', 2, 'sort out', 'Solve a problem or organise something', ['straighten out'], [
    'We need to [b] {this mess|the paperwork|our travel plans} before {Monday|the trip|we leave}.',
    "Don't worry, I've already [n] the {problem|tickets|bill}.",
    'It took {hours|all day|a week} to [b] the {confusion|seating plan|Wi-Fi}.']],
  ['end-up', 2, 'end up', 'Finally be in a place or situation you did not plan', ['wind up', 'finish up'], [
    'We got lost and [d] in {a tiny village|the wrong city|a car park}.',
    "If you drive like that, you'll [b] in {hospital|prison|a ditch}.",
    "We couldn't find a taxi and [d] {walking home|staying the night|sleeping at the station}."]],
  ['set-up', 2, 'set up', 'Start a business or organisation', ['start up'], [
    'She [d] her own {company|bakery|design studio} {at twenty-two|in 2019|with a friend}.',
    "They're planning to [b] a {charity|school|reading club} in {the village|Nairobi|their home town}.",
    "It isn't easy to [b] a {business|company|charity} with {no money|so little help}."]],
  ['set-off', 2, 'set off', 'Begin a journey', ['set out', 'head off', 'head out', 'start out'], [
    'We [d] {at dawn|before breakfast|early} to avoid the {traffic|crowds|heat}.',
    'What time are we [g] {tomorrow|for the airport|on Saturday}?',
    "They'd already [n] when {it started to snow|I called|the news came through}."]],
  ['put-off', 2, 'put off', 'Delay until a later time', ['push back'], [
    'We had to [b] the {meeting|wedding|match} until {Friday|next month|the spring}.',
    'Stop [g] your {homework|dentist appointment|tax return}!',
    'She [d] {the conversation|the decision} for {weeks|as long as she could}.']],
  ['call-off', 2, 'call off', 'Cancel', [], [
    'They [d] the {match|concert|picnic} because of the {rain|storm|bad weather}.',
    'The {strike|wedding|search} has been [n].',
    "If it {rains|snows} {tonight|tomorrow}, we'll have to [b] the {barbecue|race|trip}."]],
  ['carry-on', 2, 'carry on', 'Continue', ['go on', 'keep on', 'crack on'], [
    'Sorry I interrupted. Please [b] with your {story|presentation|work}.',
    'They [d] {talking|dancing|playing} until {midnight|the lights went out|the neighbours complained}.',
    "If you [b] spending like this, you'll {be broke by Friday|have nothing left}."]],
  ['go-off', 2, 'go off', 'Ring or make a sudden loud noise', [], [
    "My alarm didn't [b] this morning, so I {overslept|missed the bus|was late for work}.",
    'The {fire alarm|car alarm|smoke detector} [d] {in the middle of the night|during the exam|at three in the morning}.',
    'Whose {phone|alarm} keeps [g] every {five|ten} minutes?']],
  ['back-up', 2, 'back up', 'Make a spare copy of computer files', [], [
    'Have you [n] your {files|photos|phone} recently?',
    'Always [b] your {work|data|hard drive} before {you update the system|you travel}.',
    "I forgot to [b] my {laptop|thesis|photos}, and now it's all gone."]],
  ['drop-out-of', 2, 'drop out of', 'Leave a course or competition before the end', ['pull out of'], [
    'He [d] {university|school|college} to {start a band|travel|help his family}.',
    'Two {players|teams} have [n] the {tournament|competition|league}.',
    "She's thinking of [g] {her course|art school|the programme}."]],
  ['go-through', 2, 'go through', 'Experience something difficult', [], [
    "She's [g] a {difficult|tough|stressful} {time|divorce|year}.",
    'Nobody should have to [b] {that|such pain|this} alone.',
    "After everything we've [n], {I trust you completely|nothing scares me|we're still friends}."]],
  ['look-down-on', 2, 'look down on', 'Think you are better than someone', [], [
    'He [s] {people without a degree|anyone who rents|tourists}.',
    "Don't [b] {beginners|people with less money|other people's taste}.",
    'She felt that they [d] her because of her {accent|job|clothes}.']],
  ['look-up-to', 2, 'look up to', 'Admire and respect someone', [], [
    "I've always [n] my {older sister|grandfather|first teacher}.",
    'Young players [b] {her|the captain|their coach}.',
    'Who did you [b] when you were {a child|at school|growing up}?']],
  ['stand-for', 2, 'stand for', 'Represent or mean', [], [
    "What does '{UN|PhD|BBC|FAQ}' [b]?",
    'On this map, the {blue|red|green} lines [b] {cycle paths|footpaths|bus routes}.',
    "The 'J' in his name [s] {James|Julian|Joseph}."]],
  ['stand-out', 2, 'stand out', 'Be easy to notice, or clearly better', ['stick out'], [
    'Her {red coat|blue hair|yellow umbrella} makes her [b] in a crowd.',
    'One {candidate|painting|essay} really [d] from the {rest|others}.',
    'Use {bold text|bright colours|a short title} to make your {poster|message} [b].']],
  ['pay-back', 2, 'pay back', 'Return money that you owe', ['pay off', 'give back'], [
    "I'll [b] the {loan|money} {next week|as soon as I can|when I get my salary}.",
    'She [d] every {penny|cent} she {owed|had borrowed}.',
    'Have you [n] the money {your dad|the bank|your friend} lent you?']],
  ['hang-up', 2, 'hang up', 'End a phone call', ['ring off'], [
    "Don't [b]! {I haven't finished|I need to tell you something|Let me explain}.",
    'She [d] before I could {say goodbye|answer|apologise}.',
    'He was so {angry|upset|embarrassed} that he [d] {straight away|without a word}.']],
  ['nod-off', 2, 'nod off', 'Fall asleep without meaning to', ['drop off', 'doze off', 'drift off'], [
    'He [d] {in front of the TV|during the film|on the bus}.',
    'I was just [g] when {the doorbell rang|the dog barked|you called}.',
    'Grandad always [s] after {lunch|Sunday dinner|a glass of wine}.']],
  ['tell-off', 2, 'tell off', 'Speak angrily to someone who did something wrong', ['tick off'], [
    'The teacher [d] {the whole class|two boys|my son} for {talking|being late|running indoors}.',
    'My mum was always [g] my brother for {leaving the lights on|eating too fast|slamming doors}.',
    'He was [n] for {cheating|shouting|using his phone in class}.']],
  ['pass-away', 2, 'pass away', 'Die (a gentler way to say it)', [], [
    'Her {grandfather|great-aunt|neighbour} [d] {last winter|after a long illness}.',
    'I was so sorry to hear that your {uncle|grandmother|old teacher} had [n].',
    'The {singer|author|actor} [d] at the age of {ninety|eighty-seven}.']],
  ['wear-out', 2, 'wear out', 'Become, or make something, useless through a lot of use', [], [
    "I've [n] {three pairs of trainers|these boots|my favourite jeans} already.",
    'These {batteries|brake pads|carpets} [b] {quickly|after a year or so}.',
    'He [d] the {sofa|brakes|keyboard} in {six months|less than a year}.']],
  ['come-up-arise', 2, 'come up', 'Happen unexpectedly', ['crop up'], [
    "Sorry, I can't make it. Something has [n] at {work|home|school}.",
    '{A problem|A small delay|An emergency} [d] {at the last minute|just before lunch}, so we cancelled.',
    'If anything [s], {call me|let me know|send me a message}.']],
  ['come-up-mention', 2, 'come up', 'Be mentioned or discussed', ['crop up'], [
    'Your name [d] {in the meeting|over dinner|twice} {yesterday|last night}.',
    'The {question of money|subject of school|topic of pay} always [s] {in the end|at family dinners}.',
    'Did {the wedding|my report|the new job} [b] in your conversation?']],
  ['check-out-look', 2, 'check out', 'Look at something because it may be interesting', ['take a look at', 'have a look at'], [
    'You should [b] {that new café|their latest album|this website}.',
    'We [d] the {market|new gallery|beach bar} {on Saturday|after work}.',
    "I'm [g] a few {flats|gyms|schools} {this weekend|near the station}."]],
  ['give-in', 2, 'give in', 'Finally agree to something after refusing', ['cave in', 'give way'], [
    'She asked {ten times|every day|all week}, and in the end I [d].',
    'The government refuses to [b] to {the strikers|their demands|pressure}.',
    'He always [s] when {the children cry|she smiles|the dog looks at him}.']],
  ['get-through-survive', 2, 'get through', 'Reach the end of a difficult time', [], [
    "I don't know how we [d] {that winter|those first months|last year}.",
    '{Coffee|Music|Good company} helps me [b] {the day|Mondays|long night shifts}.',
    "We've [n] {worse|harder times|bigger problems} than this before."]],
  ['get-through-phone', 2, 'get through', 'Reach someone by phone', [], [
    "I've been calling all {morning|day|afternoon}, but I can't [b].",
    'She finally [d] to {the bank|her doctor|customer service} after {an hour|twenty minutes}.',
    "It's almost impossible to [b] to {them|the office|the airline} {on Mondays|at lunchtime}."]],
  ['go-ahead', 2, 'go ahead', 'Begin to do something, often after getting permission', [], [
    "We've decided to [b] with the {sale|wedding|project} {anyway|despite the cost}.",
    'They [d] and {booked the tickets|started without us|ordered dessert}.',
    'If you want to {ask a question|open a window|use my phone}, please [b].']],
  ['put-out', 2, 'put out', 'Stop something burning', [], [
    'It took {hours|all night|three days} to [b] the {fire|flames}.',
    'She [d] the {campfire|barbecue|flames} with {water|sand}.',
    'Please [b] your {cigarette|cigar} before you {come in|get on the bus}.']],
  ['take-on-accept', 2, 'take on', 'Accept work or responsibility', [], [
    "She's [n] too much {work|responsibility} {this year|again}.",
    "I can't [b] any more {projects|students|clients} {this month|until June}.",
    'He [d] the {job|role|challenge} without {complaining|asking questions}.']],
  ['take-over', 2, 'take over', 'Get control of something', [], [
    '{@n} will [b] the {project|shop|team} when {I leave|the boss retires|the year ends}.',
    'A {rival|foreign company|large bank} [d] the {business|airline|newspaper} {last year|in 2020}.',
    "Can you [b] the {driving|cooking} for a while? {I'm tired|My back hurts}."]],
  ['blow-up-explode', 2, 'blow up', 'Explode, or destroy with a bomb', [], [
    'The {car|boat|old bridge} [d] {in front of us|seconds later|with a loud bang}.',
    'They had to [b] the {tunnel|old factory|bridge}.',
    'The {gas cooker|engine|battery} nearly [d] {in my face|last night}.']],
  ['break-up', 2, 'break up', 'Separate (a couple or a group)', ['split up'], [
    'Did you hear that Anna and {Ben|Leo|Jack} have [n]?',
    'They [d] {after ten years|just before Christmas|last summer}.',
    'The band [d] {in 1970|after one album|because of money}.']],
  ['come-out', 2, 'come out', 'Be published or become available', [], [
    'Her new {book|album|film} [s] {in March|next week|on Friday}.',
    'The {report|first issue|game} [d] {ten years ago|last month}.',
    'When is the next {season|phone|book} [g]?']],
  ['count-on', 2, 'count on', 'Trust someone to help, or expect something to happen', ['rely on', 'depend on', 'bank on'], [
    'You can always [b] {your family|old friends|me}.',
    "We're [g] {your support|good weather|a quick answer}.",
    'I [d] {his help|an early finish|her support}, but I was disappointed.']],
  ['cut-off', 2, 'cut off', 'Disconnect from a supply or from other places', [], [
    "They [d] the {electricity|water|gas} because {we hadn't paid|of the storm}.",
    'The {snow|flood|storm} has [n] the {village|island|valley} from the outside world.',
    "If you don't pay, the company will [b] your {phone|internet|electricity}."]],
  ['fall-apart', 2, 'fall apart', 'Break into pieces, or fail completely', ['come apart'], [
    'These {shoes|boots|chairs} are [g].',
    'The {cake|old book|box} [d] in my hands.',
    'After {the scandal|the divorce|she left}, everything [d].']],
  ['go-over', 2, 'go over', 'Check something carefully', ['look over', 'run through', 'run over', 'go through'], [
    "Let's [b] the {plan|figures|details} {once more|one last time}.",
    'She [d] the {contract|essay|accounts} {twice|line by line|with a red pen}.',
    'I was [g] my notes when {the exam started|the lights went out|you rang}.']],
  ['move-on', 2, 'move on', 'Leave a subject or situation and start a new one', [], [
    "Let's [b] to the next {question|topic|item}.",
    "It's been a {year|long time} since {the divorce|she left}, and he still hasn't [n].",
    'After {five years|a decade} in the same job, she was ready to [b].']],
  ['shut-down', 2, 'shut down', 'Close permanently, or stop operating', ['close down'], [
    'The {factory|mine|local cinema} [d] {in the nineties|last year}.',
    "They're [g] {two branches|the old power station|the school}.",
    'My {laptop|computer} keeps [g] {for no reason|without warning}.']],
  ['turn-out', 2, 'turn out', 'Be discovered to be true in the end', [], [
    'It [d] that {we were neighbours|he was right|the shop was closed}.',
    'The {stranger|new teacher|caller} [d] to be {my cousin|a famous singer}.',
    "If it [s] that {she lied|you're wrong|it was stolen}, what will you do?"]],
  ['hold-up', 2, 'hold up', 'Delay', [], [
    "Sorry I'm late. I was [n] {in traffic|at work|by the rain}.",
    'The {strike|snow|accident} [d] {the trains|everyone|our flight} for {hours|most of the day}.',
    "I don't want to [b] the {queue|meeting|others}."]],
  ['fall-for-love', 2, 'fall for', 'Begin to love someone', [], [
    'He [d] {her|his dance teacher|the girl in the bakery} {the day they met|immediately}.',
    'I always [b] the wrong {person|type}.',
    "She's [g] {a musician|her best friend|someone at work}."]],
  ['leave-out', 2, 'leave out', 'Not include', ['miss out'], [
    "You've [n] {a word|the date|an important detail} in {your email|the second line}.",
    'She [d] the {garlic|cheese|nuts} because of her {guests|allergy}.',
    "Don't [b] {anyone|your surname|the best part}!"]],
  ['mix-up', 2, 'mix up', 'Confuse one thing or person with another', ['muddle up'], [
    'I always [b] {the twins|their names|left and right}.',
    'The {hospital|airline|hotel} [d] our {files|bags|bookings}.',
    'He keeps [g] {salt and sugar|the two words|the dates}.']],
  ['pass-on', 2, 'pass on', 'Give something, such as a message, to another person', [], [
    'Could you [b] {this message|the news|my thanks} to {@n}?',
    'She [d] {the recipe|her old clothes|the ring} to her {daughter|niece}.',
    "I'm sorry, I forgot to [b] {your message|the information|the invitation}."]],
  ['settle-down', 2, 'settle down', 'Start living a quiet, stable life in one place', [], [
    'They got married and [d] in {a quiet village|Scotland|the suburbs}.',
    "He's {forty|nearly fifty|only twenty}, and he has no plans to [b].",
    'After years of {travelling|touring}, she has finally [n].']],
  ['use-up', 2, 'use up', 'Finish all of something', [], [
    'Who [d] all the {hot water|milk|printer ink}?',
    'We need to [b] these {eggs|tomatoes|bananas} before they go bad.',
    "I've [n] all my {data|savings|energy} already."]],
  ['break-out', 2, 'break out', 'Start suddenly (a war, fire or disease)', [], [
    'A fire [d] in the {kitchen|basement|factory next door} {last night|at midnight}.',
    'War [d] {in 1939|a year later|that summer}.',
    'If {fighting|panic|a fight} [s], {stay inside|call the police}.']],
  ['hold-off-wait', 2, 'hold off', 'Wait before doing something', [], [
    "Let's [b] until {we know more|prices fall|everyone agrees}.",
    'They [d] on {buying a house|the announcement|the decision} until {spring|the new year}.',
    "I'd [b] for {a week|a few days} and see what happens."]],

  // ───────────── Fluent ─────────────
  ['bring-about', 3, 'bring about', 'Cause something to happen', [], [
    'The {internet|new law|war} [d] {huge|lasting|unexpected} changes.',
    'What [d] this sudden {change of heart|improvement|crisis}?',
    'Only {patience|education|cooperation} will [b] real change.']],
  ['carry-out', 3, 'carry out', 'Perform a task, test or plan', [], [
    'Scientists are [g] {tests|research|experiments} in {the Arctic|a new laboratory|deep water}.',
    'The {repairs|safety checks|tests} will be [n] {next week|overnight|by experts}.',
    'He never [d] his {threat|promise|plan}.']],
  ['come-down-with', 3, 'come down with', 'Become ill with', ['go down with'], [
    "I think I'm [g] {a cold|the flu|something}.",
    'Half the {class|office|team} has [n] {a stomach bug|chickenpox|the flu}.',
    'She [d] a fever {the day before the exam|on the first day of the trip}.']],
  ['crack-down-on', 3, 'crack down on', 'Take strong action to stop something', ['clamp down on'], [
    'The police are [g] {speeding|illegal parking|street crime}.',
    'The government has promised to [b] {tax fraud|pollution|online scams}.',
    'The school [d] {bullying|cheating|mobile phones} {last term|this year}.']],
  ['fall-through', 3, 'fall through', 'Fail to happen (a plan or deal)', [], [
    'The {deal|sale|merger} [d] at the last minute.',
    'Our {holiday|business|travel} plans have [n].',
    "If the {loan|contract|agreement} [s], we'll {have to start again|need a plan B}."]],
  ['phase-out', 3, 'phase out', 'Stop using something gradually', [], [
    'The company is [g] {its older models|plastic packaging|cash payments}.',
    '{Petrol cars|Paper tickets|Single-use bags} will be [n] by {2035|the end of the decade}.',
    'They [d] the {old system|tax|old uniform} over {five years|a long period}.']],
  ['rule-out', 3, 'rule out', 'Decide that something is impossible or not the cause', [], [
    'The police have [n] {murder|robbery|arson}.',
    "We can't [b] the possibility of {rain|delays|an error}.",
    'The doctor [d] {anything serious|a fracture|an infection}.']],
  ['step-down', 3, 'step down', 'Leave an important job', ['stand down'], [
    'The {chairman|coach|prime minister} [d] after {the scandal|ten years in charge|a series of defeats}.',
    "She's [g] as {director|captain|editor} {next month|at the end of the year}.",
    'Many people are calling for the {president|minister|manager} to [b].']],
  ['weigh-up', 3, 'weigh up', 'Consider the good and bad sides before deciding', [], [
    'You need to [b] the {pros and cons|risks|options}.',
    'After [g] all the {options|evidence|costs}, we {said no|decided to wait}.',
    'She [d] {the offer|her chances|both sides} carefully before {answering|deciding}.']],
  ['water-down', 3, 'water down', 'Make something weaker', [], [
    'The final {report|law|agreement} had been [n].',
    'They [d] the {proposal|criticism|reforms} to {avoid an argument|please everyone}.',
    'Somebody has [n] this {juice|whisky|soup}!']],
  ['live-up-to', 3, 'live up to', 'Be as good as people expect', [], [
    "The {film|hotel|sequel} didn't [b] {our expectations|the hype|its reputation}.",
    "It's hard to [b] {a famous name|such high standards|a brilliant older brother}.",
    'The {concert|meal|trip} [d] all my expectations.']],
  ['make-up-for', 3, 'make up for', 'Do something good to balance something bad', [], [
    'How can I [b] {being so late|forgetting your birthday|my mistake}?',
    'The {food|view|service} [d] the {tiny room|terrible weather|long drive}.',
    'We drove {all night|fast|without stopping} to [b] lost time.']],
  ['face-up-to', 3, 'face up to', 'Accept something unpleasant and deal with it', [], [
    "It's time to [b] {the facts|your responsibilities|reality}.",
    "He never [d] {his debts|the truth|what he'd done}.",
    "She's finally [g] {the problem|her fears|the fact that it's over}."]],
  ['fend-off', 3, 'fend off', 'Defend yourself against', ['ward off', 'fight off'], [
    'She [d] {her attacker|two dogs|the wasps} with {an umbrella|a rolled-up newspaper|a stick}.',
    'The {company|airline|club} has [n] {a takeover bid|its rivals}.',
    'The minister spent the interview [g] {awkward questions|criticism|accusations}.']],
  ['iron-out', 3, 'iron out', 'Solve the last small problems', ['sort out', 'work out'], [
    'We still have to [b] a few {details|problems|differences}.',
    "Once the {bugs|last details|difficulties} are [n], we'll {launch|sign the contract}.",
    'They met {twice|on Monday|over lunch} to [b] the {final details|last issues}.']],
  ['drag-on', 3, 'drag on', 'Continue for too long', [], [
    'The {meeting|trial|speech} [d] for {hours|what felt like forever}.',
    'These {negotiations|talks|roadworks} could [b] until {next year|the summer}.',
    'The {war|dispute|winter} has [n] longer than anyone expected.']],
  ['opt-out-of', 3, 'opt out of', 'Choose not to take part in', [], [
    'You can [b] {the newsletter|the scheme|data sharing} at any time.',
    'Several {countries|members|schools} have [n] the {agreement|programme|project}.',
    'She [d] the {pension plan|school trip|group chat}.']],
  ['shrug-off', 3, 'shrug off', 'Treat something as unimportant', ['brush off', 'laugh off'], [
    'He [d] the {criticism|injury|defeat} and kept {smiling|training}.',
    "You can't just [b] {a warning like that|their concerns|such a serious mistake}.",
    "She's good at [g] {insults|bad reviews|setbacks}."]],
  ['tone-down', 3, 'tone down', 'Make something less strong or extreme', [], [
    'You should [b] {the language in that email|your criticism|the colours}.',
    'The {editor|director|publisher} asked her to [b] the {violence|jokes|ending}.',
    "He's [n] his {behaviour|opinions|outfits} since {he got married|he started the new job}."]],
  ['zone-out', 3, 'zone out', 'Stop paying attention', ['switch off', 'drift off', 'space out'], [
    'Sorry, I [d] for a {second|minute}. What did you say?',
    'I always [b] during {long meetings|his lectures|the adverts}.',
    'She was [g] in {class|the back row}, {staring out of the window|thinking about lunch}.']],
  ['wrap-up', 3, 'wrap up', 'Finish a meeting or activity', ['wind up', 'finish up', 'finish off'], [
    "Let's [b] the {meeting|discussion|interview}; {it's nearly six|everyone's hungry}.",
    'We [d] the {project|filming|tour} {ahead of schedule|last night}.',
    'Before we [b], {are there any questions|does anyone have anything to add}?']],
  ['blow-over', 3, 'blow over', 'Pass and be forgotten', ['die down'], [
    "Don't worry, the {scandal|argument|fuss} will soon [b].",
    'We waited for the {storm|row|trouble} to [b].',
    'The whole {affair|thing|controversy} [d] {within a week|by the weekend}.']],
  ['dawn-on', 3, 'dawn on', 'Become clear to someone for the first time', [], [
    "It suddenly [d] me that {I'd left the oven on|she was joking|it was Sunday}.",
    'The truth finally [d] {him|the whole family|her}.',
    'When did it [b] you that {something was wrong|he was lying}?']],
  ['mull-over', 3, 'mull over', 'Think carefully about something for a while', ['think over', 'chew over'], [
    'I need {a few days|the weekend|some time} to [b] your {offer|proposal|suggestion}.',
    "She's still [g] {the decision|what to do next|their advice}.",
    'He [d] the {idea|question|problem} on {the train home|a long walk}.']],
  ['bail-out', 3, 'bail out', 'Rescue from money problems', [], [
    'The government [d] the {banks|airline|car industry}.',
    'His parents have [n] {the business|their son} {twice|again}.',
    'Who will [b] the {company|club|theatre} this time?']],
  ['knuckle-down', 3, 'knuckle down', 'Begin to work hard', ['buckle down'], [
    "If you want to {pass|win|get promoted}, you'll have to [b].",
    'She [d] and finished the {essay|report|painting} in {a day|one weekend}.',
    "It's time to [b] and {study|get this done}."]],
  ['make-out', 3, 'make out', 'Manage to see or hear, with difficulty', [], [
    'I could just [b] {a figure|a light|the church tower} in the {fog|distance|darkness}.',
    "Can you [b] what {that sign says|she's saying|he wrote here}?",
    "It was so {dark|noisy|foggy} that I couldn't [b] a thing."]],
  ['get-by', 3, 'get by', 'Manage with just enough money or knowledge', ['scrape by'], [
    'They [b] on {one salary|very little money|his pension}.',
    'I know enough {Italian|Greek|Thai} to [b] {on holiday|in restaurants}.',
    'How does anyone [b] in {London|this city} on {so little|that wage}?']],
  ['get-across', 3, 'get across', 'Communicate an idea successfully', ['put across'], [
    "It's hard to [b] {a joke|your point|complex ideas} in {a second language|an email|thirty seconds}.",
    'She [d] her {message|ideas|concerns} very {clearly|effectively}.',
    'What {point|message|idea} are you trying to [b]?']],
  ['narrow-down', 3, 'narrow down', 'Reduce a number of choices', ['whittle down'], [
    "We've [n] the list to {three|five} {names|candidates|cities}.",
    'Can you [b] {your choices|the options|the search} a bit?',
    'Detectives are [g] their {search|list of suspects}.']],
  ['hold-back', 3, 'hold back', 'Stop yourself from showing a feeling', ['fight back'], [
    "She couldn't [b] her {tears|laughter|anger}.",
    'He [d] a {smile|yawn|laugh} during the {speech|interview|ceremony}.',
    'I was [g] my tears {all through the film|at the airport|as she spoke}.']],
  ['give-away-secret', 3, 'give away', 'Reveal something secret', [], [
    "Don't [b] {the ending|my secret|the surprise}!",
    'His {smile|red face|voice} [d] the {truth|secret} {at once|immediately}.',
    'She nearly [d] the {surprise|answer|plan} {by laughing|at dinner}.']],
  ['take-on-hire', 3, 'take on', 'Employ', [], [
    'The {hotel|bakery|factory} is [g] {extra staff|ten new workers|more drivers} for the {summer|holidays}.',
    'They [d] {two apprentices|a new chef|three trainees} {last month|in May}.',
    "We can't afford to [b] {anyone else|another assistant|more people}."]],
  ['pay-off', 3, 'pay off', 'Bring good results in the end', [], [
    'All that {hard work|practice|training} finally [d].',
    'The risk [d]: {sales doubled|they won the final|she got the job}.',
    'Your {patience|effort|studying} will [b] {in the end|one day}.']],
  ['take-in-understand', 3, 'take in', 'Understand and remember what you hear or read', [], [
    "I read the {page|letter|email} twice, but I didn't [b] a word.",
    'It was hard to [b] {everything she said|so many names|the news}.',
    "He {nodded|smiled}, but he hadn't [n] {anything|a single word}."]],
  ['take-in-trick', 3, 'take in', 'Trick someone into believing something', [], [
    "Don't be [n] by {his charm|her promises|that advert}.",
    'The {email|website|salesman} [d] {thousands of people|my uncle|even the experts}.',
    'I was completely [n] by {the fake letter|her story|his accent}.']],
  ['fall-for-trick', 3, 'fall for', 'Be tricked by something', [], [
    "I can't believe you [d] that {old trick|story|excuse}!",
    "Don't [b] {his lies|that email|their special offer}.",
    'Thousands of people have [n] this {scam|hoax}.']],
  ['catch-on', 3, 'catch on', 'Become popular', ['take off'], [
    'The {idea|game|fashion} never really [d] in {Britain|the south|big cities}.',
    "I don't think {this haircut|that slogan|pineapple tea} will [b].",
    'The {dance|app|trend} is [g] {fast|everywhere|among teenagers}.']],
  ['back-down', 3, 'back down', 'Stop demanding something, or admit you were wrong', ['climb down', 'give in'], [
    'Neither side {wanted|was willing} to [b].',
    'The {manager|airline|council} [d] after {the protests|hundreds of complaints}.',
    "She never [s] {in an argument|when she's sure she's right}."]],
  ['let-off', 3, 'let off', 'Give someone little or no punishment', [], [
    'The {judge|referee|teacher} [d] {both of them|the boys|the young man} with a warning.',
    'He was [n] with {a small fine|a warning} because {it was his first offence|he apologised}.',
    "The police won't [b] {drivers like that|anyone} this time."]],
  ['hold-off-rain', 3, 'hold off', 'Not start yet (rain or a storm)', [], [
    'Luckily, the {rain|storm|snow} [d] until {the evening|we got home|the match was over}.',
    'I hope the rain [s] {for the wedding|until we finish|long enough for a picnic}.',
    'If the {storm|rain} [s], we can {eat outside|finish painting}.']],
];

if (typeof module !== 'undefined') module.exports = { PHRASAL_BANK: PHRASAL_BANK, PHRASAL_NAMES: PHRASAL_NAMES };
