/* K Math book data, built from K Math - Lesson Map.md and K Math - Adult Scripts.md by tools/build_book.py.
   Do not edit by hand: change the map or the scripts, then run the tool.
   Every unit, week and lesson in the book; Unit 1 carries full scripts. Each script line is split into
   parts: do (the adult), say (a line to the child) and answer (the answer to expect). */
const K_BOOK = {
 "units": [
  {"number": 1, "title": "Numbers to 10", "pages": "Guide pp. 11–64", "checkpoint": {"pages": "Guide p. 64", "text": "Most children at this point can see most amounts from 0 to 10 on a ten-frame without counting, though 7 and 8 are often still hard. They can read most numerals from 0 to 10, tell what a nickel and some pennies are worth up to 10 cents with a reminder, and find the pairs that make 10, using blocks if they need to. She doesn't need to master all of this before Unit 2, which keeps practicing these numbers."}, "weeks": [
   {"number": 1, "title": "Numbers 1-4", "pages": "Guide pp. 12–23", "extras": "Point out numbers when she sees them around her, on signs, doors, clocks and price tags. Picture book: _Where's the Pair?_ by Britta Teckentrup.", "lessons": [
    {"id": "1.1", "title": "Number 1", "parts": [
     {"id": "1.1a", "title": "Introduce 1", "kind": "activity", "format": "screen", "guide": "Guide p. 14", "purpose": "One is a single thing, wherever it goes.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the toy."}, {"say": "Look, here is one toy."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you move the toy somewhere new?"}, {"do": "She drags it."}, {"say": "How many toys are there now?"}, {"answer": "One."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up one finger? Point to your nose. How many noses do you have?"}, {"answer": "One."}, {"say": "How many mouths?"}, {"answer": "One."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you clap one time? Can you stand on one foot?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a different toy."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she says \"one\" without counting. Moving the toy doesn't change how many there are."}]}
     ]},
     {"id": "1.1b", "title": "Find Groups of 1", "kind": "activity", "format": "screen", "guide": "Guide p. 14", "purpose": "Finding things there's only one of.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Let's look for something there's only one of. Can you find it?"}, {"do": "She taps it."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many are there?"}, {"answer": "One."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then walk through your home together."}, {"say": "What can we find that there's only one of?"}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she doesn't need to count. One is something she can see right away."}]}
     ]},
     {"id": "1.1c", "title": "Write 1", "kind": "workbook", "format": "screen", "guide": "Guide p. 15", "workbook": "Workbook p. 1", "purpose": "Writing 1, and finding the number 1 in real life.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write one. Start at the top and go straight down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the ones. Start at the dot, and say the number each time you trace it."}, {"do": "She traces each 1, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "These are things you might see outside. Each one has a one on it. Can you find the ones and draw a circle around them?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Talk about each picture as she finds the 1: a road sign, a door, a price tag, a clock and a newspaper."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the dot shows where to start. If she starts somewhere else, it glows softly, and she can keep going or try again."}]}
     ]}
    ]},
    {"id": "1.2", "title": "Number 2", "parts": [
     {"id": "1.2a", "title": "Introduce 2", "kind": "activity", "format": "screen", "guide": "Guide p. 16", "purpose": "Two things together make a pair.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the shoes."}, {"say": "Here is one shoe, and here is one more shoe."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you put them together?"}, {"do": "She drags them side by side."}, {"say": "How many shoes?"}, {"answer": "Two."}, {"say": "Two shoes that go together are called a pair."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up two fingers? What else do you have two of?"}, {"answer": "Hands, arms, legs, eyes, ears or feet."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you hop two times? Can you pat your head two times?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she sees two at a glance, without counting."}]}
     ]},
     {"id": "1.2b", "title": "Find Pairs", "kind": "activity", "format": "screen", "guide": "Guide pp. 16–17", "purpose": "Finding pairs, groups of two.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a pair here? Two things that go together."}, {"do": "She taps them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many are in a pair?"}, {"answer": "Two."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then walk through your home together and look for real pairs, like socks, gloves, earrings or chopsticks."}], "n": 5}
     ]},
     {"id": "1.2c", "title": "Write 2 and Find Pairs", "kind": "workbook", "format": "screen", "guide": "Guide p. 17", "workbook": "Workbook p. 2", "purpose": "Writing 2, and finding pairs.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write two. Start near the top, curve around, and slide straight across the bottom."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the twos. Start at the dot, and say the number each time."}, {"do": "She traces each 2, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Some of these clothes come in pairs. Can you draw a circle around each pair?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "one sock, one glove and the hat aren't pairs. Two that match make a pair."}]}
     ]}
    ]},
    {"id": "1.3", "title": "Number 3", "parts": [
     {"id": "1.3a", "title": "Hidden Counters", "kind": "warm-up", "format": "screen", "guide": "Guide p. 18", "purpose": "Seeing small amounts at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "I'm hiding some blocks under the paper. Take a quick look."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks did you see?"}, {"answer": "Two."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one or two blocks, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the quick look helps her see the amount instead of counting. **Peek length** makes it longer or shorter."}]}
     ]},
     {"id": "1.3b", "title": "Introduce 3", "kind": "activity", "format": "screen", "guide": "Guide p. 19", "purpose": "Seeing three at a glance, in any arrangement.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the blocks."}, {"say": "Here are three blocks."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you move them into a new shape?"}, {"do": "She drags them."}, {"say": "How many blocks now?"}, {"answer": "Three."}, {"do": "Do this a few times."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up three fingers? Can you do three jumping jacks? Tap the table three times."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "three starts with the th sound, which is hard for many young children. If she says it another way, show her how your tongue peeks out between your teeth, and keep it light."}]}
     ]},
     {"id": "1.3c", "title": "Collect Groups of 3", "kind": "activity", "format": "screen", "guide": "Guide pp. 19–20", "purpose": "Finding and making groups of three.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's collect things at the park, in groups of three."}, {"do": "Point to the bag."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you put three acorns in the bag?"}, {"do": "She drags them in."}, {"say": "Now three leaves."}, {"do": "Then three pinecones and three sticks."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Empty the bag**."}, {"say": "Let's sort them into groups of three."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How many acorns?"}, {"answer": "Three."}, {"do": "Ask about each kind."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "If you can, take a walk outside with a small bag and collect real groups of three. Indoors, use buttons, pompoms or beads."}], "n": 6}
     ]},
     {"id": "1.3d", "title": "Make a Collage", "kind": "activity", "format": "screen", "guide": "Guide p. 20", "optional": true, "purpose": "Showing groups of three in a picture.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's make a picture with your groups of three."}, {"do": "Point to the paper."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She drags each thing onto the paper, where it stays."}, {"say": "Can you put three leaves together?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many leaves did you put on?"}, {"answer": "Three."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If you collected real things, glue them onto paper together."}], "n": 5}
     ]},
     {"id": "1.3e", "title": "Write 3 and Match Quantities", "kind": "workbook", "format": "screen", "guide": "Guide p. 20", "workbook": "Workbook p. 3", "purpose": "Writing 3, and matching groups to numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write three. Start at the top, curve around, and curve around again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the threes. Start at the dot, and say the number each time."}, {"do": "She traces each 3, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many apples are in each group? Draw a line to its number."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "1.4", "title": "Number 4", "parts": [
     {"id": "1.4a", "title": "Fast Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 21", "purpose": "Seeing small amounts at a glance.", "lines": [
      {"kind": "step", "parts": [{"do": "Put your hand behind your back."}, {"say": "Watch my fingers. Ready?"}, {"do": "Show two fingers for a second, then hide them again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many fingers did you see?"}, {"answer": "Two."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with one and three fingers, in random order."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she sees the amount without counting. If she counts, show the fingers again a little longer."}]}
     ]},
     {"id": "1.4b", "title": "Introduce the Number 4", "kind": "activity", "format": "screen", "guide": "Guide pp. 21–22", "purpose": "Four is two pairs.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the blocks."}, {"say": "Here are four blocks. Four is two pairs."}, {"do": "Point to each pair."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you move them into a new shape?"}, {"do": "She drags them."}, {"say": "How many blocks now?"}, {"answer": "Four."}, {"do": "Do this a few times."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up four fingers? Can you turn around four times? Stomp four times."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Point to the dog."}, {"say": "Look at the dog's legs. Can you find a pair?"}, {"do": "She taps a leg, and its pair lights up."}, {"say": "How many pairs?"}, {"answer": "Two."}, {"say": "How many legs?"}, {"answer": "Four."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "seeing four as two and two helps her know it without counting."}]}
     ]},
     {"id": "1.4c", "title": "Fold Paper into 4 Rectangles", "kind": "activity", "format": "screen", "guide": "Guide p. 22", "purpose": "Four, made of two pairs.", "lines": [
      {"kind": "step", "parts": [{"say": "Watch the paper."}, {"do": "Tap **Fold**. It folds in half one way, then the other way, and opens again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many rectangles do you see?"}, {"answer": "Four."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you split them into two pairs?"}, {"do": "She taps two rectangles, and they turn the same color. Then the other two."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Again**."}, {"say": "Can you make two pairs a different way?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "If you have paper nearby, fold one together the same way."}], "n": 6}
     ]},
     {"id": "1.4d", "title": "Write 4 and Draw Groups of 4 Objects", "kind": "workbook", "format": "screen", "guide": "Guide p. 22", "workbook": "Workbook p. 4", "purpose": "Writing 4, and drawing groups of four.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write four. Start at the top, go down, and go across. Then lift your pencil, go back to the top, and go straight down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the fours. Start at the dot, and say the number each time."}, {"do": "She traces each 4, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw four balls in each box? Trace the dashed ones in the first box."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "her balls don't need to be round or neat. Four in each box is what matters."}]}
     ]}
    ]}
   ]},
   {"number": 2, "title": "Numbers 0 and 5", "pages": "Guide pp. 24–38", "extras": "When she finishes a snack, ask how many are left. Picture book: _Zero Is the Leaves on the Tree_ by Betsy Franco.", "lessons": [
    {"id": "2.1", "title": "Number 5", "parts": [
     {"id": "2.1a", "title": "Fast Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 26", "purpose": "Seeing small amounts at a glance.", "lines": [
      {"kind": "step", "parts": [{"do": "Put your hand behind your back."}, {"say": "Watch my fingers. Ready?"}, {"do": "Show three fingers for a second, then hide them again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many fingers did you see?"}, {"answer": "Three."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with one, two and four fingers, in random order."}], "n": 3}
     ]},
     {"id": "2.1b", "title": "Introduce 5", "kind": "activity", "format": "screen", "guide": "Guide pp. 26–27", "purpose": "Five is four and one more.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the five blocks in a line."}, {"say": "Here are five blocks."}, {"do": "Slide the last block a little away from the others."}, {"say": "See? Four, and one more."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick a new shape under **Arrangement**."}, {"say": "Can you find four and one more?"}, {"do": "She points to the four, then the one."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many blocks?"}, {"answer": "Five."}, {"do": "Try the other shapes."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you hold up five fingers? Four fingers, and your thumb."}, {"do": "Then five toes, five steps and five claps."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "finding four and one more lets her know five without counting."}]}
     ]},
     {"id": "2.1c", "title": "Find Combinations That Make 5", "kind": "activity", "format": "screen", "guide": "Guide pp. 27–28", "purpose": "The pairs of numbers that make 5.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the ten-frame."}, {"say": "This is a ten-frame. Blocks go in from the left, one box at a time."}, {"do": "Point to the paper."}, {"say": "Today we only use the first five boxes."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Here are four light blocks. How many dark blocks do we need to make five?"}, {"answer": "One."}, {"do": "She taps to add them."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two, one and three light blocks."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she isn't sure, she can add dark blocks until the five boxes are full, then say how many she added."}]}
     ]},
     {"id": "2.1d", "title": "Write 5 and Match Fingers", "kind": "workbook", "format": "screen", "guide": "Guide p. 28", "workbook": "Workbook p. 5", "purpose": "Writing 5, and matching fingers to numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write five. Start at the top, go down, and curve around. Then lift your pencil, go back to the top, and go across."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the fives. Start at the dot, and say the number each time."}, {"do": "She traces each 5, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many fingers is each hand showing? Draw a line to its number."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "2.2", "title": "Number 0", "parts": [
     {"id": "2.2a", "title": "Hidden Counters", "kind": "warm-up", "format": "screen", "guide": "Guide p. 29", "purpose": "Seeing small amounts at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "I'm hiding some blocks under the paper. Take a quick look."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks did you see?"}, {"answer": "Three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one, two, four and five, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "for five, she may see four and one more."}]}
     ]},
     {"id": "2.2b", "title": "Introduce 0", "kind": "activity", "format": "screen", "guide": "Guide pp. 29–30", "purpose": "Zero means none.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the empty dish."}, {"say": "How many blocks are in the dish?"}, {"answer": "None."}], "n": 1},
      {"kind": "step", "parts": [{"say": "When there aren't any, we call that zero."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She can tip the dish."}, {"say": "Still zero!"}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you show me zero fingers? Can you clap zero times? Can you hop zero times?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "zero is easiest to understand as a game. Keep it silly."}]}
     ]},
     {"id": "2.2c", "title": "Find Combinations That Make 5", "kind": "activity", "format": "screen", "guide": "Guide pp. 30–31", "purpose": "The pairs of numbers that make 5, including 0 and 5.", "lines": [
      {"kind": "step", "parts": [{"say": "Here are three light blocks. How many dark blocks do we need to make five?"}, {"answer": "Two."}, {"do": "She taps to add them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five light blocks."}, {"say": "How many more do we need?"}, {"answer": "Zero."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two, four, zero and one light blocks."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]},
     {"id": "2.2d", "title": "Write 0 and Match Counters", "kind": "workbook", "format": "screen", "guide": "Guide p. 31", "workbook": "Workbook p. 6", "purpose": "Writing 0, and matching groups to numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write zero. Start at the top and curve all the way around, back to where you started."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the zeros. Start at the dot, and say the number each time."}, {"do": "She traces each 0, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many leaves are in each box? Draw a line to its number."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the empty box goes with zero."}]}
     ]}
    ]},
    {"id": "2.3", "title": "Pennies", "parts": [
     {"id": "2.3a", "title": "Fingers Up and Fingers Down", "kind": "warm-up", "format": "card", "guide": "Guide p. 32", "purpose": "The numbers that make 5, on one hand.", "lines": [
      {"kind": "step", "parts": [{"do": "Hold up one hand with four fingers up, your palm facing you."}, {"say": "How many fingers are up?"}, {"answer": "Four."}, {"say": "How many are down?"}, {"answer": "One."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do the same with zero, one, two, three and five fingers up, in random order."}], "n": 2},
      {"kind": "watch", "parts": [{"do": "up and down always make five, because one hand has five fingers."}]}
     ]},
     {"id": "2.3b", "title": "Introduce Pennies", "kind": "activity", "format": "screen", "guide": "Guide p. 33", "purpose": "A penny is worth one cent, and how to write cents.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the penny."}, {"say": "This is a penny. A penny is worth one cent."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for three pennies."}, {"say": "How many pennies?"}, {"answer": "Three."}, {"say": "So they're worth three cents."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Write**, and the card says 3¢."}, {"say": "This little mark means cents."}, {"do": "She can trace it with her finger."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one, two, four and five pennies, and write a card for each. These are her cents cards."}], "n": 5}
     ]},
     {"id": "2.3c", "title": "Pretend Store with Pennies", "kind": "activity", "format": "screen", "guide": "Guide pp. 33–34", "purpose": "Paying with pennies, and the pairs that make 5.", "lines": [
      {"kind": "step", "parts": [{"say": "Welcome to the store! Each toy has a card that says how much it costs."}, {"do": "Point to each card."}], "n": 1},
      {"kind": "step", "parts": [{"say": "You have five pennies. What would you like to buy?"}, {"do": "She taps a toy."}], "n": 2},
      {"kind": "step", "parts": [{"say": "That costs two cents. Can you put two pennies on the counter?"}, {"do": "She drags them."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many pennies do you have left?"}, {"answer": "Three."}, {"say": "What else could you buy?"}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Give back** to put the toys and pennies back and shop again."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "two cents spent and three left is another way to make five."}]}
     ]},
     {"id": "2.3d", "title": "Draw Counters", "kind": "workbook", "format": "screen", "guide": "Guide p. 34", "workbook": "Workbook p. 7", "purpose": "Reviewing 0 to 4, and drawing amounts.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace zero, one, two, three and four. Say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw circles to show each number? Trace the dashed circles in the first box."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the box for zero stays empty."}]}
     ]}
    ]},
    {"id": "2.4", "title": "Nickels", "parts": [
     {"id": "2.4a", "title": "Five-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 35", "purpose": "Seeing amounts to 5 at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "Take a quick look."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks did you see?"}, {"answer": "Five."}, {"say": "How did you know?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one to four blocks, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she may see five as four and one more."}]}
     ]},
     {"id": "2.4b", "title": "Introduce Nickels", "kind": "activity", "format": "screen", "guide": "Guide p. 36", "purpose": "A nickel is worth five cents, the same as five pennies.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to one penny."}, {"say": "How much is a penny worth?"}, {"answer": "One cent."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the five pennies."}, {"say": "How much are five pennies worth?"}, {"answer": "Five cents."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to the nickel."}, {"say": "This is a nickel. A nickel is worth five cents, just like five pennies."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "a nickel is bigger than a penny but worth five pennies, which surprises many children."}]}
     ]},
     {"id": "2.4c", "title": "Match Coins and Written Numerals", "kind": "activity", "format": "screen", "guide": "Guide pp. 36–37", "purpose": "Matching pennies to written amounts, and two ways to pay 5 cents.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cents cards on the counter."}, {"say": "Can you put the right pennies by each card?"}, {"do": "She drags pennies to each card."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "At 5¢:"}, {"say": "Can you pay five cents another way?"}, {"answer": "With the nickel."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Play store**. She has five pennies and a nickel to buy toys with."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Give back** to shop again."}], "n": 5}
     ]},
     {"id": "2.4d", "title": "How Many?", "kind": "workbook", "format": "screen", "guide": "Guide p. 37", "workbook": "Workbook p. 8", "purpose": "Reviewing 1 to 5, and writing numbers on her own.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many hens are there? Write the number in the box."}, {"do": "Then the horses, pigs and ducks."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If a number comes out backward, erase it, look at the traced row together, and try again. If it's still hard, tap **Faint number** so she can trace it."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "this is the first time she writes numbers on her own. If writing is too much today, she can say each answer and place a card with **Number cards**."}]}
     ]}
    ]}
   ]},
   {"number": 3, "title": "Numbers 6-9", "pages": "Guide pp. 39–52", "extras": "Look for 5 and some more around the house, such as six shirts folded as five and one more. Picture book: _Ten Black Dots_ by Donald Crews.", "lessons": [
    {"id": "3.1", "title": "Number 6", "parts": [
     {"id": "3.1a", "title": "Ten-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 41", "purpose": "Seeing amounts to 5 on the ten-frame at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "Take a quick look."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks did you see?"}, {"answer": "Three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for zero, one, two, four and five, in random order."}], "n": 4}
     ]},
     {"id": "3.1b", "title": "Count to 6", "kind": "activity", "format": "screen", "guide": "Guide pp. 41–42", "purpose": "Counting to six, one number for each thing.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Scattered under **Show**."}, {"say": "Watch me count."}, {"do": "Touch each block slowly as you count."}, {"say": "One, two, three, four, five, six. Six blocks."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you count them."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Count out."}, {"say": "Can you put six blocks on the mat?"}, {"do": "She drags them from the tray. Check with **Count with me**."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you clap six times?"}], "n": 5},
      {"kind": "step", "parts": [{"do": "Pick Egg carton."}, {"say": "How many cups are in one row?"}, {"answer": "Six."}, {"do": "Check with **Count with me**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "one number for each block. If she skips one or counts one twice, count again together, slowly."}]}
     ]},
     {"id": "3.1c", "title": "6 as \"5 and 1 More\"", "kind": "activity", "format": "screen", "guide": "Guide pp. 42–43", "purpose": "Seeing 6 as 5 and 1 more.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Group of five under **Show**."}, {"say": "Here are six blocks. Can you push five together?"}, {"do": "She drags them."}, {"say": "Five, and one more. That's six."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Ten-frame."}, {"say": "Can you put six blocks on the frame?"}, {"do": "She taps to fill it."}, {"say": "Show me the five. And one more."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up five fingers on one hand and one on the other? Five and one more."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Pennies."}, {"say": "Here are six pennies. Let's trade five of them for a nickel."}, {"do": "Tap **Trade**."}, {"say": "The nickel is five cents, and one more penny makes six cents."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the thick line on the ten-frame shows where the five ends."}]}
     ]},
     {"id": "3.1d", "title": "Write 6 and Find Groups of 6", "kind": "workbook", "format": "screen", "guide": "Guide p. 43", "workbook": "Workbook p. 9", "purpose": "Writing 6, and seeing 6 as 5 and 1 more.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write six. Start at the top, curve down, and curl around into a little loop."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the sixes. Start at the dot, and say the number each time."}, {"do": "She traces each 6, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Draw a circle around every frame with six acorns. Put an X on the others. The first two show you how."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "six is a full row of five and one more."}]}
     ]}
    ]},
    {"id": "3.2", "title": "Number 7", "parts": [
     {"id": "3.2a", "title": "Fast Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 44", "purpose": "Seeing amounts to 6 at a glance.", "lines": [
      {"kind": "step", "parts": [{"do": "Put your hands behind your back."}, {"say": "Watch my fingers. Ready?"}, {"do": "Show two fingers for a second, then hide them again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many fingers did you see?"}, {"answer": "Two."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with zero to six fingers, in random order. Show six as a whole hand and one finger."}], "n": 3}
     ]},
     {"id": "3.2b", "title": "Count to 7", "kind": "activity", "format": "screen", "guide": "Guide pp. 44–45", "purpose": "Counting to seven, keeping track of what's counted.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Scattered under **Show**."}, {"say": "Can you count these blocks?"}, {"do": "If she loses track, she can drag each block to one side as she counts it."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Count out."}, {"say": "Can you put seven blocks on the mat?"}, {"do": "Check with **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you hop seven times?"}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Calendar."}, {"say": "A week has seven days. Let's count them."}, {"do": "Check with **Count with me**."}], "n": 5}
     ]},
     {"id": "3.2c", "title": "7 as \"5 and 2 More\"", "kind": "activity", "format": "screen", "guide": "Guide pp. 45–46", "purpose": "Seeing 7 as 5 and 2 more.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Group of five under **Show**."}, {"say": "Here are seven blocks. Can you push five together?"}, {"do": "She drags them."}, {"say": "Five, and two more. That's seven."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Ten-frame."}, {"say": "Can you put seven blocks on the frame?"}, {"do": "She taps to fill it."}, {"say": "Show me the five. And the other two."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up seven fingers?"}, {"do": "Five and two is the easiest way to see, and four and three is right too."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Pennies."}, {"say": "Here are seven pennies. Let's trade five for a nickel."}, {"do": "Tap **Trade**."}, {"say": "Five cents, and two more makes seven cents."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "children first count all seven, then count on from five, and later just see seven. Any of these is fine for now."}]}
     ]},
     {"id": "3.2d", "title": "Write 7 and Draw Quantities", "kind": "workbook", "format": "screen", "guide": "Guide p. 46", "workbook": "Workbook p. 10", "purpose": "Writing 7, and drawing amounts on the ten-frame.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write seven. Go straight across the top, then slant down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the sevens. Start at the dot, and say the number each time."}, {"do": "She traces each 7, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw circles in each frame to show its number? Start at the left. The first one shows you how."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "circles go in from the left without skipping a box, like blocks on the ten-frame."}]}
     ]}
    ]},
    {"id": "3.3", "title": "Number 8", "parts": [
     {"id": "3.3a", "title": "Ten-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 47", "purpose": "Seeing amounts to 7 on the ten-frame at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "Take a quick look."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks did you see?"}, {"answer": "Five."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for zero to seven, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "for six and seven, look for five and some more."}]}
     ]},
     {"id": "3.3b", "title": "Count to 8", "kind": "activity", "format": "screen", "guide": "Guide pp. 47–48", "purpose": "Counting to eight.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Scattered under **Show**."}, {"say": "Can you count these blocks?"}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Count out."}, {"say": "Can you put eight blocks on the mat?"}, {"do": "Check with **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you tap the table eight times?"}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Stop sign."}, {"say": "A stop sign has eight sides. Let's count them."}, {"do": "Check with **Count with me**."}], "n": 5}
     ]},
     {"id": "3.3c", "title": "8 as \"5 and 3 More\"", "kind": "activity", "format": "screen", "guide": "Guide pp. 48–49", "purpose": "Seeing 8 as 5 and 3 more.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Group of five under **Show**."}, {"say": "Here are eight blocks. Can you push five together?"}, {"do": "She drags them."}, {"say": "Five, and three more. That's eight."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Ten-frame."}, {"say": "Can you put eight blocks on the frame?"}, {"do": "She taps to fill it."}, {"say": "Show me the five. And the other three."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up eight fingers? Five and three more."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Pennies."}, {"say": "Here are eight pennies. Let's trade five for a nickel."}, {"do": "Tap **Trade**."}, {"say": "Five cents, and three more makes eight cents."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5}
     ]},
     {"id": "3.3d", "title": "Write 8 and Recognize Groups of 8", "kind": "workbook", "format": "screen", "guide": "Guide p. 49", "workbook": "Workbook p. 11", "purpose": "Writing 8, and finding 8 on two hands.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write eight. Start at the top right, curve over and down like an S, then slant back up to where you started."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the eights. Start at the dot, and say the number each time."}, {"do": "She traces each 8, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you hold up eight fingers? Which pairs of hands show eight? Draw a circle around them, and put an X on the others."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "3.4", "title": "Number 9", "parts": [
     {"id": "3.4a", "title": "Read Numbers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 50", "purpose": "Reading the numerals 0 to 8.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. A number writes itself on the paper."}, {"say": "What number is this?"}, {"answer": "Six."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for zero to eight, in random order."}], "n": 3}
     ]},
     {"id": "3.4b", "title": "Count to 9", "kind": "activity", "format": "screen", "guide": "Guide p. 50", "purpose": "Counting to nine.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Scattered under **Show**."}, {"say": "Can you count these blocks?"}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Count out."}, {"say": "Can you put nine blocks on the mat?"}, {"do": "Check with **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you stomp nine times?"}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Tic-tac-toe."}, {"say": "How many boxes are in this grid?"}, {"answer": "Nine."}, {"do": "Check with **Count with me**."}], "n": 5}
     ]},
     {"id": "3.4c", "title": "9 as \"5 and 4 More\"", "kind": "activity", "format": "screen", "guide": "Guide p. 51", "purpose": "Seeing 9 as 5 and 4 more.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Group of five under **Show**."}, {"say": "Here are nine blocks. Can you push five together?"}, {"do": "She drags them."}, {"say": "Five, and four more. That's nine."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Ten-frame."}, {"say": "Can you put nine blocks on the frame?"}, {"do": "She taps to fill it."}, {"say": "Show me the five. And the other four."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up nine fingers? Five and four more."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Pennies."}, {"say": "Here are nine pennies. Let's trade five for a nickel."}, {"do": "Tap **Trade**."}, {"say": "Five cents, and four more makes nine cents."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "on the ten-frame, nine is one empty box away from full."}]}
     ]},
     {"id": "3.4d", "title": "Write 9 and Identify Quantities", "kind": "workbook", "format": "screen", "guide": "Guide p. 51", "workbook": "Workbook p. 12", "purpose": "Writing 9, and matching ten-frames to numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write nine. Start at the top right, curve around a little circle, then go straight down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the nines. Start at the dot, and say the number each time."}, {"do": "She traces each 9, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many blocks are on each frame? Draw a line to its number. The first one shows you how."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 4, "title": "Combinations That Make 10", "pages": "Guide pp. 53–63", "extras": "Give her a snack of ten small pieces in two rows of five, and ask how many are left as she eats. Picture book: _Lyle Walks the Dogs_ by Bernard Waber.", "lessons": [
    {"id": "4.1", "title": "Number 10", "parts": [
     {"id": "4.1a", "title": "Fingers Up and Fingers Down", "kind": "warm-up", "format": "card", "guide": "Guide p. 54", "purpose": "The numbers that make 5, on one hand.", "lines": [
      {"kind": "step", "parts": [{"do": "Hold up one hand with three fingers up, your palm facing you."}, {"say": "How many fingers are up?"}, {"answer": "Three."}, {"say": "How many are down?"}, {"answer": "Two."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do the same with zero to five fingers up, in random order."}], "n": 2}
     ]},
     {"id": "4.1b", "title": "Count to 10", "kind": "activity", "format": "screen", "guide": "Guide pp. 54–55", "purpose": "Counting to ten.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Scattered under **Show**."}, {"say": "Can you count these blocks?"}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Count out."}, {"say": "Can you put ten blocks on the mat?"}, {"do": "Check with **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you clap ten times?"}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Crab."}, {"say": "This crab needs ten legs, five on each side. Can you give it legs?"}, {"do": "She taps each side to add a leg. Check with **Count with me**."}], "n": 5}
     ]},
     {"id": "4.1c", "title": "10 as \"5 and 5 More\"", "kind": "activity", "format": "screen", "guide": "Guide pp. 55–56", "purpose": "Seeing 10 as 5 and 5 more.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Group of five under **Show**."}, {"say": "Here are ten blocks. Can you make two groups of five?"}, {"do": "She drags them."}, {"say": "Five, and five more. That's ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Ten-frame."}, {"say": "Can you fill the frame?"}, {"do": "She taps to fill it."}, {"say": "Show me each five."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you hold up ten fingers? Five on each hand."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Pennies."}, {"say": "Here are ten pennies. Let's trade five for a nickel."}, {"do": "Tap **Trade**, then **Trade** again."}, {"say": "Two nickels. Five cents and five more cents make ten cents."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she's curious, a dime is also worth ten cents. The book waits to teach it."}]}
     ]},
     {"id": "4.1d", "title": "Write 10 and Put Numbers in Order", "kind": "workbook", "format": "screen", "guide": "Guide p. 56", "workbook": "Workbook p. 13", "purpose": "Writing 10, and putting numbers in order.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me**."}, {"say": "This is how we write ten. Write a one, then write a zero next to it."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now you trace the tens. Start at the dot, and say the number each time."}, {"do": "She traces each 10, saying its name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you connect the dots, from one to ten? Say each number as you get to it."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "4.2", "title": "Combinations That Make 10", "parts": [
     {"id": "4.2a", "title": "Hidden Counters", "kind": "warm-up", "format": "screen", "guide": "Guide p. 57", "purpose": "The pairs of numbers that make 5.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the open hand."}, {"say": "Here are five blocks."}, {"do": "Tap **Hide**. The blocks split between two hands, and one hand opens."}], "n": 1},
      {"kind": "step", "parts": [{"say": "This hand has three. How many are in the other hand?"}, {"answer": "Two."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the closed hand to open it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one, two, four, five and zero in the open hand."}], "n": 4}
     ]},
     {"id": "4.2b", "title": "Hidden Counters on the Ten-Frame", "kind": "activity", "format": "screen", "guide": "Guide pp. 57–58", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you fill the frame with ten blocks?"}, {"do": "She taps to fill it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "The card slides over the last two blocks."}, {"say": "How many blocks can you see?"}, {"answer": "Eight."}, {"say": "How many are under the card?"}, {"answer": "Two."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the card covering one, three, five, four and zero blocks."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "eight as five and three more, so two boxes are left."}]}
     ]},
     {"id": "4.2c", "title": "Hidden Counters", "kind": "workbook", "format": "screen", "guide": "Guide p. 58", "workbook": "Workbook p. 14", "purpose": "Reviewing 1 to 5, and finding the hidden part of 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each frame has ten pompoms, and some are hiding under a card. How many are hiding? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "4.3", "title": "Number Pairs That Make 10", "parts": [
     {"id": "4.3a", "title": "Write Numbers 0-10", "kind": "warm-up", "format": "screen", "guide": "Guide p. 59", "purpose": "Writing the numbers 0 to 10, and making number cards.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. A zero writes itself on your card."}, {"say": "Can you write zero on your card?"}, {"do": "She writes it on the lines."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one through ten, in order. Her cards stack up. These are her number cards for the next activities."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If that's too much writing, she can trace your card with her finger, or tap **Faint number** for a number to trace."}], "n": 3}
     ]},
     {"id": "4.3b", "title": "Find Pairs That Make 10", "kind": "activity", "format": "screen", "guide": "Guide p. 60", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the eight card."}, {"say": "Can you put eight light blocks on the frame?"}, {"do": "She taps to fill it."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many dark blocks fill the rest?"}, {"answer": "Two."}, {"do": "She taps to add them."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you find the card that goes with eight?"}, {"do": "She taps the two card, and the pair moves aside."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for another card, or pick one under **Card**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "for a small number, she can look at the empty boxes as five and some more."}]}
     ]},
     {"id": "4.3c", "title": "Combinations That Make 10", "kind": "workbook", "format": "screen", "guide": "Guide p. 60", "workbook": "Workbook p. 15", "purpose": "Reviewing 1 to 5, and the pairs that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each frame needs ten buttons. How many dark buttons does it have? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "4.4", "title": "Make 10 Memory Game", "parts": [
     {"id": "4.4a", "title": "Read Written Numbers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 61", "purpose": "Reading the numerals 0 to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Turn over a card. What number is it?"}, {"do": "She taps a card to turn it over."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She turns over each card in turn and says its number."}], "n": 3}
     ]},
     {"id": "4.4b", "title": "Make 10 Memory Game", "kind": "activity", "format": "screen", "guide": "Guide pp. 61–62", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play memory. We're looking for two cards that make ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over two cards."}, {"say": "Do they make ten?"}, {"do": "If they do, she keeps them. If not, they turn back over."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until all the pairs are found."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When she turns over one card, ask:"}, {"say": "You have seven. What card do you need?"}, {"answer": "Three."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the ten-frame below the cards is there whenever she needs it."}]}
     ]},
     {"id": "4.4c", "title": "Match Combinations That Make 10", "kind": "workbook", "format": "screen", "guide": "Guide p. 62", "workbook": "Workbook p. 16", "purpose": "Reviewing 6 to 10, and the pairs that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Draw a line between two numbers that make ten. The first one shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]}
   ]}
  ]},
  {"number": 2, "title": "Shapes", "pages": "Guide pp. 65–116", "checkpoint": {"pages": "Guide p. 116", "text": "By now most children can sort things by color, size or kind; know circles, triangles, rectangles and squares and describe them with words like straight, curved, sides and angles; fit simple shapes into bigger designs, lining up pattern block edges without gaps, though spatial skills vary widely at this age; make symmetric designs of 6 to 10 pattern blocks; and know the words left and right, though nearly every kindergartner still mixes them up. She doesn't need to master Unit 1 or Unit 2 before Unit 3, which keeps reviewing amounts and numerals so she's ready to compare numbers in Unit 4."}, "weeks": [
   {"number": 5, "title": "Sorting and Classifying", "pages": "Guide pp. 66–78", "extras": "Ask her to help sort a drawer or bin at home, such as short sleeves from long sleeves, or broken crayons from whole ones. Picture book: _Sort It Out_ by Barbara Mariconda.", "lessons": [
    {"id": "5.1", "title": "Sorting Writing Utensils", "parts": [
     {"id": "5.1a", "title": "Ten-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 68", "purpose": "Seeing amounts to 10 on the ten-frame at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "I'll show you some blocks for just a second. Tell me how many as fast as you can."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks?"}, {"answer": "Nine."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five, six, seven, eight and ten, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she thinks of five and some more, or counts on from five, instead of counting every block."}]}
     ]},
     {"id": "5.1b", "title": "Sort Writing Utensils", "kind": "activity", "format": "screen", "guide": "Guide p. 69", "purpose": "Sorting the same things in two different ways.", "lines": [
      {"kind": "step", "parts": [{"say": "We're going to sort lots of things this week. What do we sort at home?"}, {"answer": "Spoons and forks from the dishwasher, socks from the laundry, stickers by color."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the pile."}, {"say": "Today we'll sort these markers, crayons and colored pencils. Let's sort them by color first."}, {"do": "Pick Color under **Sort by**. She drags each one into a spot."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many are red?"}, {"answer": "Three."}, {"say": "Yellow?"}, {"answer": "Two."}, {"say": "Blue?"}, {"answer": "Three."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**."}, {"say": "We can sort them another way, too. Put the crayons together, the markers together, and the colored pencils together."}, {"do": "Pick Type under **Sort by**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "How many markers?"}, {"answer": "Three."}, {"say": "Crayons?"}, {"answer": "Three."}, {"say": "Colored pencils?"}, {"answer": "Two."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "the same eight things made different piles. Looking at one thing at a time, like color, is what she'll do with shapes next week."}]}
     ]},
     {"id": "5.1c", "title": "Which One Doesn't Belong?", "kind": "activity", "format": "screen", "guide": "Guide p. 70", "purpose": "Finding the one thing that doesn't fit a group, and saying why.", "lines": [
      {"kind": "step", "parts": [{"say": "I'm thinking of a group. Three of these belong in my group, and one doesn't. Which one doesn't belong?"}, {"do": "She taps it."}, {"answer": "The yellow crayon."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Why not?"}, {"answer": "The others are all blue."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Now I'm thinking of a different group. Which one doesn't belong?"}, {"answer": "The blue crayon."}, {"say": "Why not?"}, {"answer": "The others are all markers."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "If she wants more, make up your own groups around the house, like three long-sleeve shirts and one short-sleeve shirt."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "her reason matters more than her pick. If she can explain a different answer, it counts."}]}
     ]},
     {"id": "5.1d", "title": "Which One Doesn't Belong?", "kind": "workbook", "format": "screen", "guide": "Guide p. 70", "workbook": "Workbook p. 17", "purpose": "Reviewing 6 to 10, and finding the one that doesn't belong.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Start at the dot, and say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each row, one picture doesn't belong. Can you put an X on it?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "After each row:"}, {"say": "Why did you cross that one out?"}, {"answer": "The apple, because the others are pumpkins; the maple leaf, because the others are oak leaves; the red rake, because the others are green; the little pile, because the others are big."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the arrows are gone from the tracing row now. Watch that she still starts at the dot and moves the right way."}]}
     ]}
    ]},
    {"id": "5.2", "title": "Sorting Spoons", "parts": [
     {"id": "5.2a", "title": "Name Written Numerals", "kind": "warm-up", "format": "screen", "guide": "Guide p. 71", "purpose": "Reading the numerals 0 to 10 quickly.", "lines": [
      {"kind": "step", "parts": [{"say": "I'll say a number. Can you find its card as fast as you can?"}, {"do": "Say"}, {"say": "Seven."}, {"do": "She taps the 7."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**, and say another number. Keep going until you've named them all."}], "n": 3}
     ]},
     {"id": "5.2b", "title": "Sort Spoons", "kind": "activity", "format": "screen", "guide": "Guide pp. 71–72", "purpose": "Sorting by size, by what things are made of, and by what they're for.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the ladle."}, {"say": "Tell me about this spoon. What's it made of? What color is it? How big is it? What do we use it for?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Size under **Sort by**."}, {"say": "Let's put the big spoons in one pile and the small spoons in another."}, {"do": "She drags them. If she wants a middle pile for medium spoons, tap the third spot."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many big spoons? How many small ones?"}, {"answer": "Five big, four small."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**, and pick Material."}, {"say": "Now let's sort them by what they're made of: wood, metal and plastic."}, {"answer": "Two wood, five metal, two plastic."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**, and pick Use."}, {"say": "Now let's sort them by how we use them: for cooking, for serving, or for eating."}, {"answer": "Three of each."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check** after each sort."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "sorting by use is harder, because she can't see it. If she's stuck, ask what each spoon is for."}]}
     ]},
     {"id": "5.2c", "title": "Which One Doesn't Belong?", "kind": "activity", "format": "screen", "guide": "Guide pp. 72–73", "purpose": "Finding the one that doesn't fit, by material and by size.", "lines": [
      {"kind": "step", "parts": [{"say": "Three of these spoons belong in my group, and one doesn't. Which one doesn't belong?"}, {"do": "She taps it."}, {"answer": "The wooden spoon."}, {"say": "Why not?"}, {"answer": "The others are metal."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Now I'm thinking of a different group. Which one doesn't belong?"}, {"answer": "The little spoon."}, {"say": "Why not?"}, {"answer": "The others are big."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she gives another answer she can explain, that's right too."}]}
     ]},
     {"id": "5.2d", "title": "Which One Doesn't Belong?", "kind": "workbook", "format": "screen", "guide": "Guide p. 73", "workbook": "Workbook p. 18", "purpose": "Reviewing 1 to 5, and finding the one that doesn't belong.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each row, put an X on the one that doesn't belong."}], "n": 2},
      {"kind": "step", "parts": [{"do": "After each row:"}, {"say": "Why that one?"}, {"answer": "The red apple, because the others are green; the short pinecone, because the others are long; the little pumpkin; the acorn cap, because the others are whole acorns."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "5.3", "title": "Straight and Curved Lines", "parts": [
     {"id": "5.3a", "title": "Play Make 10 Memory", "kind": "warm-up", "format": "screen", "guide": "Guide p. 74", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make 10 Memory."}, {"do": "Play as in Lesson 4.4: take turns turning over two cards, and keep pairs that make ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "When she turns over one card, ask:"}, {"say": "You have four. What card do you need?"}, {"answer": "Six."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the ten-frame below the cards is there whenever she needs it."}]}
     ]},
     {"id": "5.3b", "title": "Sort Straight and Curved Lines", "kind": "activity", "format": "screen", "guide": "Guide pp. 74–75", "purpose": "Telling straight lines from curved lines, with her eyes and her finger.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the straw."}, {"say": "This is a straight line. When I run my finger along a straight line, my finger keeps going the same way."}, {"do": "She runs her finger along it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Drag the yarn into a curve."}, {"say": "This is a curved line. My finger goes one way, and then another way."}, {"do": "She runs her finger along it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Draw**. A line draws itself on the first card."}, {"say": "Is this line straight or curved?"}, {"answer": "Straight."}, {"do": "If she isn't sure, she traces it with her finger."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Draw** for each of the other five cards, asking each time."}, {"answer": "Curved, straight, straight, curved, curved."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**."}, {"say": "Can you put the straight lines in one pile and the curved lines in another?"}, {"do": "She drags the cards."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "her finger tells her. A straight line never changes direction."}]}
     ]},
     {"id": "5.3c", "title": "Find Real-Life Straight and Curved Lines", "kind": "activity", "format": "screen", "guide": "Guide p. 75", "purpose": "Finding straight and curved lines around her.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a straight line? Run your finger along it."}, {"do": "A soft light follows her finger."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now can you find a curved line?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then walk through your home together."}, {"say": "Let's find straight lines and curved lines,"}, {"do": "like the edge of a window or the rim of a clock. Let her trace them with her finger."}], "n": 5}
     ]},
     {"id": "5.3d", "title": "Identify Straight and Curved Lines", "kind": "workbook", "format": "screen", "guide": "Guide p. 75", "workbook": "Workbook p. 19", "purpose": "Reviewing odd numbers to 9, and telling straight from curved.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, three, five, seven and nine. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Trace the straight lines with the blue crayon, and the curved lines with the red crayon."}, {"do": "She picks a crayon from the tray."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure about a line, she traces it with her finger first."}, {"say": "Does your finger keep going the same way, or go one way and then another?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "5.4", "title": "Circles", "parts": [
     {"id": "5.4a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 76", "purpose": "Pennies and nickels, and amounts up to 10 cents.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the nickel and a penny."}, {"say": "How much is a nickel worth?"}, {"answer": "Five cents."}, {"say": "And a penny?"}, {"answer": "One cent."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Show a nickel and two pennies."}, {"say": "How many cents are these coins worth?"}, {"answer": "Seven cents."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts from zero to ten cents, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "for six to nine cents she can start at five for the nickel and count on: \"Five, six, seven.\""}]}
     ]},
     {"id": "5.4b", "title": "Identify and Trace Circles", "kind": "activity", "format": "screen", "guide": "Guide pp. 76–77", "purpose": "Circles are round all the way around.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Lids under **Show**."}, {"say": "Which lid doesn't belong?"}, {"do": "She taps it."}, {"answer": "The one with straight sides."}, {"say": "Why?"}, {"answer": "It has straight sides, and the others are round."}], "n": 1},
      {"kind": "step", "parts": [{"say": "These round shapes are circles. A circle is round all the way around, like a wheel."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you run your finger around each circle?"}, {"do": "A light follows her finger."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Paper."}, {"say": "Put a lid on the paper and trace around it with a marker."}, {"do": "She traces around, then taps the lid to lift it."}], "n": 4},
      {"kind": "step", "parts": [{"say": "What could your circles be? Wheels on a truck? A snowman? Petals on a flower?"}, {"do": "She adds to her picture with the crayons."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "her circles don't need to be neat. Tracing around the lid helps her feel the round edge."}]}
     ]},
     {"id": "5.4c", "title": "Find Real-Life Circles", "kind": "activity", "format": "screen", "guide": "Guide p. 77", "purpose": "Finding circles around her.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a circle?"}, {"do": "She taps it."}, {"say": "Run your finger around it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Then walk through your home together and look for circles, like a round mirror or the buttons on a remote."}], "n": 4}
     ]},
     {"id": "5.4d", "title": "Circles", "kind": "workbook", "format": "screen", "guide": "Guide p. 77", "workbook": "Workbook p. 20", "purpose": "Reviewing even numbers to 10, and telling circles from other shapes.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace two, four, six, eight and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Color the circles. Put an X on the other shapes."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to the oval."}, {"say": "This one is curved, but it isn't round like a wheel. It's an oval."}, {"do": "Point to the half-circle."}, {"say": "This is part of a circle, but not a whole one."}, {"do": "Point to the octagon."}, {"say": "This one is almost round, but its sides are straight lines."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she doesn't need to learn the names oval, half-circle or octagon. Talking about why they aren't circles is what helps."}]}
     ]}
    ]}
   ]},
   {"number": 6, "title": "Shapes", "pages": "Guide pp. 79–91", "extras": "Give her a snack or lunch in the day's shape, like a sandwich cut into triangles, square crackers, or round cucumber slices. Picture book: _When a Line Bends . . . A Shape Begins_ by Rhonda Gowler Greene.", "lessons": [
    {"id": "6.1", "title": "Sides and Angles", "parts": [
     {"id": "6.1a", "title": "Fast Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 81", "purpose": "Seeing 6 to 10 as 5 and some more.", "lines": [
      {"kind": "step", "parts": [{"do": "Put your hands behind your back and make nine: a whole hand and four fingers."}, {"say": "Watch my fingers. Ready?"}, {"do": "Show them for a moment, then hide them again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many fingers am I holding up?"}, {"answer": "Nine."}, {"do": "Show them again so she can check."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with six, seven, eight and ten, in random order, always five on one hand."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she sees the whole hand as five and counts on from there."}]}
     ]},
     {"id": "6.1b", "title": "Make Shapes with Straws", "kind": "activity", "format": "screen", "guide": "Guide pp. 81–82", "purpose": "What sides and angles are.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Triangle under **Show**."}, {"say": "Last time you learned about circles. Today we'll make shapes with straight lines."}], "n": 1},
      {"kind": "step", "parts": [{"say": "The edges of a shape are its sides."}, {"do": "Tap **Count with me**, and count the sides together as they light."}, {"say": "One, two, three. This shape has three sides."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to a corner."}, {"say": "Where two sides meet, it makes an angle. How many angles does it have?"}, {"answer": "Three."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Hexagon."}, {"say": "How many sides?"}, {"answer": "Six."}, {"say": "How many angles?"}, {"answer": "Six."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Rectangle."}, {"say": "I can cut straws to make sides of different lengths."}, {"do": "Tap a straw, then **Cut**, to show her."}, {"say": "How many sides?"}, {"answer": "Four."}, {"say": "Angles?"}, {"answer": "Four."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Pick Free."}, {"say": "Now you make shapes. Try to make some where the straws touch all the way around."}, {"do": "Talk about her shapes' sides and angles as she works."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "if she loses track of the sides, she can start at one corner and stop when she gets back to it. **Count with me** starts at a corner too."}]}
     ]},
     {"id": "6.1c", "title": "How Many Sides?", "kind": "workbook", "format": "screen", "guide": "Guide p. 82", "workbook": "Workbook p. 21", "purpose": "Reviewing 2 to 6, and counting sides.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace two, three, four, five and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many sides does each shape have? Write the number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she loses track, she can draw a dot on one corner, count the sides around, and stop when she gets back to the dot."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the tilted shape still has four sides. Turning a shape doesn't change its sides."}]}
     ]}
    ]},
    {"id": "6.2", "title": "Triangles", "parts": [
     {"id": "6.2a", "title": "Number Relay", "kind": "warm-up", "format": "screen", "guide": "Guide p. 83", "purpose": "Reading the numerals 0 to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Number Relay. I'll call a number, and you find that card and bring it back to me."}, {"do": "Say"}, {"say": "Three."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She finds the 3 and drags it to your basket. She can run in place or run a lap first, if she likes."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Call the other numbers until she has brought back every card."}], "n": 4}
     ]},
     {"id": "6.2b", "title": "Build Triangles with Straws", "kind": "activity", "format": "screen", "guide": "Guide pp. 83–84", "purpose": "Triangles have three sides.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Four shapes under **Show**."}, {"say": "Which one doesn't belong?"}, {"do": "She taps it."}, {"answer": "The one with four sides."}, {"say": "Why?"}, {"answer": "It has four sides, and the others have three."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she isn't sure, have her count each shape's sides."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many sides does each of these have?"}, {"answer": "Three."}, {"say": "Shapes with three sides are called triangles."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Free."}, {"say": "Can you make more triangles? Try to make them all look different."}, {"do": "Remind her each one needs three sides."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the long side of one triangle is made of two straws in a line. It's still one side, because it's straight."}]}
     ]},
     {"id": "6.2c", "title": "Find Real-Life Triangles", "kind": "activity", "format": "screen", "guide": "Guide p. 84", "purpose": "Finding triangles around her.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a triangle? Count its sides to be sure."}, {"do": "She taps it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Then walk through your home together and look for triangles in tiles, stickers, fabrics or rugs."}], "n": 4}
     ]},
     {"id": "6.2d", "title": "Identify Triangles", "kind": "workbook", "format": "screen", "guide": "Guide p. 84", "workbook": "Workbook p. 22", "purpose": "Reviewing numbers to 9, and finding triangles.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace seven, nine, one, eight and zero. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Color the triangles. Put an X on the other shapes. Remember, only shapes with three sides are triangles."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the slanted shape and the one with a flat top look pointy, so she may call them triangles. Ask her to count their sides. (Four.)"}]}
     ]}
    ]},
    {"id": "6.3", "title": "Rectangles", "parts": [
     {"id": "6.3a", "title": "What's the Missing Number?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 85", "purpose": "The order of the numbers 0 to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order, starting with zero?"}, {"do": "She drags them into the row."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now close your eyes."}, {"do": "Tap **Turn over**."}, {"say": "Open them! Which number is hiding?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the card to turn it back."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Turn over** again, until every card has been the hidden one."}], "n": 4}
     ]},
     {"id": "6.3b", "title": "Build Rectangles with Straws", "kind": "activity", "format": "screen", "guide": "Guide pp. 85–87", "purpose": "Rectangles have four sides and four right angles.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Four shapes under **Show**."}, {"say": "Which one doesn't belong?"}, {"answer": "The triangle."}, {"say": "Why?"}, {"answer": "It has three sides, and the others have four."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many sides does each of these have?"}, {"answer": "Four."}, {"say": "How many angles?"}, {"answer": "Four."}, {"say": "Shapes like these are called rectangles."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Rectangles have corners like the corner of a piece of paper. These are called right angles."}, {"do": "Tap **Paper corner**, and fit the corner into each angle of one rectangle."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Right angles."}, {"say": "How many right angles does this shape have? Is it a rectangle?"}, {"do": "She checks each angle with the paper corner."}, {"answer": "None; not a rectangle."}, {"do": "Tap **Next round**."}, {"answer": "Two; not a rectangle."}, {"do": "Tap **Next round**."}, {"answer": "Four; a rectangle."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Free."}, {"say": "Can you make your own rectangles? Can you make a long, skinny one? A very small one?"}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she may notice that a rectangle needs two pairs of straws the same length. It's fine if she calls right angles \"paper corners.\""}]}
     ]},
     {"id": "6.3c", "title": "Find Real-Life Rectangles", "kind": "activity", "format": "screen", "guide": "Guide p. 87", "purpose": "Finding rectangles around her.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a rectangle?"}, {"do": "She taps it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "For a few, tap **Paper corner**."}, {"say": "Let's check its corners."}, {"do": "She fits the corner into each one."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then walk through your home together and find real rectangles: tables, windows, doors, books, papers. Tear a corner off a piece of paper and check a few."}], "n": 5}
     ]},
     {"id": "6.3d", "title": "Identify Rectangles", "kind": "workbook", "format": "screen", "guide": "Guide p. 87", "workbook": "Workbook p. 23", "purpose": "Reviewing 10 down to 6, and finding rectangles.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ten, nine, eight, seven and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This cat has rectangles hiding on it. Can you color all the rectangles?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the little rectangles in the eyes count too."}]}
     ]}
    ]},
    {"id": "6.4", "title": "Squares", "parts": [
     {"id": "6.4a", "title": "Play Make 10 Memory", "kind": "warm-up", "format": "screen", "guide": "Guide p. 88", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make 10 Memory."}, {"do": "Take turns turning over two cards, and keep pairs that make ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "When she turns over one card, ask:"}, {"say": "What card do you need to make ten?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]},
     {"id": "6.4b", "title": "Build Rectangles with Straws", "kind": "activity", "format": "screen", "guide": "Guide p. 89", "purpose": "Squares are rectangles with four sides the same length.", "lines": [
      {"kind": "step", "parts": [{"say": "Are you a grown-up or a child?"}, {"answer": "A child."}, {"say": "Are you a boy or a girl?"}, {"answer": "A girl."}, {"say": "So are you a child or a girl?"}, {"answer": "Both!"}, {"say": "You're in two groups at once, just like the shape we're learning about today."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Three squares under **Show**."}, {"say": "Rectangles have four sides and four right angles. Let's check these."}, {"do": "She counts each shape's sides."}, {"answer": "Four."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Paper corner**. She checks every angle."}, {"answer": "All right angles."}], "n": 3},
      {"kind": "step", "parts": [{"say": "These are all rectangles, and they have another name too. Rectangles with all four sides the same length are called squares."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Free."}, {"say": "Can you make your own squares? Remember, all four sides need to be the same length."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if the idea of two names at once goes over her head, that's fine. Knowing a square when she sees one is enough."}]}
     ]},
     {"id": "6.4c", "title": "Find Real-Life Squares", "kind": "activity", "format": "screen", "guide": "Guide p. 89", "purpose": "Finding squares around her.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a square?"}, {"do": "She taps it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store, or pick a place under **Place**."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Then walk through your home together and look for squares, like tiles, the sides of toy blocks, or a square table."}], "n": 4}
     ]},
     {"id": "6.4d", "title": "Identify Squares", "kind": "workbook", "format": "screen", "guide": "Guide p. 90", "workbook": "Workbook p. 24", "purpose": "Reviewing 5 down to 1, and finding squares.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Color the squares. Put an X on the other shapes. A square needs four right angles and four sides the same length."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she skips the tilted square at the bottom, tap **Tilt**."}, {"say": "Look at it now. Is it a square?"}, {"answer": "Yes."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "many children don't see that the \"diamond\" is a square on its side. Turning the page helps."}]}
     ]}
    ]}
   ]},
   {"number": 7, "title": "Pattern Blocks", "pages": "Guide pp. 92–102", "extras": "Do a jigsaw puzzle together. She might also draw a picture on stiff paper, cut it into pieces, and give it to someone to put back together. Picture book: _Shapes, Shapes, Shapes_ by Tana Hoban.", "lessons": [
    {"id": "7.1", "title": "Pattern Blocks", "parts": [
     {"id": "7.1a", "title": "Hidden Combinations That Make 10", "kind": "warm-up", "format": "screen", "guide": "Guide p. 94", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"do": "The frame is full, and the card covers the last block."}, {"say": "How many blocks can you see?"}, {"answer": "Nine."}, {"say": "How many are hidden?"}, {"answer": "One."}], "n": 1},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the card covering one to five blocks."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she can look at the empty boxes, or think of five and some more."}]}
     ]},
     {"id": "7.1b", "title": "Explore Pattern Blocks", "kind": "activity", "format": "screen", "guide": "Guide pp. 94–95", "purpose": "Getting to know the pattern blocks.", "lines": [
      {"kind": "step", "parts": [{"say": "Last week you made shapes with straws. Today we have something new: pattern blocks. What do you notice about them?"}, {"answer": "Different colors and shapes; some are big and some are small."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she doesn't say it:"}, {"say": "Every block has straight sides."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Handful**."}, {"say": "Can you sort these by shape?"}, {"do": "She drags them into groups."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Which one is the square? Which one is the triangle?"}, {"do": "Then name the others:"}, {"say": "This is a hexagon, this is a trapezoid, this is a diamond, and this is a narrow diamond."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Now you can make anything you like."}, {"do": "As she plays, use the blocks' names:"}, {"say": "You put two triangles together to make a diamond!"}, {"say": "Will the narrow diamond fit in that spot?"}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she doesn't need to learn every name. She'll pick them up from hearing them this week."}]}
     ]},
     {"id": "7.1c", "title": "Combinations That Make 10", "kind": "workbook", "format": "screen", "guide": "Guide p. 95", "workbook": "Workbook p. 25", "purpose": "Reviewing 0 to 4, and the pairs that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace zero, one, two, three and four. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each frame has ten buttons. How many blue buttons does it have? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "7.2", "title": "Pattern Block Designs", "parts": [
     {"id": "7.2a", "title": "Find the Coins", "kind": "warm-up", "format": "screen", "guide": "Guide p. 96", "purpose": "Paying amounts up to 10 cents with a nickel and pennies.", "lines": [
      {"kind": "step", "parts": [{"say": "Remember, a nickel is worth five cents, and a penny is worth one cent."}], "n": 1},
      {"kind": "step", "parts": [{"say": "This toy costs eight cents. Which coins would you use to pay for it?"}, {"do": "She drags them to the counter."}, {"answer": "A nickel and three pennies."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five, six, seven, nine and ten cents, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "for five cents, the nickel or five pennies are both right."}]}
     ]},
     {"id": "7.2b", "title": "Copy Pattern Block Designs", "kind": "activity", "format": "screen", "guide": "Guide pp. 96–97", "purpose": "Seeing and remembering how shapes fit together.", "lines": [
      {"kind": "step", "parts": [{"say": "Last time you made your own designs. Today I'll make designs for you to copy."}, {"do": "Pick Tower under **Design**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you make the same design on your mat?"}, {"do": "If it's hard, she can find all the blocks she needs first, then put them together."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for Long hexagon and Crown."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for Rocket."}, {"say": "Now I've made a secret design under the paper. Take a picture of it in your mind."}, {"do": "Tap **Peek**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Can you make it?"}, {"do": "If she gets stuck, hold **Peek** for a longer look."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check**. The paper lifts."}, {"say": "Do they match? Can you fix anything?"}], "n": 7},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for Vase, Slant and Cluster."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "spatial skills vary a lot at this age. If copying is frustrating, make your own small designs of two or three blocks on your mat (**Design**: Your own) and skip the secret designs."}]}
     ]},
     {"id": "7.2c", "title": "Combinations That Make 10", "kind": "workbook", "format": "screen", "guide": "Guide p. 97", "workbook": "Workbook p. 26", "purpose": "Reviewing 5 to 9, and the pairs that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, six, seven, eight and nine. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each frame has ten pompoms. How many blue pompoms does it have? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "7.3", "title": "Pattern Block Puzzles", "parts": [
     {"id": "7.3a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 98", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Here's a new game called Make 10 Go Fish. We each have five cards. On your turn, pick a card in your hand and ask me for the card that makes ten with it. If you have a nine, you ask for a one."}], "n": 1},
      {"kind": "step", "parts": [{"say": "If I have it, I give it to you. If I don't, I say 'Go fish!' and you take a card from the pond."}, {"do": "Hold **My cards** to look at your hand. If you have the card, tap it to give it to her; if not, tap **Go fish**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "When you make ten, put the pair in front of you."}, {"do": "She drags the pair to her pile."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Take turns until all the cards are matched."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check** to see a pair's amounts on the ten-frame."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she isn't sure what to ask for, she can put her card's amount on the ten-frame and look at the empty boxes."}]}
     ]},
     {"id": "7.3b", "title": "Introduce Outlines", "kind": "activity", "format": "screen", "guide": "Guide p. 99", "purpose": "An outline shows a thing's shape and size.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hand flat on the paper."}, {"do": "She drags the hand onto it. Tap **Trace around**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now lift your hand off."}, {"do": "She drags it away."}, {"say": "This is the outline of your hand. It shows its shape and size."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you put your hand back so it covers the whole outline?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If you have paper and a pencil, trace her real hand too."}], "n": 5}
     ]},
     {"id": "7.3c", "title": "Fill a Pattern Block Outline Several Ways", "kind": "activity", "format": "screen", "guide": "Guide p. 99", "purpose": "Filling an outline with different blocks.", "lines": [
      {"kind": "step", "parts": [{"say": "Now let's make pattern block puzzles."}, {"do": "Point to the red trapezoid on the paper."}, {"say": "Trace around it with your finger,"}, {"do": "or tap **Trace around** while she watches."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She drags the trapezoid back to the tray."}, {"say": "Can you fill the outline with more than one block?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Slide off**."}, {"say": "Can you fill it a different way?"}, {"answer": "Three triangles; a diamond and a triangle; a triangle and a diamond."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Slide off** each time, so her ways line up side by side."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "each way should cover the whole outline with nothing sticking out."}]}
     ]},
     {"id": "7.3d", "title": "Pattern Block Outlines", "kind": "workbook", "format": "screen", "guide": "Guide p. 99", "workbook": "Workbook p. 27", "purpose": "Reviewing even numbers to 8, and filling outlines.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace zero, two, four, six and eight. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you cover each outline with pattern blocks? Cover all of it, with nothing sticking out."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "there are lots of ways to fill each one. She doesn't write anything on this page."}]}
     ]}
    ]},
    {"id": "7.4", "title": "More Pattern Block Puzzles", "parts": [
     {"id": "7.4a", "title": "Put Number Cards in Order", "kind": "warm-up", "format": "screen", "guide": "Guide p. 100", "purpose": "The order of the numbers 0 to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order as fast as you can, starting with zero?"}, {"do": "She drags them into the row."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**, and do it again a few more times."}], "n": 3}
     ]},
     {"id": "7.4b", "title": "Fill a Pattern Block Outline Many Ways", "kind": "activity", "format": "screen", "guide": "Guide pp. 100–101", "purpose": "Filling an outline in many ways, and comparing them.", "lines": [
      {"kind": "step", "parts": [{"say": "Today you'll fill more outlines, and one of them is really big!"}, {"do": "Point to the yellow hexagon."}, {"say": "Trace around it with your finger,"}, {"do": "or tap **Trace around** while she watches."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She drags the hexagon back to the tray."}, {"say": "Can you fill the outline with more than one block?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Slide off**."}, {"say": "Can you fill it another way?"}, {"do": "Do this several times."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How many blocks did you use in each one?"}, {"do": "Tap **Count with me** on a design to count it together."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Which one uses the fewest blocks? Which one uses the most?"}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "the words least and greatest come later. For now, \"fewest\" and \"most\" are enough."}]}
     ]},
     {"id": "7.4c", "title": "Fill in a Large Pattern Block Outline", "kind": "workbook", "format": "screen", "guide": "Guide p. 101", "workbook": "Workbook p. 28", "purpose": "Reviewing odd numbers to 9, and filling a large outline.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, three, five, seven and nine. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Here's a big fish. Can you cover it with pattern blocks?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she doesn't know where to begin:"}, {"say": "Start with one corner, like the tip of the tail, and keep going from there."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 8, "title": "Symmetry", "pages": "Guide pp. 103–115", "extras": "Take a walk and look for symmetry: insects, birds and flowers, and houses and buildings. Picture book: _What Is Symmetry in Nature?_ by Bobbie Kalman.", "lessons": [
    {"id": "8.1", "title": "Symmetry", "parts": [
     {"id": "8.1a", "title": "Match My Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 105", "purpose": "Recognizing amounts to 10, and making the same amount.", "lines": [
      {"kind": "step", "parts": [{"do": "Hold up four fingers."}, {"say": "How many fingers am I holding up?"}, {"answer": "Four."}, {"say": "Can you hold up the same number?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do the same with three, five, zero, eight, seven and ten. For more than five, show five on one hand and the rest on the other."}], "n": 2},
      {"kind": "watch", "parts": [{"do": "holding up the same number is a first look at \"equal,\" which comes in Week 11."}]}
     ]},
     {"id": "8.1b", "title": "Introduce Symmetry", "kind": "activity", "format": "screen", "guide": "Guide pp. 105–106", "purpose": "Symmetric shapes have two sides that mirror each other.", "lines": [
      {"kind": "step", "parts": [{"say": "Today we'll cut shapes from paper and learn a new word."}, {"do": "Tap **Fold**, then **Cut**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What do you think it will look like when we open it?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Unfold**."}, {"say": "It's a heart! Hearts are symmetric. Symmetric shapes have two sides that match each other exactly."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**. The heart folds, and the halves line up."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a rectangle, a triangle, a square and a circle. Each time, ask what she thinks it will be before you unfold it."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** once more."}, {"say": "Not every shape is symmetric."}, {"do": "This shape is cut from open paper. Tap **Check**."}, {"say": "See? The two sides don't match."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "her guesses don't need to be right. Watching the halves match is the point."}]}
     ]},
     {"id": "8.1c", "title": "Cut Paper to Make Symmetric Shapes", "kind": "activity", "format": "screen", "guide": "Guide p. 106", "purpose": "Making her own symmetric shapes.", "lines": [
      {"kind": "step", "parts": [{"say": "Now you cut! Start at the folded edge, and come back to it. Don't cut along the fold."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She draws her cut with her finger. Tap **Unfold**."}, {"say": "Look what you made!"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Again** for a new piece of paper. If she forgets which edge is the fold, tap **Fold line**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If you have paper and scissors, fold and cut some real shapes too."}], "n": 5}
     ]},
     {"id": "8.1d", "title": "Identify Symmetric Shapes", "kind": "workbook", "format": "screen", "guide": "Guide p. 107", "workbook": "Workbook p. 29", "purpose": "Reviewing 10 down to 6, and finding symmetric pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ten, nine, eight, seven and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Circle the pictures that are symmetric. Put an X on the ones that aren't."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure, tap **Fold line**."}, {"say": "Do the two sides look like they match?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "8.2", "title": "Symmetric Designs", "parts": [
     {"id": "8.2a", "title": "Match My Mat", "kind": "warm-up", "format": "screen", "guide": "Guide p. 108", "purpose": "Copying an arrangement, and seeing how many.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to your mat."}, {"say": "Can you make the same thing on your mat?"}, {"do": "She drags hexagons from the tray."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks are there?"}, {"answer": "Four."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five squares, six triangles and three diamonds."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she knows how many by seeing the arrangement, not by counting each block."}]}
     ]},
     {"id": "8.2b", "title": "Symmetric Pattern Block Designs", "kind": "activity", "format": "screen", "guide": "Guide pp. 109–110", "purpose": "Making designs whose two sides mirror each other.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Start under **Design**."}, {"say": "This paper is folded in half, and the line shows the fold. Here's one side of a design. To make it symmetric, the other side has to mirror it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Add the blocks to the right side yourself, one at a time."}, {"say": "This square matches that square. This hexagon matches that hexagon."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Bow."}, {"say": "Can you finish this one so it's symmetric?"}, {"do": "If it's hard, she can find all the blocks she needs first."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for Person and Tree."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Pick Your own."}, {"say": "Now make a whole symmetric design of your own, as big as you like."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if it's frustrating, start with two or three blocks. If it's easy, add more."}]}
     ]},
     {"id": "8.2c", "title": "Complete a Symmetric Design", "kind": "workbook", "format": "screen", "guide": "Guide p. 110", "workbook": "Workbook p. 30", "purpose": "Reviewing 5 down to 1, and finishing a symmetric design.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Use pattern blocks to finish the design so it's symmetric."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she doesn't write anything on this page."}]}
     ]}
    ]},
    {"id": "8.3", "title": "Body Symmetry", "parts": [
     {"id": "8.3a", "title": "Number Relay", "kind": "warm-up", "format": "screen", "guide": "Guide p. 111", "purpose": "Reading the numerals 0 to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Number Relay. Find the card I call, and bring it back to me."}, {"do": "Say"}, {"say": "Eight."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She drags the card to your basket. She can run in place or run a lap first, if she likes."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Call the other numbers until she has brought back every card."}], "n": 4}
     ]},
     {"id": "8.3b", "title": "Identify Body Symmetry", "kind": "activity", "format": "screen", "guide": "Guide p. 111", "purpose": "Finding symmetry in faces and bodies.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Face under **Show**."}, {"say": "Today we'll look for symmetry in our bodies."}, {"do": "She drags the pencil to the middle of the girl's face."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Our faces are very symmetric! Which parts match on both sides?"}, {"do": "She taps one, and its match lights."}, {"answer": "Eyes, ears, eyebrows, cheeks; the nose and mouth match themselves."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she's stuck:"}, {"say": "The pencil is like the fold line on the paper."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Body."}, {"say": "Which parts of your body match?"}, {"answer": "Arms, legs, hands, feet, shoulders."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Point to the grown-up's freckle."}, {"say": "This freckle is only on one cheek, so that part isn't symmetric."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Then look in a real mirror together, with a pencil down the middle of your face."}], "n": 7}
     ]},
     {"id": "8.3c", "title": "Finger Symmetry Game", "kind": "activity", "format": "card", "guide": "Guide p. 112", "purpose": "Her two hands mirror each other.", "lines": [
      {"kind": "step", "parts": [{"do": "She puts both hands flat on the table."}, {"say": "Your hands are symmetric too! This finger matches that finger."}, {"do": "Point to each pair."}], "n": 1},
      {"kind": "step", "parts": [{"say": "When I touch a finger, lift the matching finger on your other hand, as fast as you can."}, {"do": "Touch her left pinkie."}, {"answer": "She lifts her right pinkie."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Keep going, sometimes on her left hand, sometimes on her right."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If it's easy, she closes her eyes and feels which finger you touch."}], "n": 4}
     ]},
     {"id": "8.3d", "title": "Create a Symmetric Drawing", "kind": "workbook", "format": "screen", "guide": "Guide p. 112", "workbook": "Workbook p. 31", "purpose": "Reviewing 1 to 5, and drawing symmetrically.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you make this picture into you? Make it symmetric, so both sides match."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What else could you add? Shoes? Socks? Ears and eyebrows?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "8.4", "title": "Left and Right", "parts": [
     {"id": "8.4a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 113", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make 10 Go Fish."}, {"do": "Play as in Lesson 7.3, holding **My cards** to see your hand."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check** to see a pair's amounts on the ten-frame."}], "n": 2}
     ]},
     {"id": "8.4b", "title": "Introduce Left and Right", "kind": "activity", "format": "screen", "guide": "Guide pp. 113–114", "purpose": "The names of her two sides: left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Last time you found that both sides of your body match. Today you'll learn their names."}, {"do": "She puts her real hands flat on the table. Touch her right hand."}, {"say": "This is your right hand."}, {"do": "Touch her left."}, {"say": "This is your left hand."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap the left hand on screen, and the L lights."}, {"say": "Left starts with L, and your left hand makes an L."}, {"do": "Show her the L on her own hand."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she writes with her right hand:"}, {"say": "You write with your right hand."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Trace around**, then **Write**."}, {"say": "This one says Left, and this one says Right."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Right and red both start with R. Can you color the right hand red?"}, {"do": "She picks the red crayon."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Lemon and left both start with L. What color is a lemon?"}, {"answer": "Yellow."}, {"say": "Color the left hand yellow."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "most children mix up left and right until they're seven or eight. Practice helps, even before she's sure."}]}
     ]},
     {"id": "8.4c", "title": "Play Simon Says", "kind": "activity", "format": "card", "guide": "Guide p. 114", "purpose": "Following directions with left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Simon Says. Do what I say only when I say 'Simon says' first."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Simon says jump up and down. Simon says tap your head. Stand on one foot."}, {"answer": "She stays still."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Simon says tap your head with your left hand. Simon says stand on your right foot."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Give about ten more, sometimes without"}, {"say": "Simon says,"}, {"do": "often with left or right. Her sign is on the card if she needs it."}], "n": 4}
     ]},
     {"id": "8.4d", "title": "Identify Left and Right", "kind": "workbook", "format": "screen", "guide": "Guide p. 114", "workbook": "Workbook p. 32", "purpose": "Reviewing 6 to 10, and coloring left and right sides.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Color the left side of each shape yellow, and the right side red."}], "n": 2},
      {"kind": "step", "parts": [{"do": "As she colors:"}, {"say": "Which side are you coloring now?"}, {"answer": "Left or right."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]}
  ]},
  {"number": 3, "title": "Directions and Patterns", "pages": "Guide pp. 117–140", "checkpoint": {"pages": "Guide p. 140", "text": "By now most children can follow and give directions with forward, backward, above, below, left and right, though many still need help telling left from right. They can use first to fifth to describe order, continue simple patterns and find a missing piece. Before Unit 4, she should still see 0 to 5 at a glance and 6 to 10 as \"5 and some more\" on the ten-frame, on fingers and with coins, and read the numerals 0 to 10 (writing them can still be shaky). If either is hard, spend a few more days on Ten-Frame Flash (5.1), How Many Cents? (5.4) or Fast Fingers (6.1) for amounts, and Name Written Numerals (5.2), Number Relay (6.2) or Put Number Cards in Order (7.4) for reading numerals."}, "weeks": [
   {"number": 9, "title": "Directions", "pages": "Guide pp. 118–129", "extras": "Whenever you turn while walking or driving, ask her whether you're turning left or right. Picture book: _Left, Right, Emma!_ by Stuart J. Murphy. Afterward, tie a red string around her right wrist and ask now and then which hand is right.", "lessons": [
    {"id": "9.1", "title": "Follow Directions", "parts": [
     {"id": "9.1a", "title": "Play Simon Says", "kind": "warm-up", "format": "card", "guide": "Guide p. 119", "purpose": "Practicing left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which hand makes an L?"}, {"answer": "Her left hand."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the sign on the card."}, {"say": "Your right hand is red, like the sign. Your left hand is yellow, like a lemon."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's play Simon Says. Only do it when I say 'Simon says.'"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Give moves, often with left or right in them:"}, {"say": "Simon says pat your head with your right hand."}, {"say": "Simon says hop on your left foot."}, {"say": "Wave your left hand."}, {"answer": "She stays still."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep going with about ten more moves. If she isn't sure which side is which, she can look at the sign."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "many children mix up left and right for a few more years. Practice helps even before it sticks."}]}
     ]},
     {"id": "9.1b", "title": "Follow Directions", "kind": "activity", "format": "card", "guide": "Guide pp. 119–120", "purpose": "Moving forward, backward, left and right.", "lines": [
      {"kind": "step", "parts": [{"do": "Find an open spot where she can take a few steps any way."}, {"say": "Today we'll use left and right to move around the room. We'll use forward and backward too. Listen carefully."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Take two steps forward."}, {"do": "Then:"}, {"say": "Two steps backward."}, {"say": "Three steps backward."}, {"say": "Zero steps forward."}, {"answer": "She stays still."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Turn left."}, {"do": "She makes a quarter turn. If she isn't sure how far, stand beside her and turn with her."}], "n": 3},
      {"kind": "step", "parts": [{"say": "One step forward."}, {"say": "Turn right."}, {"say": "Two steps forward."}, {"say": "Turn right."}, {"say": "Three steps forward."}, {"say": "Turn left."}, {"say": "Three steps backward."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Change the number of steps if your space is small."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "a turn is a quarter turn, so she ends up facing a new wall, not the way she came."}]}
     ]},
     {"id": "9.1c", "title": "Follow Directions to the Secret Object", "kind": "activity", "format": "screen", "guide": "Guide p. 120", "purpose": "Following directions to a place.", "lines": [
      {"kind": "step", "parts": [{"say": "I'm thinking of something in this room. Follow my directions and see if you can find it."}, {"do": "The pencil is picked under **Secret**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Take three steps forward."}, {"do": "She taps the step-forward tile three times."}, {"say": "Turn left. Two steps forward. Turn right. One step backward."}], "n": 2},
      {"kind": "step", "parts": [{"say": "You made it! What do you think I picked?"}, {"do": "If she needs help, give a clue:"}, {"say": "It's long and thin and yellow, and we write with it."}, {"answer": "A pencil."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Back to start**, then **Next round** for another secret object. Do this a few times."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Switch**."}, {"say": "Now you pick something, and tell me how to get there."}, {"do": "Tap the tiles as she tells you."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Then play it in your own room: pick something, and give her steps and turns to reach it."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "after the figure turns, its left and right aren't the same as hers. If she's stuck, turn your own body the way the figure faces."}]}
     ]},
     {"id": "9.1d", "title": "Review Combinations that Make 10", "kind": "workbook", "format": "screen", "guide": "Guide p. 120", "workbook": "Workbook p. 33", "purpose": "Reviewing 1 to 5, and the pairs that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This frame has five gold ones. How many green ones fill it up to ten? Write the number in the box."}, {"answer": "Five."}, {"do": "Then the next two frames."}, {"answer": "Four, three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the numbers have no starting dots now. If she forgets where one starts, tap **Show me**, or turn on **Dots**."}]}
     ]}
    ]},
    {"id": "9.2", "title": "Give Directions", "parts": [
     {"id": "9.2a", "title": "Hidden Combinations That Make 10", "kind": "warm-up", "format": "screen", "guide": "Guide p. 121", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the frame."}, {"say": "Here are ten blocks."}, {"do": "The card covers the last one."}, {"say": "How many blocks can you see?"}, {"answer": "Nine."}, {"say": "How many are under the card?"}, {"answer": "One."}], "n": 1},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the card covering up to five blocks."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she can think of the hidden part as the boxes she'd need to fill."}]}
     ]},
     {"id": "9.2b", "title": "Give Directions on a Map", "kind": "activity", "format": "screen", "guide": "Guide pp. 121–123", "purpose": "Giving directions with forward, backward, left and right.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the map."}, {"say": "This bear is out for a walk and wants to go home to the house. It can only go forward, backward, left or right, one card at a time."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How should the bear get home?"}, {"do": "As she tells you, tap the tiles to move the bear."}, {"answer": "One way: go forward three cards, turn right, go forward three cards."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check** to see the way the bear walked."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Back to start**."}, {"say": "Can you tell me another way home?"}, {"answer": "Turn right, go forward three cards, turn left, go forward three cards."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Puddles**."}, {"say": "Oh no, mud puddles! The bear can't step in those. Can you find a new way home?"}, {"answer": "Go forward one card, turn right, go forward three cards, turn left, go forward two cards."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Back to start**, and ask for one more way around the puddles."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "forward is always the way the bear is facing, so it changes after every turn."}]}
     ]},
     {"id": "9.2c", "title": "Draw and Describe a Path", "kind": "workbook", "format": "screen", "guide": "Guide p. 123", "workbook": "Workbook p. 34", "purpose": "Drawing a path, and telling it as steps and turns.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "The snail wants to go home. It can only go forward, backward, left or right, and it wants to stay out of the puddles. Can you draw a path for it?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now walk the snail along your path, and tell me each step."}, {"do": "She drags the snail along her line."}, {"answer": "For example: forward three squares, turn right, forward three squares, turn left, forward one square, turn right, forward one square."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**. It shows one way home. Her path is right too if it misses the puddles and only goes up, down, left and right."}], "n": 4}
     ]}
    ]},
    {"id": "9.3", "title": "Pattern Block Positions", "parts": [
     {"id": "9.3a", "title": "Touch the Shape", "kind": "warm-up", "format": "screen", "guide": "Guide p. 124", "purpose": "Naming shapes, and practicing left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which is your right hand?"}, {"do": "Point to the hands on the screen."}, {"say": "The right one is red, and the left one is yellow."}], "n": 1},
      {"kind": "step", "parts": [{"say": "I'll tell you which block to touch and which hand to use. Listen carefully. Touch the red trapezoid with your left hand."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the next direction:"}, {"say": "Touch the blue diamond with your right hand."}, {"do": "Then five more, from the panel."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she forgets a block's name, the color is enough."}]}
     ]},
     {"id": "9.3b", "title": "Above, Below, Left, and Right with Pattern Blocks", "kind": "activity", "format": "screen", "guide": "Guide pp. 124–125", "purpose": "Describing where things are with above, below, left and right.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the paper."}, {"say": "Here's a blue diamond in the middle. Let's put some blocks around it. Listen carefully."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you put an orange square above the blue diamond?"}, {"do": "She drags it."}, {"say": "Now a red trapezoid below the blue diamond."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Put a yellow hexagon to the left of the blue diamond. Put a green triangle to the right of the blue diamond. Put a white diamond below the green triangle."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**. Her blocks can be spaced or turned a little differently."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Which block is to the right of the yellow hexagon?"}, {"answer": "The blue diamond."}, {"say": "Which block is to the left of the white diamond?"}, {"answer": "The red trapezoid."}, {"say": "Which block is above the blue diamond?"}, {"answer": "The orange square."}, {"say": "Which block is below the blue diamond?"}, {"answer": "The red trapezoid."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "naming a block by its color is fine."}]}
     ]},
     {"id": "9.3c", "title": "Create Matching Pattern Block Designs", "kind": "activity", "format": "screen", "guide": "Guide pp. 125–126", "purpose": "Following directions with above, below, left and right.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the screen between the two papers."}, {"say": "We're both going to follow the same directions without peeking. Then we'll see if our papers match."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Put a square in the middle of your paper."}, {"do": "She drags one. Tap **Next round** to put your own square behind the screen."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with each direction:"}, {"say": "Put a triangle to the left of the square."}, {"say": "Put a yellow hexagon to the right of the square."}, {"say": "Put a blue diamond above the hexagon."}, {"say": "Put a triangle below the square."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Compare**."}, {"say": "Do they match?"}, {"do": "Blocks can be spaced or turned a little differently."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick the second design under **Design** and play again."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Switch**."}, {"say": "Now you make a design with four or five blocks, and tell me how to make it."}, {"do": "Drag the blocks on your paper as she tells you, then tap **Compare**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "when she gives directions, help her use above, below, left and right instead of pointing."}]}
     ]},
     {"id": "9.3d", "title": "Review Identifying Quantities", "kind": "workbook", "format": "screen", "guide": "Guide p. 126", "workbook": "Workbook p. 35", "purpose": "Reviewing 1 to 5, and seeing amounts on the ten-frame.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many candy corns are on each frame? Draw a line to its number. The first one shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she looks for five and some more instead of counting each one. The empty frame goes with zero."}]}
     ]}
    ]},
    {"id": "9.4", "title": "Ordinal Numbers", "parts": [
     {"id": "9.4a", "title": "Touch the Number", "kind": "warm-up", "format": "screen", "guide": "Guide p. 127", "purpose": "Reading numbers, and practicing left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the number cards in order, starting with zero?"}, {"do": "She drags them into a row."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which is your left hand?"}, {"do": "The hands on the screen show red for right and yellow for left."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now touch the eight with your left hand."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the next direction:"}, {"say": "Touch the four with your right hand."}, {"do": "Then five more, from the panel."}], "n": 5}
     ]},
     {"id": "9.4b", "title": "Introduce Ordinal Numbers", "kind": "activity", "format": "screen", "guide": "Guide p. 128", "purpose": "First, second, third, fourth and fifth tell the order.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the animals."}, {"say": "These animals are waiting in line for the slide. How many are in line?"}, {"answer": "Five."}], "n": 1},
      {"kind": "step", "parts": [{"say": "One, two, three tell how many. To say where each one is in line, we use other words."}, {"do": "Point to the dog."}, {"say": "This one is first."}, {"do": "Point to each of the others:"}, {"say": "Second. Third. Fourth. Fifth."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Which animal is first?"}, {"do": "She points to it."}, {"say": "Which is second? Third?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**. Name each place as the animals light up."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you send them down the slide in order?"}, {"do": "She taps the animal at the front, and it slides down. Then the next."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**."}, {"say": "Now which one is first? Second? Third? Fourth? Fifth?"}], "n": 6},
      {"kind": "step", "parts": [{"say": "When you wake up, what do you do first? What do you do second? Third?"}], "n": 7},
      {"kind": "step", "parts": [{"say": "Listen, and do these in order. First, touch your nose. Second, blink your eyes. Third, clap your hands."}], "n": 8},
      {"kind": "step", "parts": [{"say": "Now you tell me what to do first, second and third."}, {"do": "Do what she says."}], "n": 9},
      {"kind": "watch", "parts": [{"do": "the line faces the slide, so first is the one closest to it."}]}
     ]},
     {"id": "9.4c", "title": "Recognize Groups of Fingers as \"5 and Some More\"", "kind": "workbook", "format": "screen", "guide": "Guide p. 128", "workbook": "Workbook p. 36", "purpose": "Reviewing 6 to 10, and seeing fingers as 5 and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many fingers are up? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "one whole hand is five, so she only needs to add the other hand's fingers."}]}
     ]}
    ]}
   ]},
   {"number": 10, "title": "Patterns", "pages": "Guide pp. 130–139", "extras": "When you wait in line, talk about your place: if two people are ahead of you, you're third. Picture book: _Pattern Fish_ by Trudy Harris. On a second read, look at the border on each page, which repeats that page's fish pattern.", "lessons": [
    {"id": "10.1", "title": "AB Patterns", "parts": [
     {"id": "10.1a", "title": "Shape Clues", "kind": "warm-up", "format": "screen", "guide": "Guide p. 131", "purpose": "Reviewing circles, triangles, squares and rectangles.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Draw**. A circle, a triangle, a square and a rectangle draw themselves on the paper."}], "n": 1},
      {"kind": "step", "parts": [{"say": "I'll give you a clue. Point to the shape that fits, and tell me its name. I curve all the way around, with no corners."}, {"answer": "Circle."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each of the other clues:"}, {"say": "I have three straight sides and three angles."}, {"answer": "Triangle."}, {"say": "We both have four square corners, like a sheet of paper."}, {"answer": "Square and rectangle."}, {"say": "I have four sides, and they're all the same length."}, {"answer": "Square."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the third clue fits two shapes."}]}
     ]},
     {"id": "10.1b", "title": "Introduce Patterns", "kind": "activity", "format": "screen", "guide": "Guide pp. 131–132", "purpose": "A pattern follows a rule that repeats.", "lines": [
      {"kind": "step", "parts": [{"say": "What do you know about patterns?"}, {"do": "Talk about ones she's seen, like stripes on a shirt or beads on a string."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Random row under **Pattern**."}, {"say": "In math, a pattern has to follow a rule. These blocks are in a row, but there's no rule, so this isn't a pattern."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Square, triangle."}, {"say": "Watch me make a pattern. I'm thinking of a rule."}, {"do": "The blocks go down one by one."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you keep my pattern going?"}, {"do": "She drags blocks onto the end. Help her point and say each one:"}, {"say": "Square, triangle, square, triangle…"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "What's my rule?"}, {"answer": "A square, then a triangle, again and again."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Point to the block on the left."}, {"say": "This one is first. Which one is second? Third? Fourth? Fifth?"}], "n": 7},
      {"kind": "step", "parts": [{"do": "Tap the table, then clap, over and over."}, {"say": "Can you copy my sound pattern?"}, {"answer": "Tap, clap, tap, clap."}, {"say": "How is it like the block pattern?"}, {"answer": "Both go back and forth between two things."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "saying each block's name out loud lets her hear the pattern as well as see it."}]}
     ]},
     {"id": "10.1c", "title": "Extend Patterns", "kind": "workbook", "format": "screen", "guide": "Guide p. 132", "workbook": "Workbook p. 37", "purpose": "Counting down from 5, and continuing patterns.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Which fruit comes next? Draw a circle around it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she's stuck, have her point to each fruit and say it:"}, {"say": "Apple, orange, apple, orange…"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "10.2", "title": "ABC Patterns", "parts": [
     {"id": "10.2a", "title": "Fingers Up and Down to 10", "kind": "warm-up", "format": "card", "guide": "Guide p. 133", "purpose": "The pairs of numbers that make 10, on two hands.", "lines": [
      {"kind": "step", "parts": [{"do": "With your palms facing you, hold up five fingers on one hand and three on the other."}, {"say": "How many fingers are up?"}, {"answer": "Eight."}, {"say": "How many are down?"}, {"answer": "Two."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Turn your hands around so she can see the two that are down."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with other amounts from zero to ten, in random order."}], "n": 3}
     ]},
     {"id": "10.2b", "title": "Make a New Pattern", "kind": "activity", "format": "screen", "guide": "Guide pp. 133–134", "purpose": "Patterns with two and three blocks in the rule.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Trapezoid, diamond under **Pattern**."}, {"say": "Can you keep this pattern going?"}, {"do": "She drags blocks onto the end."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What rule does it follow?"}, {"answer": "A red trapezoid, then a white diamond."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a new pattern."}, {"say": "Now I'm using a new rule. Can you figure it out and keep it going?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "What's the rule?"}, {"answer": "Trapezoid, diamond, square."}, {"say": "How is it different from the first rule?"}, {"answer": "There are three blocks before it starts again, not two."}], "n": 6},
      {"kind": "step", "parts": [{"say": "Point to the first block. Now the second. Third? Fourth? Fifth?"}], "n": 7},
      {"kind": "step", "parts": [{"say": "We can make a pattern with three sounds. Which three should we use?"}, {"do": "Help her make them a pattern, like"}, {"say": "clap, snap, stomp, clap, snap, stomp."}], "n": 8}
     ]},
     {"id": "10.2c", "title": "Extend Patterns", "kind": "workbook", "format": "screen", "guide": "Guide p. 134", "workbook": "Workbook p. 38", "purpose": "Reviewing 1 to 5, and continuing color patterns.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you color the last two cookies in each row to keep the pattern going?"}, {"do": "She picks a crayon from the box."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she's stuck, have her point to each cookie and say its color:"}, {"say": "Blue, green, orange, blue, green…"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "10.3", "title": "More Patterns", "parts": [
     {"id": "10.3a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 135", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make 10 Go Fish. Ask me for the card that makes ten with one of yours."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If you have it, give it to her. If not, say"}, {"say": "Go fish!"}, {"do": "and she takes a card from the pond. A pair that makes ten goes in her pile."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until all the cards are matched."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** to see both cards of a pair on the ten-frame."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she isn't sure which card to ask for, she can build her card's number on the ten-frame and look at the empty boxes."}]}
     ]},
     {"id": "10.3b", "title": "Make More Complicated Patterns", "kind": "activity", "format": "screen", "guide": "Guide pp. 135–136", "purpose": "Patterns where a block repeats inside the rule.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Triangle, diamond, diamond under **Pattern**."}, {"say": "Can you keep this pattern going?"}, {"do": "She drags blocks onto the end."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What rule does it follow?"}, {"answer": "A triangle, then two diamonds."}, {"say": "Point to the first block. Second? Third? Fourth? Fifth?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a new pattern."}, {"say": "Here's a new rule. Can you keep it going?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "What's the rule?"}, {"answer": "Trapezoid, trapezoid, square, square."}, {"say": "How is it different?"}, {"answer": "Each block comes two times in a row."}], "n": 6},
      {"kind": "step", "parts": [{"say": "Point to the first block. Second? Third? Fourth? Fifth?"}], "n": 7},
      {"kind": "step", "parts": [{"say": "Pick two sounds."}, {"do": "Show her how to make each one twice:"}, {"say": "Clap, clap, stomp, stomp, clap, clap, stomp, stomp."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "two of the same in a row is the tricky part. Saying the names aloud helps."}]}
     ]},
     {"id": "10.3c", "title": "Extend Patterns", "kind": "workbook", "format": "screen", "guide": "Guide p. 136", "workbook": "Workbook p. 39", "purpose": "Reviewing 6 to 10, and continuing patterns.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "What comes next? Draw it in the box."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she's stuck, have her point to each picture and say it aloud."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "her drawing doesn't need to be neat, just clear enough to tell a cloud, a raindrop and a sun apart."}]}
     ]}
    ]},
    {"id": "10.4", "title": "Missing Elements in Patterns", "parts": [
     {"id": "10.4a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 137", "purpose": "Seeing what coins are worth, up to 10¢.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the coins."}, {"say": "Here are two nickels and five pennies. A nickel is worth five cents, and a penny is worth one cent."}], "n": 1},
      {"kind": "step", "parts": [{"say": "I'll show you some coins for just a second. Tell me how many cents as fast as you can."}, {"do": "Tap **Peek**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many cents?"}, {"answer": "Six cents."}], "n": 3},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it, then tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts from five to ten cents, in random order. Ten cents is sometimes two nickels and sometimes a nickel and five pennies."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she can start at five for the nickel and count on the pennies. Change **Peek length** so it's a challenge but not frustrating."}]}
     ]},
     {"id": "10.4b", "title": "Identify Missing Elements in Patterns", "kind": "activity", "format": "screen", "guide": "Guide pp. 137–138", "purpose": "Finding the missing piece of a pattern.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Hexagon, square under **Pattern**."}, {"say": "Can you keep my pattern going?"}, {"do": "She drags blocks onto the end."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Tap **Cover**, then tap the third block. The card slides over it."}, {"say": "Open your eyes! Which block is hiding?"}, {"answer": "A hexagon."}], "n": 3},
      {"kind": "step", "parts": [{"do": "She taps the card to lift it."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Cover a different block a few more times."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a new pattern."}, {"say": "Can you keep this one going?"}, {"do": "Then cover the third block."}, {"answer": "A square."}, {"do": "Cover a few others too."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "saying the pattern aloud up to the card tells her what's under it."}]}
     ]},
     {"id": "10.4c", "title": "Complete the Pattern", "kind": "workbook", "format": "screen", "guide": "Guide p. 138", "workbook": "Workbook p. 40", "purpose": "Reviewing 6 to 10, and finding the missing part of a pattern.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "One bead on each string has no color. What color should it be? Color it to finish the pattern."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]}
   ]}
  ]},
  {"number": 4, "title": "Comparing Numbers to 10", "pages": "Guide pp. 141–191", "checkpoint": {"pages": "Guide p. 191", "text": "By now most children can compare heights and lengths with words like taller, shorter, longer and equal. They can compare groups of up to ten and written numbers to ten, though many still say bigger and smaller rather than greater and less. They can put three or four numbers in order both ways, count back from ten, and name one or two more than a number; one or two less is often still hard. Before Unit 5, she should see 0 to 10 on a ten-frame without counting from one (seven and eight can take a few seconds), know one or two more than a number, and use \"equal\" with confidence. If any of these is shaky, spend a few days on Ten-Frame Flash, Hidden Counters on the Ten-Frame or Race to 10 on Ten-frames; 1 or 2 More with Toys, Race to 10 with Tally Marks or Find 1 or 2 More with Number Cards; and Equal Numbers of Tallies or Equal Tallies and Fingers. The comparing skills keep coming back in warm-ups, so they don't need to be mastered first."}, "weeks": [
   {"number": 11, "title": "Compare without Numbers", "pages": "Guide pp. 142–154", "extras": "Build block towers together and talk about them: which is taller, which is shorter, and can she build one even taller? Picture book: _Actual Size_ by Steve Jenkins. As you read, she can hold her own hand or foot up to the animals'.", "lessons": [
    {"id": "11.1", "title": "Compare Heights", "parts": [
     {"id": "11.1a", "title": "Touch the Number", "kind": "warm-up", "format": "screen", "guide": "Guide p. 144", "purpose": "Reading numbers, and telling left from right.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the number cards in order? Start with zero."}, {"do": "She drags them into the row."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which one is your left hand? Which one is your right?"}], "n": 3},
      {"kind": "step", "parts": [{"say": "Listen carefully. Touch the seven with your left hand."}, {"do": "She touches it."}, {"say": "Touch the three with your right hand."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep going with other numbers and either hand until she has touched every card."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she mixes up left and right, show her again and keep it light. Speed doesn't matter."}]}
     ]},
     {"id": "11.1b", "title": "Compare the Heights of Books", "kind": "activity", "format": "screen", "guide": "Guide pp. 144–145", "purpose": "Taller and shorter, and asking it both ways.", "lines": [
      {"kind": "step", "parts": [{"say": "Today we're going to compare how tall things are. Height is how tall something is, from the bottom to the top."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Stand two books that are clearly different against the wall."}, {"say": "Which book is taller?"}, {"do": "She points."}, {"say": "Which book is shorter?"}, {"do": "She points."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Stand two books that are close in height."}, {"say": "These are harder. Can you stand them right next to each other to see?"}, {"do": "She drags them side by side."}, {"say": "Which is taller? Which is shorter?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Can you stand all five books up? Which one is the shortest? Which one is the tallest?"}], "n": 6},
      {"kind": "step", "parts": [{"say": "Can you put them in order, from the shortest to the tallest?"}, {"do": "She drags them into a row."}], "n": 7},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "always ask both ways. If this book is taller than that one, that one is shorter than this one."}]}
     ]},
     {"id": "11.1c", "title": "Compare Heights", "kind": "activity", "format": "screen", "guide": "Guide pp. 145–146", "purpose": "Putting heights in order from shortest to tallest.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the three animals."}, {"say": "These animals want to stand in a line, with the shortest first and the tallest last. Can you help them?"}, {"do": "She drags them into a line."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Bring more**."}, {"say": "Then two more animals came along and wanted to join in. Where do they fit?"}, {"do": "She moves them into the line."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Which animal is the shortest? Which one is the tallest?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Pick Me and you under **Show**."}, {"say": "Which of us is taller? Which of us is shorter?"}, {"do": "Then stand back to back for real and check. If others are home, she can compare with them too."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if two animals are hard to compare, she can put one finger on top of each and see which finger is higher."}]}
     ]},
     {"id": "11.1d", "title": "Compare Heights", "kind": "workbook", "format": "screen", "guide": "Guide p. 146", "workbook": "Workbook p. 41", "purpose": "Reviewing 10 down to 6, and finding the taller tower.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ten, nine, eight, seven and six. Say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each box has two towers. Can you draw a circle around the taller one?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the numbers count backward today. If she notices, that's a lovely thing to talk about."}]}
     ]}
    ]},
    {"id": "11.2", "title": "Compare Lengths", "parts": [
     {"id": "11.2a", "title": "Match My Mat", "kind": "warm-up", "format": "screen", "guide": "Guide p. 147", "purpose": "Making a copy that's the same, and saying how many.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the blocks on the first paper."}, {"say": "Can you make one just like this on your paper?"}, {"do": "She drags blocks from the tray."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks did you use?"}, {"answer": "Ten."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for nine, six and seven blocks."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she may see the groups inside each design, like two groups of five. Ask her how she knew."}]}
     ]},
     {"id": "11.2b", "title": "Compare Lengths Directly", "kind": "activity", "format": "screen", "guide": "Guide pp. 147–148", "purpose": "Longer and shorter, and lining up the ends.", "lines": [
      {"kind": "step", "parts": [{"say": "Last time we compared how tall things are. Today we'll compare how long things are."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Drag two that are clearly different to the middle."}, {"say": "Which one is longer? Which one is shorter?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Drag two that are close in length."}, {"say": "These are hard to tell. Let's line up the ends."}, {"do": "Slide both to the edge line."}, {"say": "Now which is longer? Which is shorter?"}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you line up all five? Which one is the shortest? Which one is the longest?"}], "n": 5},
      {"kind": "step", "parts": [{"say": "Can you put them in order, from the shortest to the longest?"}, {"do": "She drags them."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "lining up one end is what makes it fair. Show her how the other ends tell the answer."}]}
     ]},
     {"id": "11.2c", "title": "Compare Lengths Indirectly", "kind": "activity", "format": "screen", "guide": "Guide pp. 148–149", "purpose": "Comparing lengths that can't be moved next to each other.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the two taped straws."}, {"say": "Which straw do you think is longer? Which is shorter?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "We can't move them, because they're taped down. But we can use our fingers."}, {"do": "Tap **Fingers**. Open the fingers to the length of one straw, then carry them to the other straw."}, {"say": "Is this one longer or shorter than my fingers?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**. The tape comes off and the straws line up."}, {"say": "Were you right?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Bring more**. The straws are taped down again, and three more join them."}, {"say": "Now there are five straws. Can you use your fingers to find the shortest?"}], "n": 4},
      {"kind": "step", "parts": [{"say": "Put the one card by the shortest straw, then the two card by the next shortest, and so on."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "If you have straws or paper strips nearby, try it on your real table with your real fingers."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "she holds her fingers still as she moves them. If they slip, start that straw again."}]}
     ]},
     {"id": "11.2d", "title": "Compare Lengths", "kind": "workbook", "format": "screen", "guide": "Guide p. 149", "workbook": "Workbook p. 42", "purpose": "Reviewing 5 down to 1, and finding the shorter strip.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw a circle around the shorter strip in each box? The first one shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the last box is the hardest. The strips start at the same place, so she can look at the other ends."}]}
     ]}
    ]},
    {"id": "11.3", "title": "Equal Lengths", "parts": [
     {"id": "11.3a", "title": "Make 10 Memory", "kind": "warm-up", "format": "screen", "guide": "Guide p. 150", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play memory. We're looking for two cards that make ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over two cards."}, {"say": "Do they make ten?"}, {"do": "If they do, she keeps them. If not, they turn back over."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until all the pairs are found."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When she turns over one card, ask:"}, {"say": "You have four. What card do you need?"}, {"answer": "Six."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5}
     ]},
     {"id": "11.3b", "title": "Find Equal Lengths", "kind": "activity", "format": "screen", "guide": "Guide pp. 150–151", "purpose": "Equal means exactly the same length.", "lines": [
      {"kind": "step", "parts": [{"say": "When two things are exactly the same length, we say they're equal. Let's make a straw that's equal to your hand."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Put your hand flat on the screen, right next to the straw, with your wrist at this end."}, {"do": "Drag the scissors to the tip of her longest finger and tap **Cut**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Look. This straw is equal to your hand. It's just as long."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Let's find things that are equal to your straw."}, {"do": "She drags the straw next to something."}, {"say": "Is it shorter, longer, or equal?"}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the living room, the bedroom, the park and the store."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Then cut a real straw or paper strip to her hand and walk through your home together."}, {"say": "Is this shorter, longer, or equal to your straw?"}], "n": 7},
      {"kind": "watch", "parts": [{"do": "equal doesn't have to be perfect. If it's very close, \"equal\" is a fine answer."}]}
     ]},
     {"id": "11.3c", "title": "Draw Lengths", "kind": "workbook", "format": "screen", "guide": "Guide p. 151", "workbook": "Workbook p. 43", "purpose": "Reviewing 10 down to 6, and drawing longer, shorter and equal.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ten, nine, eight, seven and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw a pencil that's longer than this one?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now draw a ribbon that's shorter than this one."}], "n": 3},
      {"kind": "step", "parts": [{"say": "And a straw that's equal, the same length as this one."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "her drawings don't need to be neat. Longer, shorter and equal is what matters."}]}
     ]}
    ]},
    {"id": "11.4", "title": "More, Less, and Equal", "parts": [
     {"id": "11.4a", "title": "Ten-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 152", "purpose": "Seeing amounts to 10 on the ten-frame at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "I'll show you some blocks for just a second. Tell me how many, as fast as you can."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks?"}, {"answer": "Eight."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five, six, seven, nine and ten, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "five and some more. Eight is a full five and three more."}]}
     ]},
     {"id": "11.4b", "title": "More, Less, and Equal with Water", "kind": "activity", "format": "screen", "guide": "Guide pp. 152–153", "purpose": "More, less and equal amounts.", "lines": [
      {"kind": "step", "parts": [{"say": "We've been comparing lengths. Today we'll compare how much water is in a glass."}], "n": 1},
      {"kind": "step", "parts": [{"say": "One day four animals had a tea party. The first animal poured a glass of water."}, {"do": "Pour the first glass about half full."}], "n": 2},
      {"kind": "step", "parts": [{"say": "The next animal wanted more water than the first. Can you pour it?"}, {"do": "She drags the pitcher over the second glass and holds it."}], "n": 3},
      {"kind": "step", "parts": [{"say": "The next animal wanted less water than the first."}, {"do": "She pours the third glass."}], "n": 4},
      {"kind": "step", "parts": [{"say": "The last animal wanted the same amount as the first."}, {"do": "She pours the fourth glass."}, {"say": "When two glasses have the same amount, we say they have equal amounts of water."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Empty**."}, {"say": "The animals drank all their water."}], "n": 7},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Now they all want an equal amount."}, {"do": "Pour the first glass about a third full."}, {"say": "Can you make the others equal?"}], "n": 8},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 9},
      {"kind": "step", "parts": [{"do": "If you're near the sink, pour real water into a few glasses together."}], "n": 10},
      {"kind": "watch", "parts": [{"do": "if she pours too much, she can pour some back into the pitcher."}]}
     ]},
     {"id": "11.4c", "title": "Equal Amounts", "kind": "workbook", "format": "screen", "guide": "Guide p. 153", "workbook": "Workbook p. 44", "purpose": "Reviewing 5 down to 1, and matching equal amounts.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you find two glasses with equal amounts of water? Draw a line between them. The first one shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]}
   ]},
   {"number": 12, "title": "Compare Numbers to 10", "pages": "Guide pp. 155–167", "extras": "Ask real comparison questions as they come up: which plate has fewer crackers, can she build a tower with an equal number of blocks, which team scored more goals. Picture book: _Albert Keeps Score_ by Daphne Skinner. Look at the little score boxes on each page together.", "lessons": [
    {"id": "12.1", "title": "More, Fewer, and Equal", "parts": [
     {"id": "12.1a", "title": "Hidden Counters to 5", "kind": "warm-up", "format": "screen", "guide": "Guide p. 157", "purpose": "The pairs of numbers that make 5.", "lines": [
      {"kind": "step", "parts": [{"say": "How many blocks are there?"}, {"answer": "Five."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Hide**. A hand covers one block."}, {"say": "How many are hiding?"}, {"answer": "One."}, {"say": "How many can you see?"}, {"answer": "Four."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the hand to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for different amounts, sometimes all five and sometimes none."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "hiding all or none is a good giggle. Zero hiding is still an answer."}]}
     ]},
     {"id": "12.1b", "title": "More, Fewer, and Equal with Crayons", "kind": "activity", "format": "screen", "guide": "Guide pp. 157–158", "purpose": "More, fewer and equal with groups of things.", "lines": [
      {"kind": "step", "parts": [{"say": "Now we're going back to numbers."}, {"do": "Point to the hands."}, {"say": "How many crayons are in each hand?"}, {"answer": "Two and five."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Which hand has more?"}, {"do": "She points to the five."}, {"say": "Which hand has fewer?"}, {"do": "She points to the two."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for three and three."}, {"say": "Which hand has more?"}, {"answer": "They're the same."}, {"say": "Both hands have an equal number."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four and one, zero and three, two and two, and five and four. Ask both ways each time."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Switch**."}, {"say": "Now you fill the hands, and I'll tell you which has more and which has fewer."}, {"do": "She drags crayons into each hand."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "\"fewer\" is a harder word than \"more.\" Saying it both ways helps: \"This hand has more. That hand has fewer.\""}]}
     ]},
     {"id": "12.1c", "title": "Which Group Has Fewer?", "kind": "workbook", "format": "screen", "guide": "Guide p. 158", "workbook": "Workbook p. 45", "purpose": "Reviewing 1 to 5, and finding the group with fewer.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each box, which group has fewer? Draw a circle around it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the two crayon boxes look alike. She looks at the crayons, not the boxes."}]}
     ]}
    ]},
    {"id": "12.2", "title": "Compare Tally Marks", "parts": [
     {"id": "12.2a", "title": "Hidden Counters to 6", "kind": "warm-up", "format": "screen", "guide": "Guide p. 159", "purpose": "The pairs of numbers that make 6.", "lines": [
      {"kind": "step", "parts": [{"say": "How many blocks are on the frame?"}, {"answer": "Six."}], "n": 1},
      {"kind": "step", "parts": [{"do": "The card slides over the last block."}, {"say": "How many can you see?"}, {"answer": "Five."}, {"say": "How many are hiding?"}, {"answer": "One."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for different amounts, sometimes all six and sometimes none."}], "n": 4}
     ]},
     {"id": "12.2b", "title": "Keep Score with Tally Marks", "kind": "activity", "format": "screen", "guide": "Guide pp. 159–160", "purpose": "Using tallies to keep track, and comparing them.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the penny."}, {"say": "This side is heads, and this side is tails."}, {"do": "Tap it a few times."}, {"say": "Heads or tails?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's play a game. We take turns flipping the penny. If it lands on heads, you get a point. The first one to five points is done."}], "n": 2},
      {"kind": "step", "parts": [{"say": "We'll keep score with tally marks. Each time someone gets a point, we draw one line."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Take turns tapping the penny. You draw each tally in its column."}], "n": 4},
      {"kind": "step", "parts": [{"do": "As you play, ask:"}, {"say": "I have three points and you have four. Who has more? Who has fewer?"}], "n": 5},
      {"kind": "step", "parts": [{"do": "When someone gets a fifth point, draw that tally across the other four."}, {"say": "Five tallies look like a little bundle."}], "n": 6},
      {"kind": "step", "parts": [{"say": "How many points did we each get? Who got more? Who got fewer?"}], "n": 7},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 8},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to play again. This time she draws the tallies. Remind her that the fifth one goes across."}], "n": 9},
      {"kind": "watch", "parts": [{"do": "tallies come in bundles of five, just like the ten-frame. Six tallies are a bundle and one more."}]}
     ]},
     {"id": "12.2c", "title": "Equal Tallies", "kind": "workbook", "format": "screen", "guide": "Guide p. 160", "workbook": "Workbook p. 46", "purpose": "Reviewing 6 to 10, and drawing equal groups of tallies.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw an equal number of tallies in each empty box? The first one shows you how."}], "n": 2},
      {"kind": "step", "parts": [{"do": "For the bundle of five:"}, {"say": "Draw four lines down first, then one across."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "12.3", "title": "Compare on the Ten-Frame", "parts": [
     {"id": "12.3a", "title": "Equal Numbers of Tallies", "kind": "warm-up", "format": "screen", "guide": "Guide p. 161", "purpose": "Drawing an equal number, and saying how many.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. Three tallies appear on my side."}, {"say": "Can you draw an equal number of tallies?"}, {"do": "She draws them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many tallies did you draw?"}, {"answer": "Three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one, two, four and five tallies. For five, the fifth one goes across."}], "n": 4}
     ]},
     {"id": "12.3b", "title": "Compare with Ten-Frames", "kind": "activity", "format": "screen", "guide": "Guide pp. 161–162", "purpose": "Using two ten-frames to compare bigger groups.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the two piles."}, {"say": "Which pile do you think has more blocks? Why?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "It's hard to tell when there are so many. Let's put each pile on its own ten-frame."}, {"do": "She taps each pile to move its blocks onto its frame."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many are on each frame?"}, {"answer": "Seven and eight."}, {"say": "Which one has more?"}, {"answer": "Eight."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two more pairs of piles."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "a pile that's spread out can look bigger. On the frames every block takes the same space, so it's fair."}]}
     ]},
     {"id": "12.3c", "title": "Real-Life Comparisons", "kind": "activity", "format": "screen", "guide": "Guide pp. 162–163", "purpose": "Comparing numbers in stories.", "lines": [
      {"kind": "step", "parts": [{"say": "Bear checked out seven books from the library, and Bunny checked out nine. Who checked out more books?"}, {"answer": "Bunny."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she isn't sure, she can fill the frames: seven on the top and nine on the bottom."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each story:"}, {"say": "Bear picked eight dandelions, and Bunny picked six. Who picked more?"}, {"answer": "Bear."}, {"say": "Bear scored ten baskets, and Bunny scored seven. Who scored fewer?"}, {"answer": "Bunny."}, {"say": "Bear used five stickers, and Bunny used eight. Who used fewer?"}, {"answer": "Bear."}, {"say": "Bear found eight leaves, and Bunny found eight leaves. Who found more?"}, {"answer": "Neither. They found an equal number."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she'll love it if the stories are about people she knows. Swap in their names."}]}
     ]},
     {"id": "12.3d", "title": "Compare with Ten-Frames", "kind": "workbook", "format": "screen", "guide": "Guide p. 163", "workbook": "Workbook p. 47", "purpose": "Reviewing 1 to 5, and comparing on ten-frames.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each box, which ten-frame has more? Draw a circle around it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she can look at the empty boxes. The frame with fewer empty boxes has more."}]}
     ]}
    ]},
    {"id": "12.4", "title": "Compare Written Numerals", "parts": [
     {"id": "12.4a", "title": "Count Forward", "kind": "warm-up", "format": "screen", "guide": "Guide p. 164", "purpose": "Counting on from numbers other than one.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order? Start with zero, and go from left to right."}, {"do": "She drags them into the row."}], "n": 1},
      {"kind": "step", "parts": [{"say": "We usually start counting at one. But we can start anywhere. Can you count from three to ten?"}, {"answer": "Three, four, five, six, seven, eight, nine, ten."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to count from five to ten, then from eight to ten."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if starting in the middle is hard, she can point to each card as she counts."}]}
     ]},
     {"id": "12.4b", "title": "Introduce Greater Than and Less Than", "kind": "activity", "format": "screen", "guide": "Guide p. 165", "purpose": "Greater than and less than are words for comparing numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the two groups of blocks."}, {"say": "Which group has more blocks?"}, {"do": "She points to the four."}, {"say": "Which has fewer?"}, {"do": "She points to the two."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you find the number card for each group?"}, {"do": "She drags them."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**. The blocks go away, and the cards stay."}, {"say": "When we talk about just numbers, we say greater than and less than. Four is greater than two. Two is less than four."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for three and five."}, {"say": "Which number is greater? Which is less?"}, {"answer": "Five is greater than three. Three is less than five."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for ten and two, then six and nine."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if she's not sure, she can fill the ten-frames under the cards and look."}]}
     ]},
     {"id": "12.4c", "title": "Play War Card Game", "kind": "activity", "format": "screen", "guide": "Guide pp. 165–166", "purpose": "Comparing numbers in a card game.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play a card game called War. Each of us has a pile."}], "n": 1},
      {"kind": "step", "parts": [{"say": "We each turn over our top card. Whoever has the greater number takes both cards."}, {"do": "Tap your pile, and she taps hers."}], "n": 2},
      {"kind": "step", "parts": [{"say": "I have three, and you have seven. Which is greater?"}, {"answer": "Seven."}, {"say": "Seven is greater than three, so you take both."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If the cards are equal, each turns over another card, and whoever has the greater one takes them all."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep playing until the piles are gone."}, {"say": "Who has more cards?"}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check** whenever she isn't sure which card is greater."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "say \"greater than\" and \"less than\" on your own turns too. She'll pick up the words by hearing them."}]}
     ]},
     {"id": "12.4d", "title": "Compare Numbers", "kind": "workbook", "format": "screen", "guide": "Guide p. 166", "workbook": "Workbook p. 48", "purpose": "Reviewing 6 to 10, and finding the greater number.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each box, which number is greater? Draw a circle around it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure, tap **Blocks** and build both numbers on the ten-frames."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 13, "title": "Sequence Numbers to 10", "pages": "Guide pp. 168–178", "extras": "When you're waiting for her to do something small, count down slowly from ten and see if she can finish before zero. Picture book: _Birdsongs_ by Betsy Franco. After each page, she can point to each bird sound and say it.", "lessons": [
    {"id": "13.1", "title": "Least and Greatest", "parts": [
     {"id": "13.1a", "title": "Put Number Cards in Order", "kind": "warm-up", "format": "screen", "guide": "Guide p. 169", "purpose": "Putting the numbers 0 to 10 in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order, from zero, as quickly as you can?"}, {"do": "She drags them into the row."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to mix them up and try again. Do this a few times."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if she likes it, she can try to be a little quicker each time. There's no clock."}]}
     ]},
     {"id": "13.1b", "title": "Put 3 Numbers in Order from Least to Greatest", "kind": "activity", "format": "screen", "guide": "Guide pp. 169–170", "purpose": "Least and greatest, and putting three numbers in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Two animals had a hopping contest. Bunny hopped four times. Can you hop four times?"}, {"do": "Then:"}, {"say": "Frog hopped seven times. Can you hop seven times?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you find the cards for how many times each one hopped?"}, {"do": "She drags the four and the seven."}, {"say": "Who hopped more?"}, {"answer": "Frog."}, {"say": "Who hopped fewer?"}, {"answer": "Bunny."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Then Kangaroo hopped ten times!"}, {"do": "She hops ten times and finds the ten card."}, {"say": "Who hopped the greatest number of times?"}, {"answer": "Kangaroo."}, {"say": "Who hopped the least?"}, {"answer": "Bunny."}], "n": 3},
      {"kind": "step", "parts": [{"say": "When we compare three numbers, the smallest one is the least, and the biggest one is the greatest."}, {"do": "Put the four, seven and ten in order, least on the left."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two, eight and three."}, {"say": "Can you put these in order from least to greatest? Which is least? Which is greatest?"}, {"answer": "Two, three, eight. Two is least, and eight is greatest."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four, seven and zero; ten, eight and six; and two, one and three."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "if she's unsure, ask which number comes first when we count. That one is least. Or tap **Blocks** to put blocks on each card."}]}
     ]},
     {"id": "13.1c", "title": "Least and Greatest", "kind": "workbook", "format": "screen", "guide": "Guide p. 170", "workbook": "Workbook p. 49", "purpose": "Writing 5, and finding the least and greatest numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me** if she'd like to see five again."}, {"say": "Let's trace five, five times. Say it each time you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each box, draw a circle around the number that's greatest. Put an X on the number that's least."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "13.2", "title": "Least to Greatest Game", "parts": [
     {"id": "13.2a", "title": "Count Forwards and Backwards", "kind": "warm-up", "format": "screen", "guide": "Guide p. 171", "purpose": "Counting forward to 10 and backward from 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order from zero to ten?"}, {"do": "She drags them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you say them from least to greatest?"}, {"do": "She points and says them from zero to ten."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Now can you say them from greatest to least?"}, {"do": "She points and says them from ten to zero."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Count back**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "counting backward is new. The cards help her see what comes next."}]}
     ]},
     {"id": "13.2b", "title": "Put 4 Numbers in Order from Least to Greatest", "kind": "activity", "format": "screen", "guide": "Guide pp. 171–172", "purpose": "Putting four numbers in order.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the four cards: seven, four, nine and one."}, {"say": "Which number is least?"}, {"answer": "One."}, {"say": "Which is greatest?"}, {"answer": "Nine."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's put them in order from least to greatest. One comes first, because it's least."}, {"do": "Drag the one into the first spot."}, {"say": "Which comes next?"}, {"answer": "Four."}, {"say": "And then?"}, {"answer": "Seven."}, {"say": "And which is greatest?"}, {"answer": "Nine."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four more cards if she'd like."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she isn't sure, she can find each card in the row from zero to ten at the top. The one closest to zero is least."}]}
     ]},
     {"id": "13.2c", "title": "Play Least to Greatest", "kind": "activity", "format": "screen", "guide": "Guide pp. 172–173", "purpose": "Playing cards in order from least to greatest.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play a game called Least to Greatest. We each have four cards."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Start: play the least card in your hand. A new card comes to you from the pile."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now you play a card that's greater than mine. It doesn't have to be the very next number."}, {"do": "She taps a card."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Take turns. If she can't play a greater card, she taps **Pass**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "When neither of you can play, whoever played the last card in the row takes the whole row. The other person starts a new row with their least card."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Keep going until the pile is gone and no one can play."}], "n": 6},
      {"kind": "check", "parts": [{"do": "tap **Check** to light the cards she can play."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "use the words as you play. \"My six is less than your nine. Your nine is the greatest so far.\""}]}
     ]},
     {"id": "13.2d", "title": "What Number Comes Next?", "kind": "workbook", "format": "screen", "guide": "Guide p. 173", "workbook": "Workbook p. 50", "purpose": "Reviewing numbers, and what comes next.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eight, five, nine, ten and three. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "These numbers are in order from least to greatest. Can you say them out loud? What number comes next? Write it in the space."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she forgets how to write a number, it's in the traced row at the top."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "13.3", "title": "Put Ages in Order", "parts": [
     {"id": "13.3a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 174", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make Ten Go Fish. Choose a card in your hand, and ask me for the card that makes ten with it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If I have it, I give it to you. If I don't, I say,"}, {"say": "Go fish!"}, {"do": "and you take a card from the pond."}], "n": 2},
      {"kind": "step", "parts": [{"do": "When she makes a pair, it goes on the table in front of her. Take turns until all the cards are matched."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if she isn't sure which card to ask for, she can build her card on the ten-frame and count the empty boxes."}]}
     ]},
     {"id": "13.3b", "title": "Put Ages in Order from Least to Greatest", "kind": "activity", "format": "screen", "guide": "Guide pp. 174–175", "purpose": "Putting ages in order from youngest to oldest.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order from zero to ten?"}, {"do": "She drags them into the row."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How old are you? Can you point to your age?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the six children's cards."}, {"say": "The card with the star is you."}, {"do": "If it doesn't show her age, set it under **Her age**."}, {"say": "These are some other children. How old is each one?"}, {"do": "If you like, name children she knows who are those ages."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you put the cards in order, from the youngest to the oldest?"}, {"do": "She drags them into a row."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Who is the youngest? Who is the oldest? Whose age is least? Whose age is greatest?"}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Turn around**."}, {"say": "Now can you put them in order from the oldest to the youngest?"}], "n": 7},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "if it's hard, ask where each age is in the row from zero to ten."}]}
     ]},
     {"id": "13.3c", "title": "What Number Comes Before?", "kind": "workbook", "format": "screen", "guide": "Guide p. 175", "workbook": "Workbook p. 51", "purpose": "Reviewing numbers, and finding the missing number in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, three, seven, four and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "These are in order from least to greatest. Say them out loud. Which number is missing? Write it in the space."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "some spaces are at the end, some in the middle and one at the start. Saying the numbers out loud helps her hear the gap."}]}
     ]}
    ]},
    {"id": "13.4", "title": "Greatest to Least Game", "parts": [
     {"id": "13.4a", "title": "Count Forward and Backward", "kind": "warm-up", "format": "screen", "guide": "Guide p. 176", "purpose": "Counting forward and backward from any number to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the cards in order from zero to ten, from left to right?"}, {"do": "She drags them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you count forward from six to ten?"}, {"answer": "Six, seven, eight, nine, ten."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to count forward from three to ten, then from nine to ten."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Can you count backward from ten to zero?"}, {"answer": "Ten, nine, eight, seven, six, five, four, three, two, one, zero."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Count back**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to count backward from ten to three, then from seven to two."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "if it's hard, she can point to each card as she counts."}]}
     ]},
     {"id": "13.4b", "title": "Put 4 Numbers in Order from Greatest to Least", "kind": "activity", "format": "screen", "guide": "Guide pp. 176–177", "purpose": "Putting four numbers in order from greatest to least.", "lines": [
      {"kind": "step", "parts": [{"say": "Today we'll do the opposite. Can you put the cards in order from ten down to zero, from left to right?"}, {"do": "She drags them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the four cards: eight, five, ten and zero."}, {"say": "Which is greatest?"}, {"answer": "Ten."}, {"say": "Which is least?"}, {"answer": "Zero."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's put them in order from greatest to least. Ten comes first."}, {"do": "Drag the ten to the first spot."}, {"say": "Which comes next?"}, {"answer": "Eight."}, {"say": "And then?"}, {"answer": "Five."}, {"say": "And which is least?"}, {"answer": "Zero."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four more cards if she'd like."}], "n": 5}
     ]},
     {"id": "13.4c", "title": "Play Greatest to Least", "kind": "activity", "format": "screen", "guide": "Guide p. 177", "purpose": "Playing cards in order from greatest to least.", "lines": [
      {"kind": "step", "parts": [{"say": "This is like Least to Greatest, but backward. Now each card has to be less than the last one."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Start: play the greatest card in your hand."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you play a card that's less than mine?"}, {"do": "She taps a card, or taps **Pass** if she can't."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When neither of you can play, whoever played the last card takes the row. The other person starts a new row with their greatest card."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check** to light the cards she can play."}], "n": 5}
     ]},
     {"id": "13.4d", "title": "Numbers in Order from Greatest to Least", "kind": "workbook", "format": "screen", "guide": "Guide p. 177", "workbook": "Workbook p. 52", "purpose": "Writing 3, and joining numbers from greatest to least.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Show me** if she'd like to see three again."}, {"say": "Let's trace three, five times. Say it each time you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you join the numbers from greatest to least? Start at ten. The first line shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she says each number as she gets to it, counting back from ten."}]}
     ]}
    ]}
   ]},
   {"number": 14, "title": "1 or 2 More, 1 or 2 Less", "pages": "Guide pp. 179–190", "extras": "At snack time, ask what's one less than the crackers she has, then she eats one to check. Picture book: _Ten Flashing Fireflies_ by Philemon Sturges. Talk about one more as the fireflies go into the jar, and one less as they fly away.", "lessons": [
    {"id": "14.1", "title": "1 or 2 More with Objects", "parts": [
     {"id": "14.1a", "title": "Ordinal Numbers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 181", "purpose": "First, second, third, fourth and fifth.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the toy on the left."}, {"say": "This toy is first."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Which toy is second?"}, {"do": "She taps it. Then third, fourth and fifth."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]},
     {"id": "14.1b", "title": "1 or 2 More with Toys", "kind": "activity", "format": "screen", "guide": "Guide pp. 181–182", "purpose": "Finding 1 or 2 more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's pretend you have three toys."}, {"do": "Point to them."}, {"say": "Then you get one more."}, {"do": "Drag one more toy from the basket."}, {"say": "How many do you have now?"}, {"answer": "Four."}, {"say": "So one more than three is four."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "What is one more than two? Can you show me with the toys?"}, {"do": "She drags one more."}, {"answer": "Three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each question:"}, {"say": "What is one more than three?"}, {"answer": "Four."}, {"say": "What is one more than four?"}, {"answer": "Five."}, {"say": "What is one more than zero?"}, {"answer": "One."}, {"say": "What is two more than one?"}, {"answer": "Three."}, {"say": "What is two more than two?"}, {"answer": "Four."}, {"say": "What is two more than three?"}, {"answer": "Five."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "\"one more than three\" tells the change before the start, which is tricky at this age. Acting it out makes it make sense."}]}
     ]},
     {"id": "14.1c", "title": "Play Race to 10 on Ten-frames", "kind": "activity", "format": "screen", "guide": "Guide p. 182", "purpose": "Finding 1 or 2 more in a game.", "lines": [
      {"kind": "step", "parts": [{"say": "First, let's make cards for our game."}, {"do": "Tap **Write** to write a one on five cards and a two on five cards, or she writes some herself."}], "n": 1},
      {"kind": "step", "parts": [{"say": "In Race to Ten, we try to fill our ten-frame. Do you want the top one or the bottom one?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "On your turn, flip a card. If it's a one, add one block. If it's a two, add two blocks."}, {"do": "She taps the pile, then taps her frame to add blocks."}], "n": 3},
      {"kind": "step", "parts": [{"say": "You had six, and you got two more. Two more than six is eight."}, {"do": "Say your own turns the same way."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Take turns until a frame is full."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "blocks go in from the left without skipping a box, so the five and some more is easy to see."}]}
     ]},
     {"id": "14.1d", "title": "Find 1 or 2 More", "kind": "workbook", "format": "screen", "guide": "Guide p. 182", "workbook": "Workbook p. 53", "purpose": "Reviewing 6 to 10, and finding 1 or 2 more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Read the first sentence together."}, {"say": "One more than six is..."}, {"do": "She writes the answer."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Read the other two sentences together, and she writes each answer."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the lighter pompoms are the ones that were added."}]}
     ]}
    ]},
    {"id": "14.2", "title": "1 or 2 More with Tallies and Numbers", "parts": [
     {"id": "14.2a", "title": "Equal Tallies and Fingers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 183", "purpose": "Tallies, fingers and equal.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. Six tallies appear."}, {"say": "Can you hold up an equal number of fingers?"}, {"do": "She holds up six."}, {"say": "How many tallies did I draw?"}, {"answer": "Six."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for ten, seven, nine and eight tallies."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "six fingers as one whole hand and one more. That shows six is one more than five."}]}
     ]},
     {"id": "14.2b", "title": "Play Race to 10 with Tally Marks", "kind": "activity", "format": "screen", "guide": "Guide pp. 183–184", "purpose": "Finding 1 or 2 more with tallies.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Race to Ten again, but this time we each keep score with tallies on our own paper."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Flip a card. If it's a one, draw one tally. If it's a two, draw two tallies."}, {"do": "She taps the pile, then draws."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Remember, the fifth tally goes across. The tenth one does too."}], "n": 3},
      {"kind": "step", "parts": [{"say": "You had five, and you got one more. One more than five is six."}, {"do": "Say your own turns the same way."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Take turns until someone has ten tallies."}], "n": 6}
     ]},
     {"id": "14.2c", "title": "Find 1 or 2 More with Number Cards", "kind": "activity", "format": "screen", "guide": "Guide p. 184", "purpose": "Finding 1 or 2 more than a number.", "lines": [
      {"kind": "step", "parts": [{"do": "She taps the stack to turn over the top card."}, {"say": "What is one more than seven?"}, {"answer": "Eight."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each card in the stack."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When the stack is done, it comes back without the nine."}, {"say": "Now, what is two more than three?"}, {"answer": "Five."}, {"do": "Go through the stack again."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she isn't sure, build the number on the ten-frame and add a block."}]}
     ]},
     {"id": "14.2d", "title": "Draw 2 More Tallies", "kind": "workbook", "format": "screen", "guide": "Guide p. 184", "workbook": "Workbook p. 54", "purpose": "Reviewing 2, 4, 6, 8 and 10, and drawing 2 more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace two, four, six, eight and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw two more tallies in each box? Then finish the sentence."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "in the last box, the first new tally goes across, because it's the fifth."}]}
     ]}
    ]},
    {"id": "14.3", "title": "1 or 2 Less with Objects", "parts": [
     {"id": "14.3a", "title": "Count Backwards from 10¢", "kind": "warm-up", "format": "screen", "guide": "Guide p. 185", "purpose": "Coin values, and counting back from 10.", "lines": [
      {"kind": "step", "parts": [{"say": "A nickel is worth five cents, and a penny is worth one cent. How much are all these coins worth together?"}, {"answer": "Ten cents."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's count backward from ten cents. Each time we say a number, one penny goes in the dish."}, {"do": "Count slowly with her as she drags pennies:"}, {"say": "Ten, nine, eight, seven, six, five."}], "n": 2},
      {"kind": "step", "parts": [{"do": "At five cents:"}, {"say": "Now we only have the nickel. Let's trade it for five pennies."}, {"do": "Tap **Trade**. Keep counting:"}, {"say": "Four, three, two, one, zero."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** at any point to see how many cents are left."}], "n": 4}
     ]},
     {"id": "14.3b", "title": "1 or 2 Less with Toys", "kind": "activity", "format": "screen", "guide": "Guide pp. 185–186", "purpose": "Finding 1 or 2 less.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's pretend you have five toys. Then you give one to a friend."}, {"do": "Drag one toy into the friend's basket."}, {"say": "How many do you have now?"}, {"answer": "Four."}, {"say": "So one less than five is four."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "What is one less than four? Can you show me with the toys?"}, {"do": "She drags one away."}, {"answer": "Three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each question:"}, {"say": "What is one less than three?"}, {"answer": "Two."}, {"say": "What is one less than two?"}, {"answer": "One."}, {"say": "What is one less than one?"}, {"answer": "Zero."}, {"say": "What is two less than five?"}, {"answer": "Three."}, {"say": "What is two less than three?"}, {"answer": "One."}, {"say": "What is two less than four?"}, {"answer": "Two."}], "n": 4}
     ]},
     {"id": "14.3c", "title": "Play Race to 0 on Ten-frames", "kind": "activity", "format": "screen", "guide": "Guide p. 186", "purpose": "Finding 1 or 2 less in a game.", "lines": [
      {"kind": "step", "parts": [{"say": "This is Race to Zero. It's the opposite of Race to Ten. Our frames start full, and we try to empty them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Do you want the top one or the bottom one?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "On your turn, flip a card. If it's a one, take off one block. If it's a two, take off two."}, {"do": "Blocks come off from the right."}], "n": 3},
      {"kind": "step", "parts": [{"say": "You had seven, and you took off two. Two less than seven is five."}, {"do": "Say your own turns the same way."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Take turns until a frame is empty."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "taking blocks off from the right keeps the five and some more easy to see."}]}
     ]},
     {"id": "14.3d", "title": "Find 2 Less", "kind": "workbook", "format": "screen", "guide": "Guide p. 186", "workbook": "Workbook p. 55", "purpose": "Reviewing 1, 3, 5, 7 and 9, and finding 2 less.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, three, five, seven and nine. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Two blocks are crossed out on each frame. Two less than five is..."}, {"do": "She writes the answer."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Read the other two sentences together, and she writes each answer."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "14.4", "title": "1 or 2 Less with Tallies and Numbers", "parts": [
     {"id": "14.4a", "title": "Draw Shapes", "kind": "warm-up", "format": "screen", "guide": "Guide p. 187", "purpose": "Drawing shapes, and counting sides and angles.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you draw a circle?"}, {"do": "She draws in the first space. Tap **Show me** if she'd like to see one first."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many sides does a circle have? How many angles?"}, {"answer": "None."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with a triangle"}, {"answer": "three sides, three angles"}, {"do": ", a square"}, {"answer": "four and four"}, {"do": "and a rectangle"}, {"answer": "four and four"}, {"do": "."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "wobbly shapes are fine. What matters is that she thinks about the sides and corners."}]}
     ]},
     {"id": "14.4b", "title": "Play Race to 0 with Tally Marks", "kind": "activity", "format": "screen", "guide": "Guide p. 188", "purpose": "Finding 1 or 2 less with tallies.", "lines": [
      {"kind": "step", "parts": [{"say": "We each have ten straws, laid out like tallies. Two bundles of five."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Flip a card. If it's a one, take away one straw. If it's a two, take away two."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Take the straw across the top first, then the straws standing up, starting at the right."}], "n": 3},
      {"kind": "step", "parts": [{"say": "You had nine, and you took away two. Two less than nine is seven."}, {"do": "Say your own turns the same way."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Take turns until someone has no straws left."}], "n": 6},
      {"kind": "step", "parts": [{"do": "If you have real straws or toothpicks, set them out and play it on the table."}], "n": 7}
     ]},
     {"id": "14.4c", "title": "Find 1 or 2 Less with Number Cards", "kind": "activity", "format": "screen", "guide": "Guide p. 188", "purpose": "Finding 1 or 2 less than a number.", "lines": [
      {"kind": "step", "parts": [{"do": "She taps the stack to turn over the top card."}, {"say": "What is one less than seven?"}, {"answer": "Six."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each card in the stack."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When the stack is done, it comes back without the one."}, {"say": "Now, what is two less than three?"}, {"answer": "One."}, {"do": "Go through the stack again."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "one or two less is often harder than more. If she isn't sure, build the number on the ten-frame and take off a block."}]}
     ]},
     {"id": "14.4d", "title": "Find 2 Less", "kind": "workbook", "format": "screen", "guide": "Guide p. 189", "workbook": "Workbook p. 56", "purpose": "Reviewing 2, 4, 6, 8 and 10, and seeing a pattern of 2 less.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace two, four, six, eight and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many marbles are on each ten-frame? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Look at the frames from the top. Each one has two less than the one above it."}], "n": 4}
     ]}
    ]}
   ]}
  ]},
  {"number": 5, "title": "Addition", "pages": "Guide pp. 193–228", "checkpoint": {"pages": "Guide p. 228", "text": "Most children at this point understand adding as putting two groups together, can write a simple equation with plus and equals for a small story, and can show an equation with objects, a drawing or blocks. They can add zero, one or two to most numbers under ten in their heads, though many still use blocks for some, especially adding two, and they can find sums up to ten with blocks on the ten-frame. Before Unit 6, she should already see amounts from 0 to 10 as tallies, fingers or on the ten-frame without counting, and read the numerals 0 to 10. If either is still hard, spend a few days on review games first: Race to 10 with Tally Marks (14.2), Equal Numbers of Tallies (12.3), Equal Tallies and Fingers (15.3) or Draw Tallies (17.3) for tallies; Ten-Frame Flash (5.1), How Many Cents? (5.4), Fast Fingers (6.1) or Race to 10 on Ten-frames (14.1) for amounts; and Name Written Numerals (5.2), Number Relay (6.2) or Put Number Cards in Order (7.4) for numerals."}, "weeks": [
   {"number": 15, "title": "Addition", "pages": "Guide pp. 194–205", "extras": "Make her an Addition Detective: whenever she sees two groups come together, like more apples going into a bag or more chairs at the table, she calls out \"Addition!\" Picture book: _If You Were a Plus Sign_ by Trisha Speed Shaskan.", "lessons": [
    {"id": "15.1", "title": "Introduce Addition", "parts": [
     {"id": "15.1a", "title": "Play Simon Says", "kind": "warm-up", "format": "card", "guide": "Guide p. 196", "purpose": "Practicing left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which one makes an L?"}, {"answer": "Her left hand."}, {"do": "Point to the sign on the card."}, {"say": "The right hand is red. The left hand is yellow, like a lemon."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's play Simon Says. Only do it when I say Simon says."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Give about ten directions. Start some with"}, {"say": "Simon says"}, {"do": "and some without, and use left or right in many, like"}, {"say": "Simon says touch your left ear"}, {"do": "or"}, {"say": "Raise your right hand."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if she isn't sure which side is which, she can look at the sign. That's what it's for."}]}
     ]},
     {"id": "15.1b", "title": "Add without Numbers", "kind": "activity", "format": "screen", "guide": "Guide pp. 196–197", "purpose": "Adding means putting more with what's already there.", "lines": [
      {"kind": "step", "parts": [{"say": "Today we're learning a big math word: add. When we put two groups together, we add."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Pencils under **Show**."}, {"say": "Here are some pencils in a cup. Can you add some more pencils?"}, {"do": "She drags pencils into the cup."}, {"say": "Now there are more pencils in the cup."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Try a few more under **Show**: Water, Books, Tower, Clay or Crackers. Each time:"}, {"say": "Can you add some more?"}, {"do": "Then:"}, {"say": "Now there's more."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"say": "What else do we add every day?"}, {"do": "Act out one or two of her ideas if you have time."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "there are no numbers today. The idea is only that adding means putting more in."}]}
     ]},
     {"id": "15.1c", "title": "Add with Numbers", "kind": "activity", "format": "screen", "guide": "Guide p. 197", "purpose": "Adding two groups, and the word plus.", "lines": [
      {"kind": "step", "parts": [{"say": "We can add with numbers too. Here are two blocks. Can you add three blocks over here?"}, {"do": "She drags three blocks a little apart from the two."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks are there now?"}, {"answer": "Five."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to the two, then the three, then all of them."}, {"say": "Plus means put together. Two blocks plus three blocks equal five blocks."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four and one, three and three, five and two, and four and zero."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "for four and zero, she adds nothing, and there are still four."}]}
     ]},
     {"id": "15.1d", "title": "Addition Drawings", "kind": "workbook", "format": "screen", "guide": "Guide p. 197", "workbook": "Workbook p. 57", "purpose": "Reviewing 6 to 10, and adding by drawing.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This snowman needs one more button. Can you draw it?"}, {"do": "Then:"}, {"say": "How many buttons does the snowman have now?"}, {"answer": "Three."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you add two cookies to the plate? How many cookies now?"}, {"answer": "Seven."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Can you add three blocks to the tower? How many blocks now?"}, {"answer": "Seven."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Add zero candles to the cake. How many candles now?"}, {"answer": "Five."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "adding zero candles means drawing nothing at all. Let her enjoy the joke."}]}
     ]}
    ]},
    {"id": "15.2", "title": "The Plus Sign", "parts": [
     {"id": "15.2a", "title": "Ordinal Numbers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 198", "purpose": "Reviewing first, second, third, fourth and fifth.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the toy on the left."}, {"say": "This toy is first."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Which toy is second?"}, {"do": "She taps it. Then third, fourth and fifth."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**, and say the words together as each toy lights."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Leave the toys out for the next activity."}], "n": 4}
     ]},
     {"id": "15.2b", "title": "Introduce Plus Sign", "kind": "activity", "format": "screen", "guide": "Guide pp. 198–199", "purpose": "The plus sign means put two groups together.", "lines": [
      {"kind": "step", "parts": [{"say": "What signs do you see on the road?"}, {"answer": "A stop sign, a street sign or a speed limit sign."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Math has signs too."}, {"do": "Tap **Write**, and a plus sign writes itself on the card."}, {"say": "This is the plus sign. It means put two groups together."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's say you have three toys."}, {"do": "Point to the three."}, {"say": "Then you get two more."}, {"do": "Tap **Next round**, and two more slide in with a space between."}, {"say": "So you have three toys plus two toys."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**, and the cards slide in under the toys. Point to each card."}, {"say": "This is how we write it. We read it: three plus two."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many animals are there in all?"}, {"answer": "Five."}, {"say": "So three plus two equals five."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6}
     ]},
     {"id": "15.2c", "title": "Act Out Word Problems", "kind": "activity", "format": "screen", "guide": "Guide p. 199", "purpose": "Acting out a story, then writing it with numbers and the plus sign.", "lines": [
      {"kind": "step", "parts": [{"say": "What if you had one toy, and then you got three more for your birthday? Can you show me with the toys?"}, {"do": "She drags one toy to the mat, then three more a little apart."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you put the cards under the toys to show it?"}, {"do": "She drags the 1 card, the plus card and the 3 card into the row."}, {"answer": "1 + 3."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many animals are there in all?"}, {"answer": "Four."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the next stories:"}, {"say": "You had one toy and bought two more."}, {"answer": "1 + 2, three in all."}, {"say": "You had four toys and a friend gave you one more."}, {"answer": "4 + 1, five in all."}, {"say": "You had four toys and didn't get any more."}, {"answer": "4 + 0, four in all."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the plus card stays in her card tray from now on."}]}
     ]},
     {"id": "15.2d", "title": "Write Numbers to Represent Addition", "kind": "workbook", "format": "screen", "guide": "Guide p. 199", "workbook": "Workbook p. 58", "purpose": "Reviewing 1 to 5, and writing numbers for two groups.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many snowflakes are in this group? And this group? Write the numbers. The first one shows you how."}], "n": 2},
      {"kind": "step", "parts": [{"do": "After each box:"}, {"say": "Two snowflakes plus four more snowflakes. How many in all?"}, {"answer": "Six."}, {"do": "The others are five, nine and seven."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "each number goes under its own group, on the same side."}]}
     ]}
    ]},
    {"id": "15.3", "title": "The Equals Sign", "parts": [
     {"id": "15.3a", "title": "Equal Tallies and Fingers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 200", "purpose": "Seeing tallies and fingers as five and some more.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**, and six tallies draw themselves."}, {"say": "Can you hold up the same number of fingers?"}, {"answer": "Six."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she doesn't show five on one hand and one on the other, show her."}, {"say": "Five, and one more."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many tallies did I draw?"}, {"answer": "Six."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for ten, seven, nine and eight tallies."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the fifth tally goes across the four before it, so each group of five is easy to see."}]}
     ]},
     {"id": "15.3b", "title": "Introduce Equals Sign", "kind": "activity", "format": "screen", "guide": "Guide pp. 200–201", "purpose": "The equals sign means both sides are the same amount.", "lines": [
      {"kind": "step", "parts": [{"say": "The plus sign tells us to do something: put groups together. Today's sign is different."}, {"do": "Tap **Write**, and an equals sign writes itself on the card."}, {"say": "This is the equals sign. It tells us two amounts are the same."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the cards: one, plus, two, equals."}, {"say": "Let's show one plus two with fingers."}, {"do": "Hold up one finger on one hand and two on the other, then bring your hands together."}, {"say": "One finger and two fingers make three fingers. So one plus two is the same as three. One plus two equals three."}, {"do": "She drags the 3 card into the space."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Can you show three plus two with your fingers?"}, {"do": "She shows it."}, {"say": "Which card goes after the equals sign?"}, {"do": "She drags it."}, {"answer": "Five."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one plus one"}, {"answer": "two"}, {"do": ", four plus zero"}, {"answer": "four"}, {"do": ", three plus three"}, {"answer": "six"}, {"do": "and one plus four"}, {"answer": "five"}, {"do": "."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she calls the equals sign \"the answer is coming,\" say it again: both sides are the same amount."}]}
     ]},
     {"id": "15.3c", "title": "Addition", "kind": "workbook", "format": "screen", "guide": "Guide p. 201", "workbook": "Workbook p. 59", "purpose": "Reviewing numbers, and writing equations for fingers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace two, three, five, nine and four. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many fingers does this hand show? And this one? And all together? Write the numbers. The first row shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "15.4", "title": "Equations", "parts": [
     {"id": "15.4a", "title": "Play Make 10 Memory", "kind": "warm-up", "format": "screen", "guide": "Guide p. 202", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play memory. We're looking for two cards that make ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over two cards."}, {"say": "Do they make ten?"}, {"do": "If they do, she keeps them. If not, they turn back over."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until all the pairs are found."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]},
     {"id": "15.4b", "title": "Introduce Equations", "kind": "activity", "format": "screen", "guide": "Guide p. 202", "purpose": "An equation says two amounts are equal.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "Can you use your fingers to show four plus two equals six?"}, {"do": "She holds up four and two."}, {"say": "What does it mean?"}, {"answer": "Four and two make six."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Four plus two equals six is called an equation. Equation starts like equals, because an equation tells us two amounts are equal. Every equation has an equals sign."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she doesn't need to remember the word equation yet. You'll keep using it."}]}
     ]},
     {"id": "15.4c", "title": "Create Equations", "kind": "activity", "format": "screen", "guide": "Guide pp. 203–204", "purpose": "Writing an equation for a plate of crackers, and adding in either order.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play restaurant. These blocks are crackers. I'm the customer, and you're the server. May I please have four triangle crackers and three square crackers?"}, {"do": "She drags them onto the plate and slides it over to you."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many triangle crackers?"}, {"answer": "Four."}, {"say": "Square crackers?"}, {"answer": "Three."}, {"say": "How many crackers in all?"}, {"answer": "Seven."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's make an equation for my plate."}, {"do": "Drag the cards into the row: 4 + 3 = 7."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Ask about each part."}, {"say": "What does the four stand for?"}, {"answer": "The four triangles."}, {"say": "The three?"}, {"answer": "The three squares."}, {"say": "The seven?"}, {"answer": "All seven crackers."}, {"say": "What does the plus sign mean?"}, {"answer": "Putting the four and the three together."}, {"say": "What does the equals sign mean?"}, {"answer": "Four plus three is the same as seven."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Swap the 4 and 3 cards."}, {"say": "Here's another way to write it. The three is still the squares, and the four is still the triangles. We just added them in a different order."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the next orders: five triangles and one square, three triangles and five squares, four triangles and four squares. She serves each one and makes its equation with the cards."}, {"answer": "5 + 1 = 6, 3 + 5 = 8, 4 + 4 = 8, or the numbers the other way around."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "adding in either order is just a first look. She doesn't need to understand why yet."}]}
     ]},
     {"id": "15.4d", "title": "Addition", "kind": "workbook", "format": "screen", "guide": "Guide p. 204", "workbook": "Workbook p. 60", "purpose": "Reviewing 6 to 10, and finding totals in pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to the first picture and its equation."}, {"say": "Five red birds plus two blue birds. How many birds in all? Write the number after the equals sign."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She does the rest the same way."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 16, "title": "Many Ways to Show Addition", "pages": "Guide pp. 206–217", "extras": "After Lesson 16.1, leave the 5 + 3 = 8 cards somewhere you'll see them, and find a new way to show it each day, like going down the slide five times and then three more, or a group of five stuffed animals joined by three. Picture book: _Domino Addition_ by Lynette Long.", "lessons": [
    {"id": "16.1", "title": "Show One Equation Many Ways", "parts": [
     {"id": "16.1a", "title": "Find 1 or 2 More with Number Cards", "kind": "warm-up", "format": "screen", "guide": "Guide p. 208", "purpose": "Finding 1 more and 2 more than a number.", "lines": [
      {"kind": "step", "parts": [{"say": "Turn over a card. What number is one more?"}, {"do": "She taps a card. If it's four:"}, {"answer": "Five."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she isn't sure, she can put that many blocks on the ten-frame and add one more."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "She turns over the cards one at a time."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick 2 more under **More**. The cards mix again, without the nine."}, {"say": "Now what number is two more?"}], "n": 5}
     ]},
     {"id": "16.1b", "title": "Show 5 + 3 = 8 in Many Ways", "kind": "activity", "format": "screen", "guide": "Guide pp. 208–210", "purpose": "One equation can show many different things.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "What does this equation say?"}, {"answer": "Five plus three equals eight."}, {"say": "What does the plus sign mean?"}, {"answer": "Put two groups together."}, {"say": "And the equals sign?"}, {"answer": "Five plus three is the same as eight."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Counters under **Show**."}, {"say": "Can you show five plus three with blocks?"}, {"do": "She makes a group of five and a group of three, then slides them together."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you show it with your fingers?"}, {"answer": "Five on one hand, three on the other."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How could you show it with jumps?"}, {"answer": "Five jumps, then three more."}, {"say": "Let's try!"}, {"do": "Then:"}, {"say": "You jumped five times and three more, so you jumped eight times."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How about taps on the table?"}, {"do": "She taps five times, then three more."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Pick Vase."}, {"say": "I drew five red flowers. I'll make the rest orange. How many orange flowers should I draw?"}, {"answer": "Three."}, {"do": "She taps to add them."}], "n": 6},
      {"kind": "step", "parts": [{"say": "How many flowers are in the vase?"}, {"answer": "Eight."}], "n": 7},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 8}
     ]},
     {"id": "16.1c", "title": "Draw a Picture to Match an Equation", "kind": "workbook", "format": "screen", "guide": "Guide p. 210", "workbook": "Workbook p. 61", "purpose": "Drawing a picture for an equation.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace zero, five, eight, two and three. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw a picture that shows five plus three equals eight?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she wants an idea:"}, {"say": "You could draw five red apples and three green apples."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** to see one idea."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "any picture of five and three more is right. Ask her to tell you about hers."}]}
     ]}
    ]},
    {"id": "16.2", "title": "Add Parts of a Group", "parts": [
     {"id": "16.2a", "title": "Hidden Coins", "kind": "warm-up", "format": "screen", "guide": "Guide p. 211", "purpose": "Coin values, and the amounts that make 10 cents.", "lines": [
      {"kind": "step", "parts": [{"say": "A nickel is worth five cents, and a penny is worth one cent. How much are all these coins worth?"}, {"answer": "Ten cents."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Hide**. A hand covers one penny."}, {"say": "How many cents are hiding?"}, {"answer": "One cent."}, {"say": "How many cents can you see?"}, {"answer": "Nine cents."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the hand to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to hide a different number of pennies each time, and sometimes none or all of the coins."}], "n": 4}
     ]},
     {"id": "16.2b", "title": "Create Equations to Match Parts of a Group", "kind": "activity", "format": "screen", "guide": "Guide pp. 211–212", "purpose": "Writing different equations about one picture, and the word total.", "lines": [
      {"kind": "step", "parts": [{"say": "Here's a story. Wesley and his mom made ten cookies."}, {"do": "Point to the ten cookies."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Wesley put green frosting on two cookies and red frosting on three. Can you help?"}, {"do": "She taps two cookies with the green frosting and three with the red."}], "n": 2},
      {"kind": "step", "parts": [{"say": "He put sprinkles on the rest: green sprinkles on four cookies and red sprinkles on one."}, {"do": "She taps to add them."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How many cookies have green sprinkles?"}, {"answer": "Four."}, {"say": "Red sprinkles?"}, {"answer": "One."}, {"say": "How many have sprinkles in all?"}, {"answer": "Five."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you make an equation with the cards to show the cookies with sprinkles?"}, {"answer": "4 + 1 = 5, or 1 + 4 = 5."}, {"say": "Five is the total number of cookies with sprinkles."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the next questions."}, {"say": "Make an equation for the cookies with frosting."}, {"answer": "3 + 2 = 5, or 2 + 3 = 5."}, {"say": "For the cookies with something green."}, {"answer": "2 + 4 = 6, or 4 + 2 = 6."}, {"say": "For the cookies with something red."}, {"answer": "3 + 1 = 4, or 1 + 3 = 4."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "if she counts cookies the question isn't about, tap **Cover** to lay paper over the ones she doesn't need."}]}
     ]},
     {"id": "16.2c", "title": "Write Equations to Match Pictures", "kind": "workbook", "format": "screen", "guide": "Guide p. 212", "workbook": "Workbook p. 62", "purpose": "Reviewing numbers, and writing equations for pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, three, one, four and seven. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many balloons are in each bunch, and how many in all? Write the equation. The gray numbers show you how."}], "n": 2},
      {"kind": "step", "parts": [{"say": "The numbers in the equation should match the picture."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "16.3", "title": "Use Pictures to Solve Addition Problems", "parts": [
     {"id": "16.3a", "title": "Least to Greatest Game", "kind": "warm-up", "format": "screen", "guide": "Guide p. 213", "purpose": "Comparing numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Least to Greatest. Play a card that's greater than the last one."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Take turns. When no one can play a greater card, whoever played the last card takes the row."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Use the words greater, less, greatest and least as you play."}], "n": 3}
     ]},
     {"id": "16.3b", "title": "Draw Pictures and Write Equations to Match Word Problems", "kind": "activity", "format": "screen", "guide": "Guide pp. 213–214", "purpose": "Drawing a story, then writing its equation.", "lines": [
      {"kind": "step", "parts": [{"say": "Listen and picture it in your head. Four brown birds were sitting on a branch. Then three black birds landed on the branch too."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you draw it? Use the right colors and the right number of birds."}, {"do": "She draws."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many birds are on the branch now?"}, {"answer": "Seven."}, {"say": "What equation goes with your picture?"}, {"do": "She writes it on the lines under her drawing."}, {"answer": "4 + 3 = 7, or 3 + 4 = 7."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each new story, with a fresh sheet:"}, {"say": "Two leaves fell off a tree, and then two more fell."}, {"answer": "Four leaves; 2 + 2 = 4."}, {"say": "I checked out four picture books and one chapter book at the library."}, {"answer": "Five books; 4 + 1 = 5, or 1 + 4 = 5."}, {"say": "I have some candy. Two pieces are red and five are yellow."}, {"answer": "Seven pieces; 2 + 5 = 7, or 5 + 2 = 7."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if writing the equation is hard, tap **Number cards** and she can lay cards instead. Her drawings are saved for the next lesson."}]}
     ]},
     {"id": "16.3c", "title": "Write Equations to Match Pictures", "kind": "workbook", "format": "screen", "guide": "Guide p. 214", "workbook": "Workbook p. 63", "purpose": "Reviewing 1 to 5, and writing equations for pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many balloons are in each bunch, and how many in all? Write the equation. The first one shows you how."}], "n": 2},
      {"kind": "step", "parts": [{"say": "The numbers should match the picture."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "16.4", "title": "Use Counters to Solve Addition Problems", "parts": [
     {"id": "16.4a", "title": "War Card Game", "kind": "warm-up", "format": "screen", "guide": "Guide p. 215", "purpose": "Comparing numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play War. We each turn over a card. The greater number takes both cards."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over her card, then you turn over yours."}, {"say": "Which is greater?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "If the cards are the same, you each turn over another card."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Play until both piles are used up."}], "n": 4}
     ]},
     {"id": "16.4b", "title": "Use Counters to Model Addition Problems", "kind": "activity", "format": "screen", "guide": "Guide pp. 215–216", "purpose": "Using counters to stand for a story, then for an equation.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to her bird picture."}, {"say": "What does the four match?"}, {"answer": "The four brown birds."}, {"say": "The three?"}, {"answer": "The three black birds."}, {"say": "The seven?"}, {"answer": "All seven birds."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Today, blocks will stand for the birds."}, {"do": "Tap **Next round**."}, {"say": "Here are four light blocks for the brown birds, and three dark blocks for the black birds."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Four blocks plus three blocks equal seven blocks, just like four birds plus three birds equal seven birds."}], "n": 3},
      {"kind": "step", "parts": [{"say": "We can use blocks even without a story."}, {"do": "Tap **Next round**, then **Write**, and two plus three equals writes itself on the paper."}, {"say": "Can you show it with blocks?"}, {"do": "She makes a group of two light blocks and three dark blocks, then slides them together."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many blocks are there in all?"}, {"answer": "Five."}, {"say": "So five goes after the equals sign, because five is the same as two plus three."}, {"do": "She writes it, or tap **Write**."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 5 + 2"}, {"answer": "7"}, {"do": ", 2 + 2"}, {"answer": "4"}, {"do": ", 8 + 0"}, {"answer": "8"}, {"do": ", 3 + 3"}, {"answer": "6"}, {"do": ", 4 + 3"}, {"answer": "7"}, {"do": "and 5 + 5"}, {"answer": "10"}, {"do": "."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "the two colors keep the two groups easy to see."}]}
     ]},
     {"id": "16.4c", "title": "Use Counters to Solve Addition Problems", "kind": "workbook", "format": "screen", "guide": "Guide p. 216", "workbook": "Workbook p. 64", "purpose": "Reviewing 5 to 9, and solving equations with counters.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, six, seven, eight and nine. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Tap **Counters** to open the blocks beside the page."}, {"say": "For five plus four, can you make a group of five and a group of four, and put them together?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "She writes each total."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 17, "title": "Addition Practice", "pages": "Guide pp. 218–227", "extras": "Add small amounts as they come up, like six shoes on the mat and two more set down beside them. How many now? Picture book: _Quack and Count_ by Keith Baker.", "lessons": [
    {"id": "17.1", "title": "Add on the Ten-Frame", "parts": [
     {"id": "17.1a", "title": "Write Numbers 0-5", "kind": "warm-up", "format": "screen", "guide": "Guide p. 219", "purpose": "Writing the numbers 0 to 5, and making more number cards.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. A zero writes itself on your card."}, {"say": "Can you write zero on your card?"}, {"do": "She writes it on the lines."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for one through five, in order. These cards join her number cards."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If that's too much writing, she can trace your card with her finger, or tap **Faint number** for a number to trace."}], "n": 3}
     ]},
     {"id": "17.1b", "title": "Add on the Ten-Frame", "kind": "activity", "format": "screen", "guide": "Guide pp. 219–220", "purpose": "Using the ten-frame to find a sum, and adding zero.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**, and three plus four equals writes itself on the paper."}, {"say": "Can you show it with blocks?"}, {"do": "She makes a group of three light blocks and four dark blocks."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's put them on the ten-frame, so we can see how many without counting."}, {"do": "Tap **Onto frame**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "So, what does three plus four equal?"}, {"answer": "Seven."}, {"do": "She writes 7 after the equals sign."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 2 + 6"}, {"answer": "8"}, {"do": ", 7 + 3"}, {"answer": "10"}, {"do": ", 4 + 5"}, {"answer": "9"}, {"do": "and 7 + 0"}, {"answer": "7"}, {"do": "."}], "n": 5},
      {"kind": "step", "parts": [{"do": "After the last one:"}, {"say": "Why does the seven stay the same when we add zero?"}, {"answer": "Because we didn't add anything."}, {"say": "What's six plus zero?"}, {"answer": "Six."}, {"say": "Ten plus zero?"}, {"answer": "Ten."}, {"say": "Four plus zero?"}, {"answer": "Four."}, {"say": "One million plus zero?"}, {"answer": "One million."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "on the frame, she can see the five and some more, so she doesn't need to count."}]}
     ]},
     {"id": "17.1c", "title": "Use the Ten-Frame to Solve Addition Problems", "kind": "workbook", "format": "screen", "guide": "Guide p. 220", "workbook": "Workbook p. 65", "purpose": "Reviewing numbers, and writing equations for ten-frames.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace seven, nine, three, eight and four. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many blue buttons? How many red buttons? How many in all? Write the equation. The gray numbers show you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "17.2", "title": "Add 0, 1, and 2", "parts": [
     {"id": "17.2a", "title": "Write Numbers 6-10", "kind": "warm-up", "format": "screen", "guide": "Guide p. 221", "purpose": "Writing the numbers 6 to 10, and making more number cards.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. A six writes itself on your card."}, {"say": "Can you write six on your card?"}, {"do": "She writes it on the lines."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for seven through ten, in order. Now she has four sets of number cards."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If that's too much writing, she can trace your card with her finger, or tap **Faint number** for a number to trace."}], "n": 3}
     ]},
     {"id": "17.2b", "title": "Play Race to 10", "kind": "activity", "format": "screen", "guide": "Guide pp. 221–222", "purpose": "Adding 0, 1 and 2, and saying the equation.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Race to Ten again. This time we'll say plus and equals for every turn. Which ten-frame do you want, the top or the bottom?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Show her a turn."}, {"say": "I have four, and I turned over a two. Four plus two equals six."}, {"do": "Add two blocks to your frame."}], "n": 2},
      {"kind": "step", "parts": [{"do": "On her turn, she taps the pile to turn over a card, taps to add that many blocks, and says her equation."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** to see that turn's equation."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Take turns until a frame is full. Tap **Next round** for a second game."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "a zero card means adding nothing. \"Six plus zero equals six.\""}]}
     ]},
     {"id": "17.2c", "title": "Add 0, 1, and 2", "kind": "workbook", "format": "screen", "guide": "Guide p. 222", "workbook": "Workbook p. 66", "purpose": "Reviewing 6 to 10, and adding 0, 1 and 2.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure, tap **Counters** and she can use the ten-frame."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she knows an answer, she doesn't need the blocks."}]}
     ]}
    ]},
    {"id": "17.3", "title": "Addition War", "parts": [
     {"id": "17.3a", "title": "Draw Tallies", "kind": "warm-up", "format": "screen", "guide": "Guide p. 223", "purpose": "Drawing up to 10 tallies.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap the stack to turn over a card."}, {"say": "Eight. Can you draw eight tallies on this card?"}, {"answer": "A group of five, and three more."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Turn over the next card. She draws on a new card each time, until every number from one to ten has its tally card."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the fifth and tenth tallies go across the four before them."}]}
     ]},
     {"id": "17.3b", "title": "Play Addition War", "kind": "activity", "format": "screen", "guide": "Guide pp. 223–224", "purpose": "Adding small numbers, and comparing sums.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Addition War. We each turn over two cards and add them. The bigger total takes all four cards."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She taps her pile to turn over two cards."}, {"say": "Three and two. What's three plus two?"}, {"answer": "Five."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Turn over yours."}, {"say": "I have four plus two. That equals six. Six is greater than five, so I take these."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If the totals are the same, you each turn over two more cards."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If she isn't sure of a sum, she puts the blocks on the ten-frame to find it."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Play until both piles are used up. Whoever has more cards wins. Tap **Next round** for a second game if there's time."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "no guessing. If she doesn't know a sum, the ten-frame finds it."}]}
     ]},
     {"id": "17.3c", "title": "Addition Practice", "kind": "workbook", "format": "screen", "guide": "Guide p. 224", "workbook": "Workbook p. 67", "purpose": "Reviewing numbers, and adding with 5.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace nine, six, ten, five and seven. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure, tap **Counters** and she can use the ten-frame."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "every problem has a five in it. On the ten-frame, that's a full five and some more."}]}
     ]}
    ]},
    {"id": "17.4", "title": "Addition War", "parts": [
     {"id": "17.4a", "title": "Extend an AABB Pattern", "kind": "warm-up", "format": "screen", "guide": "Guide p. 225", "purpose": "Continuing a pattern, and finding a missing piece.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the pattern."}, {"say": "Triangle, triangle, diamond, diamond, triangle, triangle. What comes next?"}, {"do": "She drags blocks to keep it going."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Close your eyes!"}, {"do": "Tap **Hide**. A card covers one block."}, {"say": "Open your eyes. Which block is under the card?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Hide** again a few times. It covers a different block each time."}], "n": 4}
     ]},
     {"id": "17.4b", "title": "Play Addition War", "kind": "activity", "format": "screen", "guide": "Guide p. 225", "purpose": "Adding small numbers, and comparing sums.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Addition War again. We each turn over two cards and add them. The bigger total takes all four cards."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Take turns as before. Each of you has a ten-frame to use if you aren't sure."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Play until both piles are used up. Tap **Next round** for a second game if there's time."}], "n": 4}
     ]},
     {"id": "17.4c", "title": "Solve Related Addition Problems", "kind": "workbook", "format": "screen", "guide": "Guide pp. 225–226", "workbook": "Workbook p. 68", "purpose": "Finding sums, and adding in either order.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace two, six, nine, seven and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer."}, {"do": "If she isn't sure, tap **Counters**."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When she's done, if she didn't notice that each box uses the same numbers twice, tap **Both ways**."}, {"say": "Four plus three and three plus four both equal seven. It doesn't matter which one we add first."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "some children see the pairs right away and some solve every one with blocks. Both are fine for now."}]}
     ]}
    ]}
   ]}
  ]},
  {"number": 6, "title": "Numbers to 20", "pages": "Guide pp. 229–272", "checkpoint": {"pages": "Guide p. 272", "text": "Most children at this point can count up to 20 things carefully, in order, and count back from 20. They can show amounts to 20 with fingers, tallies or blocks on two ten-frames; some see 16 as 10 and 6 right away, and others count on from 10. They are starting to write and read 11 to 20, and many still mix up the order of the digits without a model to look at. They know a dime is 10¢ but may need help adding up a dime and pennies. She doesn't need to read and write 11 to 20 smoothly before Unit 7, which turns to measuring."}, "weeks": [
   {"number": 18, "title": "Count to 20", "pages": "Guide pp. 230–241", "extras": "Play hide-and-seek during the week, so she hears and says the count to 20 often. Picture book: _Twenty Big Trucks in the Middle of the Street_ by Mark Lee.", "lessons": [
    {"id": "18.1", "title": "Count to 20", "parts": [
     {"id": "18.1a", "title": "Play Simon Says", "kind": "warm-up", "format": "card", "guide": "Guide p. 232", "purpose": "Left and right, in a game.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which hand makes an L?"}, {"answer": "Her left."}, {"do": "Show her the Left/Right Sign on the card."}, {"say": "The right hand is red, and the left hand is yellow, like a lemon."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's play Simon Says. Only do it if I say Simon says first."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Give directions, some with"}, {"say": "Simon says"}, {"do": "and some without, and use left and right often:"}, {"say": "Simon says, raise your right hand."}, {"say": "Simon says, hop on your left foot."}, {"say": "Touch your left ear."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if she isn't sure which side is which, she can look at the sign."}]}
     ]},
     {"id": "18.1b", "title": "Count to 20", "kind": "activity", "format": "card", "guide": "Guide pp. 232–233", "purpose": "Saying the numbers to 20 in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Today we'll count to twenty. Listen while I count."}, {"do": "Count to twenty slowly and clearly."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now count with me. Say all the numbers you can."}, {"do": "Count to twenty together."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's hop twenty times."}, {"do": "Hop together, counting each hop. Then tap the table twenty times, counting each tap."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Now let's take turns. One."}, {"do": "She says"}, {"say": "two,"}, {"do": "you say"}, {"say": "three,"}, {"do": "and so on up to twenty."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "many children say \"firteen\" for thirteen. That's normal speech, but it makes thirteen and fourteen easy to mix up. Show her how your tongue peeks out for th and your top teeth touch your lip for f, and let her try in a mirror. Gentle reminders are enough."}]}
     ]},
     {"id": "18.1c", "title": "Play Hide and Seek", "kind": "activity", "format": "card", "guide": "Guide p. 233", "purpose": "Counting to 20 for a reason.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play hide-and-seek. You hide, and I'll count to twenty."}, {"do": "Count loudly and slowly so she can hear every number."}], "n": 1},
      {"kind": "step", "parts": [{"do": "After you find her, switch."}, {"say": "Now you count to twenty while I hide."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Listen to her count. If she gets stuck, count to twenty together a few more times before the next round."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the teen numbers don't follow a pattern, so she learns them by saying them again and again."}]}
     ]},
     {"id": "18.1d", "title": "Addition Practice", "kind": "workbook", "format": "screen", "guide": "Guide p. 233", "workbook": "Workbook p. 69", "purpose": "Practicing sums up to 9.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace seven, nine, three, eight and four. Say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer in the box."}, {"do": "Read each one with her:"}, {"say": "Two plus two equals…"}, {"answer": "Four."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure of an answer, tap **Ten-frame** so she can build it with blocks. She doesn't need it if she knows."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "18.2", "title": "Count Objects by Moving Them", "parts": [
     {"id": "18.2a", "title": "Addition War", "kind": "warm-up", "format": "screen", "guide": "Guide p. 234", "purpose": "Sums up to 10, and comparing.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Addition War. Turn over your top two cards."}, {"do": "She taps her pile."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What do they add up to?"}, {"answer": "For a three and a two: five."}, {"do": "Turn over your two cards and add them."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Whose is greater?"}, {"do": "The greater total takes all four cards. If they're the same, each turns over two more."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Play until the piles are used up."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she isn't sure of a sum, she builds it on the ten-frame rather than guessing."}]}
     ]},
     {"id": "18.2b", "title": "Find the Counting Mistake", "kind": "activity", "format": "screen", "guide": "Guide pp. 234–235", "purpose": "Counting means saying the numbers in order, one number for each thing.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's crouch down low, and count to twenty as we stand up."}, {"do": "Rise a little with each number. Then count back from twenty as you crouch down again."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now I'm going to count these blocks, but I'll make a mistake. Can you find it?"}, {"do": "Pick Wrong order under **Silly count**. As each block slides over, say numbers out of order:"}, {"say": "One, six, four, eighteen, three, ten…"}], "n": 2},
      {"kind": "step", "parts": [{"say": "What was my mistake?"}, {"answer": "You said the numbers in the wrong order."}, {"say": "When we count, the numbers go in order."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Here's a different mistake."}, {"do": "Pick Two at once. Say the numbers in order, one for each slide, even when two blocks move."}], "n": 4},
      {"kind": "step", "parts": [{"say": "What was my mistake?"}, {"answer": "Two blocks moved, but you only said one number."}, {"say": "We say one number for each thing we count."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Now let's count them for real."}, {"do": "Check: tap **Count with me**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "children love catching grown-ups' mistakes. Keep it playful."}]}
     ]},
     {"id": "18.2c", "title": "Count Groups of Counters", "kind": "activity", "format": "screen", "guide": "Guide p. 235", "purpose": "Counting up to 20 blocks, moving each one.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you count these blocks? Move each one over to a new pile as you count it."}, {"do": "She drags them one at a time."}], "n": 1},
      {"kind": "step", "parts": [{"say": "So, how many blocks are there?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two more piles of ten to twenty blocks."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "one number for each block. If she rushes, slow her down. Always ask \"How many?\" at the end, so she knows the last number tells how many."}]}
     ]},
     {"id": "18.2d", "title": "Practice Addition", "kind": "workbook", "format": "screen", "guide": "Guide p. 235", "workbook": "Workbook p. 70", "purpose": "Practicing sums up to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer in the box."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure of an answer, tap **Ten-frame** so she can build it with blocks."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "18.3", "title": "Count Objects without Moving Them", "parts": [
     {"id": "18.3a", "title": "Ordinal Numbers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 236", "purpose": "First to fifth, and following directions in order.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the block on the left."}, {"say": "This block is first."}, {"do": "Pick second under **Which**."}, {"say": "Which block is second?"}, {"do": "She taps it."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same for third, fourth and fifth."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Now listen for the order. First, tap your head with your left hand. Second, spin around once. Third, clap three times. Fourth, stomp your right foot. Fifth, sit down."}], "n": 4}
     ]},
     {"id": "18.3b", "title": "Find the Counting Mistake", "kind": "activity", "format": "screen", "guide": "Guide pp. 236–237", "purpose": "Keeping track of what's already counted.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's count to twenty as we stand up."}, {"do": "Then count back from twenty as you crouch down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "These blocks are glued to the mat, so we can't move them. I'll count them, but I'll make a mistake. Can you find it?"}, {"do": "Tap **Silly count** and count along as blocks light up here and there."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What was my mistake?"}, {"answer": "You didn't keep track."}, {"say": "If I don't keep track, I might miss some or count some twice."}], "n": 3},
      {"kind": "step", "parts": [{"say": "This time I'll start in a corner and go in order, so I count each block just once."}, {"do": "Check: tap **Count with me**."}], "n": 4}
     ]},
     {"id": "18.3c", "title": "Count without Moving the Counters", "kind": "activity", "format": "screen", "guide": "Guide pp. 237–238", "purpose": "Counting up to 20 things that can't be moved.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Circle under **Show**."}, {"say": "These blocks are glued down too. Can you count them?"}, {"do": "If she loses her place, she can rest one finger on the block where she started."}], "n": 1},
      {"kind": "step", "parts": [{"say": "So, how many blocks are there?"}, {"do": "Check: tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Grid."}, {"say": "Start in a corner, and go along one row at a time."}, {"do": "Check with **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Scattered."}, {"say": "Start in a corner, and move across in order."}, {"do": "Check with **Count with me**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "these get harder one by one. If keeping track is hard, spend another day or two counting arrangements of ten to twenty blocks before Lesson 18.4."}]}
     ]},
     {"id": "18.3d", "title": "Count Systematically", "kind": "workbook", "format": "screen", "guide": "Guide p. 238", "workbook": "Workbook p. 71", "purpose": "Counting pictures in different arrangements.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace nine, six, ten, five and seven. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many moons are there? Start in a corner and touch each one as you count. Then write the number."}, {"do": "Then the hearts, the smiley faces and the stars."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if she loses track, have her slow down and touch each picture as she says its number."}]}
     ]}
    ]},
    {"id": "18.4", "title": "Count out up to 20 Objects", "parts": [
     {"id": "18.4a", "title": "Ten-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 239", "purpose": "Seeing amounts to 10 on the ten-frame at a glance.", "lines": [
      {"kind": "step", "parts": [{"say": "Take a quick look, and tell me how many as fast as you can."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks?"}, {"answer": "Eight."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five, six, seven, nine and ten, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "five and some more, or counting on from five, instead of counting each block."}]}
     ]},
     {"id": "18.4b", "title": "Count Out a Given Quantity", "kind": "activity", "format": "screen", "guide": "Guide pp. 239–240", "purpose": "Counting out a given amount, and stopping there.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's count to twenty as we stand up."}, {"do": "Then count back from twenty as you crouch down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's play restaurant again. You're the server, and I'm a very hungry customer. Could I please have seventeen cookies?"}, {"do": "She drags cookies to the plate."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pretend to eat them, and tap **Eat**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other orders from ten to twenty."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "counting out is harder than counting what's there, because she has to remember the number and stop when she reaches it."}]}
     ]},
     {"id": "18.4c", "title": "Count around the House", "kind": "activity", "format": "screen", "guide": "Guide p. 240", "purpose": "Counting out groups of 10 to 20 things.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the bedroom."}, {"say": "Can you make a pile of sixteen shoes?"}, {"do": "She drags them."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a tower of thirteen blocks, a stack of fourteen books, twenty crayons in the box, then eighteen pebbles, twenty sticks and thirteen pinecones in the park."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Then walk around your home, or outside, and count out real groups of ten to twenty things together."}], "n": 4}
     ]},
     {"id": "18.4d", "title": "Draw a Given Number of Shapes", "kind": "workbook", "format": "screen", "guide": "Guide p. 240", "workbook": "Workbook p. 72", "purpose": "Drawing a given number of things.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eight, six, nine, seven and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw fourteen circles in this box? Keep them small so they all fit."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now draw twenty Xs in this box."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**, and count her circles and Xs together, touching each one."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she isn't expected to read the words fourteen and twenty. Read them to her."}]}
     ]}
    ]}
   ]},
   {"number": 19, "title": "Combinations of \"10 and Some More\"", "pages": "Guide pp. 242–255", "extras": "Have her count out twenty pieces of a snack, like raisins or cereal. Picture book: _1 to 20, Animals Aplenty_ by Katie Viggers.", "lessons": [
    {"id": "19.1", "title": "Combinations of \"10 and Some More\"", "parts": [
     {"id": "19.1a", "title": "Make Symmetric Designs", "kind": "warm-up", "format": "screen", "guide": "Guide p. 244", "purpose": "Remembering symmetry.", "lines": [
      {"kind": "step", "parts": [{"say": "What do you remember about symmetric designs?"}, {"answer": "The two sides match like a mirror."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you make a symmetric design on the paper? Whatever you put on one side, put on the other side to match."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure how to begin, tap **Start one**."}, {"say": "Can you finish the other side?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you make another one?"}], "n": 5}
     ]},
     {"id": "19.1b", "title": "Make Combinations of \"10 and Some More\" on Ten-Frames", "kind": "activity", "format": "screen", "guide": "Guide pp. 244–246", "purpose": "Seeing 11 to 19 as 10 and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "We can use ten-frames to see how many without counting each one."}, {"do": "Tap **Fill**. Point to the top frame."}, {"say": "That's ten."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap the bottom frame to add one block."}, {"say": "Ten and one more is eleven. Ten and one make eleven."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Add another block."}, {"say": "How many now?"}, {"answer": "Twelve."}, {"do": "If she starts at one, show her:"}, {"say": "The top has ten. Ten, eleven, twelve."}, {"do": "Then:"}, {"say": "Ten and two make twelve. You add to ten twice to get twelve."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Add another."}, {"say": "How many now?"}, {"answer": "Thirteen."}, {"say": "Ten and three make thirteen. The third block after ten is thirteen."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep adding one at a time, and she names each:"}, {"say": "Ten and four make fourteen."}, {"say": "Ten and five make fifteen. Fifteen sounds like fifth."}, {"do": "Then sixteen, seventeen, eighteen and nineteen. Stop at nineteen."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she may count from one, count on from ten, or just know it. Notice which, and show her the next step."}]}
     ]},
     {"id": "19.1c", "title": "Identify Combinations of \"10 and Some More\"", "kind": "workbook", "format": "screen", "guide": "Guide p. 246", "workbook": "Workbook p. 73", "purpose": "Seeing 10 and some more on ten-frames.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "The top frame is full. That's ten. How many are on the bottom frame? Write the number."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "19.2", "title": "Numbers 11-20 with Fingers", "parts": [
     {"id": "19.2a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 247", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make Ten Go Fish. Pick a card in your hand. Ask me for the card that makes ten with it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If you have it, give it to her. If not, say"}, {"say": "Go fish!"}, {"do": "and she takes a card from the pond."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Take turns until all the cards are matched."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she isn't sure what to ask for, she can build her card on the ten-frame and look at the empty boxes."}]}
     ]},
     {"id": "19.2b", "title": "\"10 and Some More\" Chant", "kind": "activity", "format": "screen", "guide": "Guide p. 247", "purpose": "Saying 11 to 19 as 10 and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's say a chant. Join in when you can."}, {"do": "Point to the frames."}, {"say": "Ten and one. Eleven!"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Add one**."}, {"say": "Ten and two. Twelve!"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Keep adding a block for each line, up to"}, {"say": "Ten and nine. Nineteen!"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Again**, and say the chant once more together."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "say it with a rhythm. The beat helps her remember."}]}
     ]},
     {"id": "19.2c", "title": "Use Fingers to Show Numbers 11-19", "kind": "activity", "format": "screen", "guide": "Guide p. 248", "purpose": "Showing 11 to 20 with fingers, as a team.", "lines": [
      {"kind": "step", "parts": [{"say": "How many blocks are there?"}, {"answer": "Eleven."}, {"say": "Ten and what make eleven?"}, {"answer": "One."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you show eleven with your fingers?"}, {"do": "Give her time to think."}, {"answer": "I can't. I only have ten."}], "n": 2},
      {"kind": "step", "parts": [{"say": "We each have ten fingers, so let's work together."}, {"do": "Hold up ten fingers."}, {"say": "My ten fingers match the top frame. Can you show the one more?"}, {"do": "She holds up one finger."}, {"say": "Ten and one make eleven."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap the bottom frame to add a block."}, {"say": "How many now?"}, {"answer": "Twelve."}, {"do": "You show ten, and she shows two."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep going, one block at a time. At twenty:"}, {"say": "How many now?"}, {"answer": "Twenty."}, {"do": "If she isn't sure, count on from nineteen."}, {"say": "How can we show twenty?"}, {"do": "You both hold up ten fingers."}, {"say": "Ten and ten make twenty."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if the fingers don't make sense to her, point from your hands to the top frame, and from her fingers to the bottom frame."}]}
     ]},
     {"id": "19.2d", "title": "Match Fingers and Number Names", "kind": "workbook", "format": "screen", "guide": "Guide pp. 248–249", "workbook": "Workbook p. 74", "purpose": "Matching fingers to the teen numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to each name and read it."}, {"say": "This says eleven. Which hands show eleven? Draw a line to them."}, {"do": "Then nineteen, seventeen, fourteen and twenty."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she isn't expected to read the names. Read each one to her."}]}
     ]}
    ]},
    {"id": "19.3", "title": "Numbers 11-20 with Tallies", "parts": [
     {"id": "19.3a", "title": "Tally War", "kind": "warm-up", "format": "screen", "guide": "Guide p. 250", "purpose": "Reading tallies, and comparing.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Tally War. Turn over your top card. How many tallies?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Turn over your top number card."}, {"say": "Whose is greater?"}, {"do": "The greater number takes both cards. If they're the same, each turns over another."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Play until the piles are used up."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]},
     {"id": "19.3b", "title": "Use Tallies to Show Numbers 11-20", "kind": "activity", "format": "screen", "guide": "Guide pp. 250–251", "purpose": "Showing 11 to 20 with tallies.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's say the chant with our fingers."}, {"do": "Hold up ten fingers, and she holds up one."}, {"say": "Ten and one. Eleven!"}, {"do": "She raises another finger."}, {"say": "Ten and two. Twelve!"}, {"do": "Keep going to twenty, then back down:"}, {"say": "Ten and ten. Twenty!"}, {"do": "She lowers a finger."}, {"say": "Ten and nine. Nineteen!"}, {"do": "Down to eleven."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the frames."}, {"say": "How many blocks?"}, {"answer": "Eleven."}], "n": 2},
      {"kind": "step", "parts": [{"say": "None of the cards has eleven tallies. But eleven is ten and one."}, {"do": "Drag the ten card and the one card beside the frames."}, {"say": "Ten and one make eleven."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap the bottom frame to add a block."}, {"say": "How many now?"}, {"answer": "Twelve."}, {"say": "Can you find the cards for twelve?"}, {"do": "She drags the ten and the two."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep going to nineteen. At twenty:"}, {"say": "We need another ten."}, {"do": "She draws ten tallies on the blank card."}, {"say": "Ten and ten make twenty."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "the fifth tally goes across the first four."}]}
     ]},
     {"id": "19.3c", "title": "Match Tallies and Number Names", "kind": "workbook", "format": "screen", "guide": "Guide p. 251", "workbook": "Workbook p. 75", "purpose": "Matching tallies to the teen numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ten, nine, eight, seven and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Read each name to her."}, {"say": "This says eighteen. Which cards show eighteen? Draw a line to them."}, {"do": "Then sixteen, fifteen, twelve and thirteen."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "19.4", "title": "Dimes", "parts": [
     {"id": "19.4a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 252", "purpose": "The value of nickels and pennies, up to 10¢.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the nickel."}, {"say": "How much is a nickel worth?"}, {"answer": "Five cents."}, {"do": "Point to a penny."}, {"answer": "One cent."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Take a quick look, and tell me how many cents, as fast as you can."}, {"do": "Tap **Peek**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many cents?"}, {"answer": "Seven cents."}], "n": 3},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts from five to ten cents, in random order."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "go fast enough to be fun, slow enough not to frustrate. **Peek length** helps."}]}
     ]},
     {"id": "19.4b", "title": "Introduce Dimes", "kind": "activity", "format": "screen", "guide": "Guide pp. 252–253", "purpose": "A dime is worth ten cents.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the dime."}, {"say": "This coin is a dime. It's worth ten cents. What do you notice about it?"}, {"answer": "It's silver, round, small."}, {"do": "Tap **Flip**, and point to the words"}, {"say": "one dime."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the penny and the nickel beside it."}, {"say": "The dime is the smallest, but it's worth the most."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many pennies make ten cents?"}, {"answer": "Ten."}, {"do": "Count ten pennies together, then tap **Trade**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How many nickels make ten cents?"}, {"answer": "Two."}, {"do": "Tap **Trade** again."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Sort**."}, {"say": "Can you put the pennies, the nickels and the dimes each in their own dish?"}, {"do": "She drags them. Point to each dish."}, {"say": "What coins are these?"}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6}
     ]},
     {"id": "19.4c", "title": "Identify Coin Combinations", "kind": "activity", "format": "screen", "guide": "Guide pp. 253–254", "purpose": "A dime and some pennies, up to 20 cents.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the dime and penny."}, {"say": "Ten and one. Eleven!"}, {"do": "Tap **Add one**."}, {"say": "Ten and two. Twelve!"}, {"do": "Keep chanting to twenty."}], "n": 1},
      {"kind": "step", "parts": [{"do": "At twenty, tap **Trade**."}, {"say": "Ten pennies make a dime. Two dimes are twenty cents."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Let's pretend you found a dime and three pennies. How many cents is that?"}, {"answer": "Thirteen cents."}, {"say": "The dime is ten, and ten and three make thirteen."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for a dime and 6 pennies, a dime and 2, a dime and 4, 4 pennies, one dime, a dime and 9, 8 pennies, 2 dimes, and a dime and 7."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she can also count on from the dime: ten, eleven, twelve, thirteen."}]}
     ]},
     {"id": "19.4d", "title": "Identify Combinations of \"10 and Some More\"", "kind": "workbook", "format": "screen", "guide": "Guide p. 254", "workbook": "Workbook p. 76", "purpose": "Seeing 10 and some more on ten-frames.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many are on the bottom frame? Write the number. The first one shows you how."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she wants to build one, tap **Ten-frame**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "when both frames are full, it's ten and ten."}]}
     ]}
    ]}
   ]},
   {"number": 20, "title": "Read and Write Numbers to 20", "pages": "Guide pp. 256–271", "extras": "If she knows any teenagers, talk about their ages and help her write them down. Picture book: _Tally Cat Keeps Track_ by Trudy Harris.", "lessons": [
    {"id": "20.1", "title": "Introduce Written Numbers 11-20", "parts": [
     {"id": "20.1a", "title": "Number Relay", "kind": "warm-up", "format": "screen", "guide": "Guide p. 258", "purpose": "Reading the numerals 0 to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you find the five and bring it to me?"}, {"do": "She drags the card to your basket."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the other numbers until she has found them all."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If you have room, spread real cards around and let her run for them."}], "n": 4}
     ]},
     {"id": "20.1b", "title": "Introduce Written Numbers to 20", "kind": "activity", "format": "screen", "guide": "Guide pp. 258–260", "purpose": "What 11 to 20 look like written down.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's say the chant."}, {"do": "Start at eleven and tap **Add one** for each line:"}, {"say": "Ten and one. Eleven! Ten and two. Twelve!"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Again** to clear."}, {"say": "Today you'll see what these numbers look like written down."}, {"do": "Add one block."}, {"say": "How many?"}, {"answer": "One."}, {"do": "Put the one card by the frames."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Add a block."}, {"say": "How many now?"}, {"answer": "Two."}, {"do": "She swaps the one card for the two. Keep going to nine."}], "n": 3},
      {"kind": "step", "parts": [{"do": "At ten:"}, {"say": "The top frame is full! How many?"}, {"answer": "Ten."}, {"say": "Let's make a big card for ten."}, {"do": "Tap **Make 10 card**. Put it by the top frame."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Add a block to the bottom."}, {"say": "How many now?"}, {"answer": "Eleven."}, {"say": "Ten on top, and one on the bottom."}, {"do": "She puts the one card by the bottom frame."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Now slide the one onto the zero."}, {"do": "She drags it on top."}, {"say": "Ten and one make eleven. This is how we write eleven."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Keep going to nineteen. Each time she puts the card by the bottom frame and slides it onto the zero."}], "n": 7},
      {"kind": "step", "parts": [{"do": "At twenty:"}, {"say": "Both frames are full. How many?"}, {"answer": "Twenty."}, {"do": "Tap **Make 20 card**."}, {"say": "This is how we write twenty."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "the small card covers the zero, the same way the some more sits next to the ten."}]}
     ]},
     {"id": "20.1c", "title": "Match Quantities and Written Numbers", "kind": "workbook", "format": "screen", "guide": "Guide p. 261", "workbook": "Workbook p. 77", "purpose": "Matching teen amounts to their numerals.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many are on these frames? Find that number, and draw a line to it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she's stuck, tap **10 card**."}, {"say": "The top is ten, and the bottom is six. Slide the six onto the zero."}, {"answer": "Sixteen."}, {"say": "Can you find sixteen?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "20.2", "title": "Use Counters to Model Written Numbers", "parts": [
     {"id": "20.2a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 262", "purpose": "A dime and some pennies.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the dime."}, {"say": "How much is a dime worth?"}, {"answer": "Ten cents."}, {"do": "And a penny?"}, {"answer": "One cent."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Take a quick look, and tell me how many cents."}, {"do": "Tap **Peek**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many cents?"}, {"answer": "Twelve cents."}], "n": 3},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts, sometimes a dime and pennies, sometimes pennies alone."}], "n": 5}
     ]},
     {"id": "20.2b", "title": "Use Counters to Model Written Numbers", "kind": "activity", "format": "screen", "guide": "Guide pp. 262–263", "purpose": "Reading 11 to 20, and building them.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Cards under **Show**. Say the chant together, starting at eleven, as you tap **Add one** for each line."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for seventeen blocks."}, {"say": "How many on the top frame?"}, {"answer": "Ten."}, {"do": "She puts the ten card beside it."}, {"say": "How many on the bottom?"}, {"answer": "Seven."}, {"do": "She puts the seven beside it."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Slide the seven onto the zero. How many blocks?"}, {"answer": "Seventeen."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for sixteen and twelve."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Chocolate store."}, {"say": "You work at a chocolate store, and I'm a customer."}, {"do": "Slide the four card onto the ten card."}, {"say": "Could I have fourteen chocolates, please?"}, {"do": "She fills the boxes."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for nineteen, thirteen, eleven, fifteen and twenty. For twenty, use the twenty card."}], "n": 7},
      {"kind": "step", "parts": [{"do": "Tap **Switch**. Now she makes the order with the cards and says the number, and you fill the boxes."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "if she counts from one, say the store is very busy today. \"Can you make it faster, with ten and some more?\" **Fill** fills a box at once."}]}
     ]},
     {"id": "20.2c", "title": "Color Counters to Match Written Numerals", "kind": "workbook", "format": "screen", "guide": "Guide p. 264", "workbook": "Workbook p. 78", "purpose": "Showing written teen numbers as 10 and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to the 14."}, {"say": "What number is this?"}, {"answer": "Fourteen."}, {"say": "Color the circles to show fourteen."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then eleven and eighteen."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "for fourteen she can color the whole top row, then four more, without counting each one."}]}
     ]}
    ]},
    {"id": "20.3", "title": "Write Numbers 11-20", "parts": [
     {"id": "20.3a", "title": "Shape Scavenger Hunt", "kind": "warm-up", "format": "screen", "guide": "Guide p. 265", "purpose": "Finding circles, squares, rectangles and triangles.", "lines": [
      {"kind": "step", "parts": [{"do": "Open a place. Pick circle under **Shape**."}, {"say": "Can you find a circle?"}, {"do": "She taps it."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same with squares, rectangles and triangles, and the other places."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How many sides does a triangle always have?"}, {"answer": "Three."}, {"say": "What kind of corners do rectangles and squares have?"}, {"answer": "Right angles."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then walk around your home together and look for these shapes."}], "n": 5}
     ]},
     {"id": "20.3b", "title": "Write Numbers 11-20", "kind": "activity", "format": "screen", "guide": "Guide pp. 265–266", "purpose": "Writing 11 to 20, left digit first.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's say the chant with our fingers."}, {"do": "Hold up ten fingers, and she holds up one."}, {"say": "Ten and one. Eleven!"}, {"do": "She raises one more."}, {"say": "Ten and two. Twelve!"}, {"do": "Keep going to twenty."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the eleven blocks."}, {"say": "How many on top?"}, {"answer": "Ten."}, {"do": "She puts the ten card by it."}, {"say": "On the bottom?"}, {"answer": "One."}, {"do": "She puts the one card by it and slides it onto the zero."}, {"say": "How many in all?"}, {"answer": "Eleven."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Write**. Your card writes eleven: first a one, then another one next to it."}, {"say": "Can you write eleven on your card? Start with the number on the left."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap the bottom frame to add a block. She makes the number with the cards, says it, and writes it on a new card. Tap **Write** to copy it on yours."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep going up to twenty. You'll end with two cards for each number."}], "n": 5},
      {"kind": "step", "parts": [{"do": "If she gets tired of writing, tap **Write** for her cards too."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she writes the first digit, then the second to its right, just like ten. If a digit comes out backward, tap **Faint number**."}]}
     ]},
     {"id": "20.3c", "title": "Play Memory", "kind": "activity", "format": "screen", "guide": "Guide pp. 266–267", "purpose": "Reading 11 to 20.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play memory. Turn over two cards and read them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Are they the same?"}, {"do": "If they are, she keeps them. If not, they turn back over."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until all the pairs are found."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If she can't read a number, tap **10 card**."}, {"say": "This is ten and seven. What's ten and seven in our chant?"}, {"answer": "Seventeen."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5}
     ]},
     {"id": "20.3d", "title": "Read Numbers on a Dot-to-Dot", "kind": "workbook", "format": "screen", "guide": "Guide p. 267", "workbook": "Workbook p. 79", "purpose": "Reading 1 to 20 in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ten, nine, eight, seven and six. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you connect the dots in order, from one to twenty? Say each number when you get to it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "20.4", "title": "Play Store with Dimes and Pennies", "parts": [
     {"id": "20.4a", "title": "Addition Word Problems", "kind": "warm-up", "format": "screen", "guide": "Guide pp. 268–269", "purpose": "Showing stories with blocks and equations.", "lines": [
      {"kind": "step", "parts": [{"say": "Three chipmunks were playing in the leaves. Then four more came to play. How many chipmunks were playing?"}, {"do": "She puts three light blocks and four dark blocks on the frame."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you make the equation with the cards?"}, {"do": "She drags three, plus, four, equals, seven."}, {"answer": "Seven."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "A mother bird brought five sticks for her nest. Then she brought five more. How many sticks did she have?"}, {"answer": "Ten."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Zoe caught four tadpoles. Then she caught two more. How many did she have?"}, {"answer": "Six."}], "n": 5}
     ]},
     {"id": "20.4b", "title": "\"10 and Some More\" Chant with Number Cards", "kind": "activity", "format": "screen", "guide": "Guide p. 269", "purpose": "Reading 11 to 20 in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put your cards in order, from eleven to twenty?"}, {"do": "She drags them into a row."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's say the chant. Touch each card as we say it."}, {"say": "Ten and one. Eleven!"}, {"do": "She taps the eleven. Keep going to twenty."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Then chant back down:"}, {"say": "Ten and ten. Twenty! Ten and nine. Nineteen!"}, {"do": "all the way to eleven."}], "n": 4}
     ]},
     {"id": "20.4c", "title": "Play Store with Dimes and Pennies", "kind": "activity", "format": "screen", "guide": "Guide pp. 269–270", "purpose": "Paying 11¢ to 20¢ with a dime and pennies.", "lines": [
      {"kind": "step", "parts": [{"say": "Welcome to the store! You have dimes and pennies. What would you like to buy?"}, {"do": "She taps a toy."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What's the price?"}, {"answer": "Thirteen cents."}, {"say": "Can you pay for it?"}, {"do": "She drags a dime and three pennies to the counter."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Keep going until she has bought all five toys."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for new prices from sixteen to twenty cents."}, {"say": "How can you pay twenty cents?"}, {"answer": "Two dimes."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Give back** to shop again."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if she isn't sure, use the chant. \"Ten and three make thirteen. So a dime and three pennies.\" If it's easy for her, tap **Nickels** to add nickels."}]}
     ]},
     {"id": "20.4d", "title": "Write Numbers in the Teens", "kind": "workbook", "format": "screen", "guide": "Guide p. 270", "workbook": "Workbook p. 80", "purpose": "Writing teen numbers on her own.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Number examples**."}, {"say": "Here's how to write each number. You can look at this any time you forget."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's trace five, four, three, two and one. Say each number as you trace it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Ten and six make…?"}, {"answer": "Sixteen."}, {"say": "Write sixteen on the lines."}, {"do": "Then nineteen, eleven and thirteen."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If a number comes out backward or in the wrong order, look at the frames together and try again, or tap **Faint number**."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "this is the first page where she writes numbers she didn't trace first. **Number examples** stays on the page for the rest of the year."}]}
     ]}
    ]}
   ]}
  ]},
  {"number": 7, "title": "Measurement", "pages": "Guide pp. 273–301", "checkpoint": {"pages": "Guide p. 301", "text": "By now most children can measure a length by laying the same unit end to end, and have heard of inches, feet, pounds and cups. Unit 8 starts subtraction, so before moving on she should see amounts from 0 to 10 on a ten-frame without counting (7 and 8 may take a few seconds, but not counting from 1), read 0 to 10 (11 to 20 can still be in progress), say what's 1 or 2 less than a number, know that adding means putting groups together, write addition with + and =, and solve small additions with blocks or fingers. If something is shaky, spend a few days on its review activities, listed in the map, before Unit 8."}, "weeks": [
   {"number": 21, "title": "Length", "pages": "Guide pp. 274–287", "extras": "When you walk, drive or ride somewhere, tell her about how far it is, such as \"The library is about one mile away.\" Picture book: _How Tall?: Wacky Ways to Compare Height_ by Mark Weakland.", "lessons": [
    {"id": "21.1", "title": "Measure Length", "parts": [
     {"id": "21.1a", "title": "Least to Greatest Game and Greatest to Least Game", "kind": "warm-up", "format": "screen", "guide": "Guide p. 276", "purpose": "Putting numbers in order, both ways.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Least to Greatest. Each card we play has to be greater than the one before."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Play your smallest card to start the row. Then she plays a card that's greater, not always the next number. Each of you takes a new card from the deck after playing."}], "n": 2},
      {"kind": "step", "parts": [{"do": "When neither of you can play a greater card, whoever played the last card takes the row. The other player starts a new row."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Use the words as you play:"}, {"say": "Seven is greater than four."}, {"say": "Two is the least."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**. The cards in her hand that can go next light up."}], "n": 5},
      {"kind": "step", "parts": [{"do": "When the deck is gone and no one can play, pick Greatest to Least under **Game**."}, {"say": "Now each card has to be less than the one before."}, {"do": "Start with your greatest card."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she can skip numbers. Nine after two is fine, as long as it's greater."}]}
     ]},
     {"id": "21.1b", "title": "Measure Length with Paper Clips", "kind": "activity", "format": "screen", "guide": "Guide pp. 276–278", "purpose": "Measuring length by laying the same unit end to end, with no gaps and no overlaps.", "lines": [
      {"kind": "step", "parts": [{"say": "We're starting to learn about measuring. What are some things we measure?"}, {"answer": "Flour for cookies, how tall she is at the doctor."}, {"say": "Measuring tells us how big something is, or how much there is. Today we'll measure how long things are."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the five things."}, {"say": "Which one is the shortest? Which is the longest?"}, {"do": "She answers."}, {"say": "Can you put them in order, from shortest to longest?"}, {"do": "She drags them into the column."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's measure them with paper clips. I'll do the shortest one first."}, {"do": "Tap the toothpick, and drag clips under it, one right after another."}, {"say": "The clips touch, with no space between and no clip on top of another."}], "n": 3},
      {"kind": "step", "parts": [{"say": "How many paper clips long is it?"}, {"answer": "Two."}, {"do": "Tap **Write** to write 2 on its card."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap the fork."}, {"say": "How many paper clips long do you think the fork is?"}, {"do": "She guesses."}, {"say": "Let's see!"}, {"do": "She drags clips under it."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Count with me**, then **Check**. She writes the number on the fork's card."}, {"answer": "Four."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Do the same for the comb"}, {"answer": "five"}, {"do": ", the pencil"}, {"answer": "six"}, {"do": "and the screwdriver"}, {"answer": "eight"}, {"do": ", guessing first each time."}], "n": 7},
      {"kind": "step", "parts": [{"say": "Can you put them in order again, from shortest to longest, with their cards?"}, {"do": "She drags them."}], "n": 8},
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "Look, the numbers are in order too. The shortest thing needed the fewest clips, and the longest needed the most."}], "n": 9},
      {"kind": "step", "parts": [{"do": "If you like, measure a real spoon or pencil with paper clips together."}], "n": 10},
      {"kind": "watch", "parts": [{"do": "guesses far from the answer are fine. Guessing gets better with practice, and it makes measuring more fun."}]}
     ]},
     {"id": "21.1c", "title": "Measure Length with Paper Clips", "kind": "workbook", "format": "screen", "guide": "Guide p. 278", "workbook": "Workbook p. 81", "purpose": "Reviewing 11 to 15, and counting how many units long something is.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eleven, twelve, thirteen, fourteen and fifteen. Say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many paper clips long is each ribbon? Write the number. The first one shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "21.2", "title": "Inches (or Centimeters)", "parts": [
     {"id": "21.2a", "title": "Play Addition War", "kind": "warm-up", "format": "screen", "guide": "Guide p. 279", "purpose": "Adding numbers with totals up to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Addition War. We each flip two cards and add them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "You each flip two cards."}, {"say": "Three plus two equals five."}, {"do": "She says her total."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Whoever has more takes all four cards."}, {"do": "If the totals are the same, you each flip two more."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**, and both totals fill the ten-frames."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Play until both piles are used up. Play a second round if there's time."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she can use the ten-frame and blocks below the cards whenever she isn't sure. No guessing; if she doesn't know, she builds it."}]}
     ]},
     {"id": "21.2b", "title": "Measure with Inches (or Centimeters)", "kind": "activity", "format": "screen", "guide": "Guide pp. 279–281", "purpose": "Inches: a unit that's always the same size.", "lines": [
      {"kind": "step", "parts": [{"say": "Last time, you measured with paper clips. Today you'll measure with inches."}, {"do": "She drags the five things into order, shortest to longest, with their clip cards beside them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the comb."}, {"say": "How many paper clips long was the comb?"}, {"answer": "Five."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Clips work, but not all clips are the same size."}, {"do": "Tap **Other clips**."}, {"say": "With tiny clips, the comb would take ten."}, {"do": "Tap again."}, {"say": "With one giant clip, it would take only one!"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Point to an orange square."}, {"say": "So instead we use inches. Each side of this block is exactly one inch long."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many inches long do you think the comb is?"}, {"do": "She guesses. Drag squares under the comb together, one right after another."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Count with me**, then **Check**. Tap **Write** for the inches card."}, {"answer": "Six inches."}], "n": 6},
      {"kind": "step", "parts": [{"say": "The comb got two different numbers, five and six. Why are they different?"}, {"answer": "The clip and the block are different lengths."}], "n": 7},
      {"kind": "step", "parts": [{"say": "Can you measure the others with blocks? Guess first."}, {"do": "She guesses, measures and writes each card, and compares it with the clip card."}, {"answer": "Toothpick 2 inches, fork 5, pencil 7, screwdriver 10."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "she doesn't need to understand why the numbers differ. It's enough to know we measure by repeating a unit, and that units can be different."}]}
     ]},
     {"id": "21.2c", "title": "Measure Length with Pattern Blocks", "kind": "workbook", "format": "screen", "guide": "Guide p. 281", "workbook": "Workbook p. 82", "purpose": "Reviewing 16 to 20, and measuring with inch blocks.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixteen, seventeen, eighteen, nineteen and twenty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How long is each animal? Put square blocks under it and write how many."}], "n": 2},
      {"kind": "step", "parts": [{"do": "After each one:"}, {"say": "Each block is one inch. The worm is five blocks long, so how many inches long is it?"}, {"answer": "Five inches."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "21.3", "title": "Feet (or Meters)", "parts": [
     {"id": "21.3a", "title": "Number Relay (11-20)", "kind": "warm-up", "format": "screen", "guide": "Guide p. 282", "purpose": "Reading the numbers 11 to 20.", "lines": [
      {"kind": "step", "parts": [{"say": "The number cards are all over the room. When I call a number, find it and bring it to me."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Call the number the panel shows."}, {"say": "Fourteen!"}, {"do": "She taps the card, and it flies to your basket."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** until she has found them all."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If you like, write 11 to 20 on slips of paper, spread them around a real room, and let her run for them."}], "n": 5}
     ]},
     {"id": "21.3b", "title": "Measure with Feet (or Meters)", "kind": "activity", "format": "screen", "guide": "Guide pp. 282–283", "purpose": "Feet: a bigger unit for longer things.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the pencil."}, {"say": "When something is small, we measure it in inches. How many inches long is this pencil?"}, {"do": "She lays squares under it."}, {"answer": "Seven."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What if we wanted to measure the whole room? We'd need lots and lots of blocks!"}], "n": 2},
      {"kind": "step", "parts": [{"say": "For longer things, we use feet. These aren't the feet on your body!"}, {"do": "Point to the ruler."}, {"say": "This ruler is called a foot. It's about as long as a grown-up's foot."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Let's measure the room in feet."}, {"do": "The ruler starts against the wall."}, {"say": "I put my finger at the end, and move the ruler past my finger."}, {"do": "She taps the ruler, and it moves one length along."}, {"say": "One."}, {"do": "She keeps tapping and counting."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many feet long is the room?"}, {"answer": "Twelve."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Pick Bedroom under **Room**."}, {"say": "About how many feet long do you think this room is?"}, {"do": "She guesses, then measures."}, {"answer": "About ten."}], "n": 7},
      {"kind": "step", "parts": [{"do": "If there's time, measure a real room together with a ruler, moving it along your finger the same way."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "the last piece may not be a whole foot. Say the closest number: \"About ten feet.\""}]}
     ]},
     {"id": "21.3c", "title": "Measure Length with Pattern Blocks", "kind": "workbook", "format": "screen", "guide": "Guide p. 283", "workbook": "Workbook p. 83", "purpose": "Reviewing 11 to 15, and measuring things that aren't straight across.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eleven, twelve, thirteen, fourteen and fifteen. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How long is each stick? Tap a stick, and the page turns so the stick is flat. Then put blocks under it and write how many on its tag."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She taps the stick again to turn the page back, then does the next one."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "21.4", "title": "All About Me", "parts": [
     {"id": "21.4a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide pp. 284–285", "purpose": "Seeing a dime and some pennies as 10 and some more.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the dime."}, {"say": "What is this coin? How much is it worth?"}, {"answer": "A dime, ten cents."}, {"do": "Then the penny."}, {"answer": "A penny, one cent."}], "n": 1},
      {"kind": "step", "parts": [{"say": "I'll show you some coins for just a moment. Tell me how many cents they're worth."}, {"do": "Tap **Peek**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many cents?"}, {"answer": "Fourteen cents."}], "n": 3},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts up to nineteen cents, and two dimes."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "from fifteen cents, five pennies sit together so she can see them without counting. Make the peek long enough that she's stretched but not frustrated; **Peek length** goes up to 5 seconds."}]}
     ]},
     {"id": "21.4b", "title": "Measure Your Child", "kind": "activity", "format": "screen", "guide": "Guide pp. 285–286", "purpose": "Measuring herself in inches and feet.", "lines": [
      {"kind": "step", "parts": [{"say": "You've learned to measure with inches and feet. Today let's measure you!"}, {"do": "Point to the chart."}, {"say": "This is your All About Me chart."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Before you start, measure her for real if you can: trace her foot and hand on paper, measure her height against a wall, and mark a jump on the floor. The girl on the screen is a model to measure first."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Foot under **Measure**."}, {"say": "Here's your foot, with a line from your heel to your longest toe. How many blocks long is the line?"}, {"do": "She lays squares along it."}, {"say": "How many inches long is your foot?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count with me**. Tap **Write** to put it on the chart."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Hand."}, {"say": "This line goes across your hand, from your pinkie to your thumb. How many inches wide is your hand?"}, {"do": "She lays squares along it. Check with **Count with me**, then tap **Write**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Pick Height. She taps the tape, and a marker slides down onto the girl's head."}, {"say": "This girl is three feet and four inches tall."}, {"do": "Tap **Write**. Then tell her how tall she really is."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Pick Jump."}, {"say": "Jump as far as you can!"}, {"do": "Tap **Jump**."}, {"say": "Now let's measure it with the ruler."}, {"do": "She taps the ruler along from the start mark."}, {"say": "How many feet did you jump?"}, {"do": "Check with **Count with me**, then tap **Write**."}], "n": 7},
      {"kind": "step", "parts": [{"do": "Read the chart together."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "she measured one person four different ways. Week 22 builds on that."}]}
     ]},
     {"id": "21.4c", "title": "Measure Height with Pattern Blocks", "kind": "workbook", "format": "screen", "guide": "Guide p. 286", "workbook": "Workbook p. 84", "purpose": "Reviewing 16 to 20, and measuring how tall something is.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixteen, seventeen, eighteen, nineteen and twenty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How tall is each paper cut-out? Stack blocks beside it, from the floor up, and write how many."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]}
   ]},
   {"number": 22, "title": "Weight and Capacity", "pages": "Guide pp. 288–300", "extras": "Make something simple together, like pudding or play dough, and let her help measure. \"Can you help me measure one cup of milk?\" Picture book: _How Heavy?: Wacky Ways to Compare Weight_ by Mark Weakland.", "lessons": [
    {"id": "22.1", "title": "Compare Weights", "parts": [
     {"id": "22.1a", "title": "Touch the Shape", "kind": "warm-up", "format": "screen", "guide": "Guide p. 290", "purpose": "Naming shapes, and left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which one is your right hand? Which is your left?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "I'll tell you which block to touch, and which hand to use. Listen closely!"}], "n": 2},
      {"kind": "step", "parts": [{"say": "Touch the yellow hexagon with your left hand."}, {"do": "She drags the left hand onto it."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Touch the orange square with your right hand."}, {"do": "Check again."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five more, saying the direction the panel shows."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if she mixes up her hands, have her look at her real hands on the table first."}]}
     ]},
     {"id": "22.1b", "title": "Compare Weights", "kind": "activity", "format": "screen", "guide": "Guide pp. 291–292", "purpose": "One thing can be compared in many ways, and weight is one of them.", "lines": [
      {"kind": "step", "parts": [{"say": "We've been measuring how long things are. Today let's compare how heavy they are."}, {"do": "Point to the picture book and the textbook."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Height under **Compare**."}, {"say": "Which book is taller? Which is shorter?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Thickness."}, {"say": "Which book is thicker? Which is thinner?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Width."}, {"say": "Which book is wider? Which is narrower?"}], "n": 4},
      {"kind": "step", "parts": [{"do": "Pick Weight."}, {"say": "Heavy or light is another way to compare. We call it weight."}, {"do": "She drags one book into each hand."}, {"say": "Which hand got pushed down farther?"}, {"say": "That book is heavier."}, {"say": "Which hand stayed higher?"}, {"say": "That book is lighter."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for another pair."}, {"say": "Which feels heavier? Which feels lighter?"}], "n": 7},
      {"kind": "step", "parts": [{"do": "If you like, have her hold out her real hands and put a real book in each."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "some pairs feel about the same, and \"about the same\" is a fine answer. What matters is that heavier things push down more."}]}
     ]},
     {"id": "22.1c", "title": "Compare Weight", "kind": "workbook", "format": "screen", "guide": "Guide p. 292", "workbook": "Workbook p. 85", "purpose": "Reviewing 11 to 15, and comparing weights.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eleven, twelve, thirteen, fourteen and fifteen. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each box, which animal is heavier? Draw a circle around it. Put an X on the lighter one."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "22.2", "title": "Pounds (or Kilograms)", "parts": [
     {"id": "22.2a", "title": "What's the Missing Number?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 293", "purpose": "Reading 11 to 20 and putting them in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put these cards in order, from eleven to twenty?"}, {"do": "She drags them into a row."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now look away!"}, {"do": "Tap **Turn over**, and one card turns face down."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Which number is missing?"}, {"do": "She names it."}], "n": 3},
      {"kind": "check", "parts": [{"do": "she taps the card to flip it over."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Turn over** again until she has named every card."}], "n": 5}
     ]},
     {"id": "22.2b", "title": "Introduce Pounds (or Kilograms)", "kind": "activity", "format": "screen", "guide": "Guide p. 294", "purpose": "Pounds: a unit for weight.", "lines": [
      {"kind": "step", "parts": [{"say": "Inches and feet tell us how long things are. To tell how heavy things are, we use a different unit, called pounds."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She drags the pasta box into the hand."}, {"say": "This box weighs one pound. Is it heavy or light in your hand?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Her weight**."}, {"say": "This girl weighs forty pounds. That's as heavy as forty of these boxes!"}, {"do": "Then tell her how much she really weighs."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If she's curious, tell her how much she weighed when she was born."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If you have a can of beans or a box of pasta, let her hold it in her real hand."}], "n": 5}
     ]},
     {"id": "22.2c", "title": "Pounds (or Kilograms) Scavenger Hunt", "kind": "activity", "format": "screen", "guide": "Guide p. 294", "purpose": "Comparing things with one pound.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's go on a hunt in three parts. First, find three things that weigh less than a pound."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She taps a thing. It goes in one hand, and the pasta box in the other."}, {"say": "Which hand goes down more?"}, {"do": "She drags it to a basket."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now find three things that weigh about the same as a pound."}, {"do": "Then:"}, {"say": "Now three things that weigh more than a pound."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to visit another room, or pick one under **Place**."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Then hunt around your home, holding a real pound in one hand and each thing in the other. Big things like a bed are too heavy to lift, and that's the point!"}], "n": 6},
      {"kind": "watch", "parts": [{"do": "hands aren't exact, so don't worry if she disagrees with you. Heavier things push down more."}]}
     ]},
     {"id": "22.2d", "title": "Identify Heavy and Light Items", "kind": "workbook", "format": "screen", "guide": "Guide p. 294", "workbook": "Workbook p. 86", "purpose": "Reviewing 16 to 20, and thinking of heavy and light things.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixteen, seventeen, eighteen, nineteen and twenty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you draw something heavy here? And something light down here?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she's stuck:"}, {"say": "What did you find on the hunt?"}], "n": 3},
      {"kind": "step", "parts": [{"say": "Tell me about your drawings."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "heavy and light are up to her. Any answer she can explain is right."}]}
     ]}
    ]},
    {"id": "22.3", "title": "Compare Capacities", "parts": [
     {"id": "22.3a", "title": "Ten-Frame Flash", "kind": "warm-up", "format": "screen", "guide": "Guide p. 295", "purpose": "Seeing 11 to 20 as 10 and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "I'll show you some blocks for just a moment. Tell me how many."}, {"do": "Tap **Peek**."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks?"}, {"answer": "Fifteen."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for eighteen, twelve, nineteen, thirteen, eleven, fifteen and twenty."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "a full top frame is ten, so she can say \"ten and five more, fifteen\" without counting."}]}
     ]},
     {"id": "22.3b", "title": "Introduce Capacity", "kind": "activity", "format": "screen", "guide": "Guide pp. 296–297", "purpose": "Capacity: how much a container can hold.", "lines": [
      {"kind": "step", "parts": [{"say": "We've measured length and weight. Today let's find out how much things can hold."}, {"do": "Point to the small cup and the large bowl."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Height under **Compare**."}, {"say": "Which is taller? Which is shorter?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Weight. She drags one into each hand."}, {"say": "Which is heavier? Which is lighter?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Holds."}, {"say": "How much a container can hold is called its capacity. Which one do you think holds more water? Which holds less?"}], "n": 4},
      {"kind": "step", "parts": [{"say": "Let's fill the one you think holds less."}, {"do": "She tilts the pitcher over it until it's full."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Will all this water fit in the other one?"}, {"do": "She drags the full one over the other to pour."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Say what happened. Room to spare:"}, {"say": "Everything fit, and there's still space at the top. This one holds more."}, {"do": "Just to the top:"}, {"say": "It's full right to the brim. They hold about the same."}, {"do": "Spills over:"}, {"say": "Some spilled over! This one holds less."}], "n": 7},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 8},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for another pair."}, {"say": "Which one do you think holds more?"}, {"do": "She fills the one she thinks holds less and pours it into the other."}], "n": 9},
      {"kind": "step", "parts": [{"do": "If you like, do this for real at the sink with a cup, a bottle and two bowls."}], "n": 10},
      {"kind": "watch", "parts": [{"do": "tall things don't always hold more. The water bottle is taller than the small bowl, and it does hold more, but the large bowl is shorter and holds the most of all."}]}
     ]},
     {"id": "22.3c", "title": "Compare Capacities", "kind": "workbook", "format": "screen", "guide": "Guide p. 297", "workbook": "Workbook p. 87", "purpose": "Reviewing 11 to 15, and comparing capacities by looking.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eleven, twelve, thirteen, fourteen and fifteen. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each box, which container holds more? Draw a circle around it. Put an X on the one that holds less."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "22.4", "title": "Cups (or Liters)", "parts": [
     {"id": "22.4a", "title": "Ordinal Numbers", "kind": "warm-up", "format": "screen", "guide": "Guide p. 298", "purpose": "First, second, third, fourth and fifth.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the left block."}, {"say": "This block is first."}, {"do": "Tap the next block."}, {"say": "Which is this one?"}, {"answer": "Second."}, {"do": "Then the third, fourth and fifth."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now listen and do these in order. First, pat your tummy with your right hand. Second, blink your eyes. Third, jump three times. Fourth, stand on your left foot. Fifth, sit down."}], "n": 3}
     ]},
     {"id": "22.4b", "title": "Measure Capacity with Cups (or Liters)", "kind": "activity", "format": "screen", "guide": "Guide p. 299", "purpose": "Cups: a unit for capacity.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the drinking cups."}, {"say": "Our cups at home are all different sizes."}, {"do": "Point to the measuring cup."}, {"say": "When we measure with cups, we mean this size. Recipes use this cup, so the food turns out right."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap the small bowl."}, {"say": "How many cups of water do you think it holds?"}, {"do": "She guesses."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She dips the measuring cup in the pitcher and pours it into the bowl, again and again until it's full. Count each cup together."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count with me**, then **Check**. She writes the number on the bowl's card."}, {"answer": "Two."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Do the same for the small cup"}, {"answer": "one"}, {"do": ", the water bottle"}, {"answer": "four"}, {"do": "and the large bowl"}, {"answer": "eighteen"}, {"do": ", guessing first each time."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Can you put them in order, from the one that holds the least to the one that holds the most?"}, {"do": "She drags them, with their cards."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "The numbers are in order too. The smallest one took the fewest cups, and the biggest took the most."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "the large bowl takes a lot of cups. If she tires, tap **Fill up** and keep counting together as the cups pour in."}]}
     ]},
     {"id": "22.4c", "title": "Compare Capacities", "kind": "workbook", "format": "screen", "guide": "Guide p. 299", "workbook": "Workbook p. 88", "purpose": "Reviewing 16 to 20, and finding the most and the least.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixteen, seventeen, eighteen, nineteen and twenty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "In each row, which container holds the most? Draw a circle around it. Which holds the least? Put an X on it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]}
   ]}
  ]},
  {"number": 8, "title": "Subtraction", "pages": "Guide pp. 303–342", "checkpoint": {"pages": "Guide p. 342", "text": "Most children at this point know that subtracting can mean taking some away or taking a group apart, and are much more comfortable taking away. They can write a simple subtraction equation with the minus and equals signs to match a story, and solve subtraction to 10 with blocks, fingers or a drawing; only some can do it in their heads. Before Unit 9, she should see amounts from 0 to 20 as tallies, fingers or ten-frames without counting, and read the numbers 0 to 20. If either is shaky, spend a few days on Ten-Frame Flash, Use Tallies to Show Numbers 11-20, the \"10 and Some More\" chants, Number Memory or What's the Missing Number? before moving on."}, "weeks": [
   {"number": 23, "title": "Take-Away Subtraction", "pages": "Guide pp. 304–316", "extras": "Make her a Subtraction Detective. Whenever she sees something eaten, used up or taken away, like a snack getting smaller or the line at the store getting shorter, she calls out \"Subtraction!\" Picture book: _The Action of Subtraction_ by Brian P. Cleary.", "lessons": [
    {"id": "23.1", "title": "Introduce Subtraction", "parts": [
     {"id": "23.1a", "title": "Play Addition War", "kind": "warm-up", "format": "screen", "guide": "Guide p. 306", "purpose": "Adding small numbers, to get ready for subtracting.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Addition War. Tap your pile to turn over two cards."}, {"do": "She taps her pile, and you tap yours."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What are your two numbers? What do they make together?"}, {"do": "She says the equation, such as"}, {"say": "Three plus two equals five."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Say yours the same way."}, {"say": "Whose is more?"}, {"do": "The greater total takes all four cards."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If you both have the same total, you each turn over two more cards, and the greater total takes them all."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check** to see both pairs on the ten-frame."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Keep playing until the piles are used up. Play two games if there's time."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if she isn't sure of a total, she uses the blocks on the ten-frame instead of guessing."}]}
     ]},
     {"id": "23.1b", "title": "Subtracting without Numbers", "kind": "activity", "format": "screen", "guide": "Guide pp. 306–307", "purpose": "Subtracting means taking some away, so there are fewer, or less.", "lines": [
      {"kind": "step", "parts": [{"say": "When we add, we put groups together. Today we'll learn a new math word: subtracting. When we subtract, we take some away."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Pencils under **Show**."}, {"say": "Can you subtract some pencils from the cup?"}, {"do": "She lifts some out."}, {"say": "Now there are fewer pencils in the cup."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Water."}, {"say": "Can you subtract some water?"}, {"do": "She tips the cup to pour some out."}, {"say": "Now there's less water in the cup."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Try any of the others: Books, Tower, Clay or Crackers. Each time, say what's fewer or less now."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check** to see how it started."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Can you think of other times we subtract?"}, {"do": "Act out one or two of her ideas around the house."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "fewer and less both work here. Don't worry if either of you mixes them up."}]}
     ]},
     {"id": "23.1c", "title": "Subtracting with Numbers", "kind": "activity", "format": "screen", "guide": "Guide pp. 307–308", "purpose": "Subtracting with numbers, and the word minus.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the paper."}, {"say": "Here are five blocks. Can you subtract three blocks from the paper?"}, {"do": "She drags three off, and they stay beside the paper."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many blocks are left on the paper?"}, {"answer": "Two."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to each group as you say it."}, {"say": "Five blocks minus three blocks equals two blocks. Minus means subtract."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four minus one, three minus three, five minus one and four minus zero."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "three minus three leaves none at all, and four minus zero leaves all four."}]}
     ]},
     {"id": "23.1d", "title": "How Many Are Left?", "kind": "workbook", "format": "screen", "guide": "Guide p. 308", "workbook": "Workbook p. 89", "purpose": "Crossing out to subtract, and writing how many are left.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some ones. Say the number each time you trace it."}, {"do": "She traces each 1, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This box says cross out two. Trace the X's on two donuts. How many donuts are left? Write the number."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now cross out one cupcake. How many are left?"}, {"do": "Then four chocolate bars and three cookies."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "when she crosses out all three cookies, the answer is zero."}]}
     ]}
    ]},
    {"id": "23.2", "title": "The Minus Sign", "parts": [
     {"id": "23.2a", "title": "Model Addition Equations with Counters", "kind": "warm-up", "format": "screen", "guide": "Guide p. 309", "purpose": "Showing addition equations with blocks, to get ready for subtraction equations.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "This says three plus two equals. Can you put three blocks under the three and two blocks under the two?"}, {"do": "She drags them."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now put them together. What does three plus two equal?"}, {"answer": "Five."}, {"do": "She drags the five card after the equals sign."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four plus one, zero plus three, two plus three and six plus zero."}], "n": 4}
     ]},
     {"id": "23.2b", "title": "Introduce Minus Sign", "kind": "activity", "format": "screen", "guide": "Guide pp. 309–310", "purpose": "The minus sign stands for the word minus.", "lines": [
      {"kind": "step", "parts": [{"say": "What's the name of the sign we use for adding?"}, {"answer": "The plus sign."}, {"say": "Today you'll learn the sign we use for subtracting."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Write**. A short line writes itself on the card."}, {"say": "This is the minus sign. It stands for the word minus."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to the toys."}, {"say": "Let's pretend you have three toys. Then you give two to your friend."}, {"do": "Drag two toys off the paper."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Drag the three card, the minus card and the two card under the toys."}, {"say": "We say three minus two. The three is how many toys you started with, and the two is how many you gave away."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many toys are left?"}, {"answer": "One."}, {"do": "Drag the equals card and the one card into place."}, {"say": "Three minus two equals one."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "always say \"minus,\" not \"take away.\" Subtraction means more than taking away, and she'll learn the other way next week."}]}
     ]},
     {"id": "23.2c", "title": "Act Out Word Problems", "kind": "activity", "format": "screen", "guide": "Guide p. 311", "purpose": "Acting out subtraction stories, and writing them with cards.", "lines": [
      {"kind": "step", "parts": [{"say": "What if you had four toys, and then you gave one to your friend?"}, {"do": "She puts four toys on the paper and drags one off."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you make the equation with your cards?"}, {"do": "She builds four minus one, then finishes it."}, {"answer": "Three."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five toys and give two away, four toys and give none away, and three toys and give all three away."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the toys she gives away stay beside the paper, so she can see what she started with, what she gave and what's left."}]}
     ]},
     {"id": "23.2d", "title": "Solve Subtraction Equations", "kind": "workbook", "format": "screen", "guide": "Guide p. 311", "workbook": "Workbook p. 90", "purpose": "Solving subtraction equations with pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some twos. Say the number each time you trace it."}, {"do": "She traces each 2, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to the stars."}, {"say": "This says five minus three. Trace the X's on three stars. How many are left? Write the number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then the suns, the moons and the rockets."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "five minus zero has no X's. Nothing goes away, so all five moons are left."}]}
     ]}
    ]},
    {"id": "23.3", "title": "Use Fingers to Show Subtraction", "parts": [
     {"id": "23.3a", "title": "Fingers Up and Fingers Down to 5 and 10", "kind": "warm-up", "format": "card", "guide": "Guide p. 312", "purpose": "The numbers that make 5 and 10, on fingers.", "lines": [
      {"kind": "step", "parts": [{"do": "Hold up one hand with three fingers up, your palm facing you."}, {"say": "How many fingers are up?"}, {"answer": "Three."}, {"say": "How many are down?"}, {"answer": "Two."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do the same with zero, one, two, four and five fingers up, in random order."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Now use both hands: five fingers up on one and three on the other."}, {"say": "How many fingers are up?"}, {"answer": "Eight."}, {"say": "How many are down?"}, {"answer": "Two."}, {"do": "Turn your hands around so she can see the two."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Do the same with other amounts from zero to ten, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "up and down always make five on one hand, and ten on two."}]}
     ]},
     {"id": "23.3b", "title": "Use Fingers to Show Subtraction", "kind": "activity", "format": "screen", "guide": "Guide pp. 312–313", "purpose": "Solving subtraction with fingers.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "This says five minus two equals. Here's how to show it. I hold up five fingers. Then I subtract two by tucking two fingers down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Three fingers are still up, so five minus two equals three."}, {"do": "Drag the three card into place."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four minus three."}, {"say": "Can you show it with your fingers?"}, {"do": "She holds up four and tucks three down."}, {"say": "How many are still up?"}, {"answer": "One."}, {"do": "She drags the one card into place."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for three minus one, five minus four, two minus two and four minus one."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "these numbers are small on purpose, so she can think about what subtraction means."}]}
     ]},
     {"id": "23.3c", "title": "Subtraction", "kind": "workbook", "format": "screen", "guide": "Guide p. 313", "workbook": "Workbook p. 91", "purpose": "Crossing out to match an equation.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some threes. Say the number each time you trace it."}, {"do": "She traces each 3, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This says eight minus three. Trace the X's on three balloons. How many are left? Write the number."}], "n": 2},
      {"kind": "step", "parts": [{"say": "This one says four minus four. Can you X four balloons?"}, {"do": "Then six minus one and seven minus three."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "23.4", "title": "Subtraction Equations", "parts": [
     {"id": "23.4a", "title": "Measure with Repeating Units", "kind": "warm-up", "format": "screen", "guide": "Guide p. 314", "purpose": "Measuring length with squares, and finding the longest and shortest.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's measure these lines with squares. Can you put squares along the first line, from one end to the other?"}, {"do": "She drags them on."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Make sure there are no gaps between the squares. How many squares long is it?"}, {"answer": "Five."}, {"do": "She writes 5 in the box."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She measures each line and writes its length."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Which line is the shortest? Which is the longest?"}, {"answer": "The one-square line. The ten-square line."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five new lines."}], "n": 6}
     ]},
     {"id": "23.4b", "title": "Create Equations to Match Counters", "kind": "activity", "format": "screen", "guide": "Guide pp. 314–315", "purpose": "What each number and sign in an equation stands for.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "This says four minus one equals three. Can you show it with your fingers?"}, {"do": "She holds up four and tucks one down."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now let's pretend the blocks are crackers."}, {"do": "Point to the four blocks on the plate."}, {"say": "Here's your plate of crackers. The equation says minus one, so let's pretend you ate one."}, {"do": "She drags one off the plate."}, {"say": "How many are left?"}, {"answer": "Three."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What does the four stand for?"}, {"answer": "The crackers I started with."}, {"say": "The one?"}, {"answer": "The one I ate."}, {"say": "The three?"}, {"answer": "The crackers left."}], "n": 3},
      {"kind": "step", "parts": [{"say": "What does the minus sign mean?"}, {"answer": "Subtracting the one."}, {"say": "And the equals sign?"}, {"answer": "Four minus one is the same as three."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "You had six crackers, and then you ate four."}, {"do": "She drags four off and builds the equation with her cards."}, {"answer": "Six minus four equals two."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for eight crackers and eat one, five and eat all five, six and eat five, seven and eat none because you weren't hungry, and seven and eat two."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "she can pick a favorite snack for the blocks to be."}]}
     ]},
     {"id": "23.4c", "title": "Create and Solve Subtraction Equations", "kind": "workbook", "format": "screen", "guide": "Guide p. 315", "workbook": "Workbook p. 92", "purpose": "Writing a whole subtraction equation to match a picture.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some fours. Say the number each time you trace it."}, {"do": "She traces each 4, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to the first box."}, {"say": "There were three popsicles, and someone ate one. See the empty stick? Trace the one. How many popsicles are left?"}, {"answer": "Two."}, {"do": "She writes 2."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many popsicles were there here? How many were eaten?"}, {"do": "She writes how many were eaten, then how many are left. Then the other two boxes."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "each bare stick is a popsicle someone ate. In the last box, all four were eaten."}]}
     ]}
    ]}
   ]},
   {"number": 24, "title": "Take-Apart Subtraction", "pages": "Guide pp. 317–330", "extras": "Play Subtraction Bowling. Set up six paper or plastic cups in a triangle and let her roll a soft ball at them, then close her eyes. Tell her how many she knocked down, and she works out how many are still standing. Picture book: _If You Were a Minus Sign_ by Trisha Speed Shaskan.", "lessons": [
    {"id": "24.1", "title": "Two Ways to Understand Subtraction", "parts": [
     {"id": "24.1a", "title": "Combinations That Make 10", "kind": "warm-up", "format": "screen", "guide": "Guide p. 319", "purpose": "The pairs that make 10, to get ready for taking apart.", "lines": [
      {"kind": "step", "parts": [{"do": "The card covers the last block."}, {"say": "How many blocks can you see?"}, {"answer": "Nine."}, {"say": "How many are hiding?"}, {"answer": "One."}], "n": 1},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the card covering one to five blocks, in random order."}], "n": 3}
     ]},
     {"id": "24.1b", "title": "Take-Apart Subtraction", "kind": "activity", "format": "screen", "guide": "Guide pp. 319–320", "purpose": "Subtracting can mean taking a group apart, too.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the cards."}, {"say": "This says five minus two equals three. Can you act it out with the crackers?"}, {"do": "She drags five blocks onto the plate and two off."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she isn't sure:"}, {"say": "The five means you start with five crackers. What does the two stand for?"}, {"answer": "The two I ate."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Sometimes we subtract when we take something away, like eating crackers. We can also subtract when we take a group apart. Do you ever take things apart?"}], "n": 4},
      {"kind": "step", "parts": [{"say": "Have you seen anyone else take something apart?"}, {"do": "Talk about her ideas."}], "n": 5},
      {"kind": "step", "parts": [{"say": "When we take something apart, nothing gets eaten or taken away. We just split it into smaller groups."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she doesn't need to remember the names. Knowing that both kinds are subtraction is what matters."}]}
     ]},
     {"id": "24.1c", "title": "Use Subtraction in a Take-Apart Situation", "kind": "activity", "format": "screen", "guide": "Guide pp. 320–321", "purpose": "Writing an equation for a group taken apart.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's pretend we're playing with these five toys together."}, {"do": "Drag two toys to your rug."}, {"say": "If I use two toys, how many are there for you?"}, {"answer": "Three."}, {"do": "She drags the rest to her rug."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Drag the five card into the row."}, {"say": "We started with five toys."}, {"do": "Then the minus card and the two card."}, {"say": "Then we split off two for me."}, {"do": "Then the equals card and the three card."}, {"say": "That leaves three for you. Five minus two equals three."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "What if we started with six toys, and I played with one?"}, {"do": "She splits them and builds the equation."}, {"answer": "Six minus one equals five."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for four toys and you play with three, five toys and you play with all five, and three toys and you play with none."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "no toys go away. They're all still there, just in two groups."}]}
     ]},
     {"id": "24.1d", "title": "Solve Take-Apart Subtraction Problems", "kind": "workbook", "format": "screen", "guide": "Guide p. 321", "workbook": "Workbook p. 93", "purpose": "Solving take-apart problems with pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some fives. Say the number each time you trace it."}, {"do": "She traces each 5, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to the first box."}, {"say": "There are five pencils, split into two cups. This cup has two. How many does the other cup have?"}, {"answer": "Three."}, {"do": "She writes 3."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then the other five boxes."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the number after the minus sign is always the cup on the left."}]}
     ]}
    ]},
    {"id": "24.2", "title": "Take-Apart Subtraction", "parts": [
     {"id": "24.2a", "title": "Follow Directions to a Secret Object", "kind": "warm-up", "format": "screen", "guide": "Guide p. 322", "purpose": "Following and giving directions with forward, backward, left and right.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick a secret object under **Secret**."}, {"say": "I'm thinking of something in this room. Follow my directions and see if you can find it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Give her directions with forward, backward, left and right, such as"}, {"say": "Take three steps forward. Turn left."}, {"do": "She taps the tiles. When she stops, she guesses what you chose."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Back to start**, then **Next round** for another secret object."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Switch**. She picks a secret object and tells you the directions, and you tap the tiles."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Then play it in your own room too."}], "n": 6}
     ]},
     {"id": "24.2b", "title": "Create Equations to Match Take-Apart Subtraction Situations", "kind": "activity", "format": "screen", "guide": "Guide pp. 322–323", "purpose": "Writing equations for 10 taken apart.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's pretend these blocks are ten cookies to share."}, {"do": "Drag the pencil so it splits eight from two."}, {"say": "If I get eight cookies, how many do you get?"}, {"answer": "Two."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Drag the ten card into the row."}, {"say": "There are ten cookies."}, {"do": "Then the minus card and the eight card."}, {"say": "We split off eight for me."}, {"do": "Then the equals card and the two card."}, {"say": "That leaves two for you. Ten minus eight equals two."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "What if I get four cookies, and you get the rest?"}, {"do": "She moves the pencil and builds the equation."}, {"answer": "Ten minus four equals six."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for seven, five, two and one cookies for you to have, and the rest for her."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the thick line in the middle helps. Six is five and one more."}]}
     ]},
     {"id": "24.2c", "title": "Subtract on the Ten-Frame", "kind": "workbook", "format": "screen", "guide": "Guide p. 323", "workbook": "Workbook p. 94", "purpose": "Solving take-apart problems on the ten-frame.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some sixes. Say the number each time you trace it."}, {"do": "She traces each 6, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This says ten minus nine. There are ten crackers, split into two groups. One group has nine. How many are in the other group?"}, {"answer": "One."}, {"do": "She writes 1."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then ten minus eight and ten minus seven."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "24.3", "title": "More Take-Apart Subtraction", "parts": [
     {"id": "24.3a", "title": "Number Memory (11-20)", "kind": "warm-up", "format": "screen", "guide": "Guide p. 324", "purpose": "Reading the numbers 11 to 20.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Number Memory. Turn over two cards, and say each number. If they're the same, you keep them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over two cards and reads them. If they match, she keeps them. If not, they turn back over."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until every card is in a pair."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** to see each card's number as ten and some more."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she says each number out loud as it turns over. That's the practice."}]}
     ]},
     {"id": "24.3b", "title": "Penny Riddles", "kind": "activity", "format": "screen", "guide": "Guide pp. 324–326", "purpose": "Taking apart a group of pennies into heads and tails.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the big penny."}, {"say": "This side is heads, and this side is tails."}, {"do": "She taps to flip it."}, {"say": "Is it heads or tails?"}, {"do": "Flip it a few times."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for five pennies."}, {"say": "Here's a riddle. I have five pennies. Three show heads, and the rest show tails. How many show tails?"}, {"do": "She taps pennies to turn them until they match."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many show tails?"}, {"answer": "Two."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Drag the five card, the minus card and the three card into the row."}, {"say": "Five pennies, and three are heads."}, {"do": "Then the equals card and the two card."}, {"say": "So two are tails."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for six pennies and one heads, six and four heads, nine and four heads, eight and eight heads, ten and five heads, seven and three heads, and ten and two heads. She arranges the pennies and builds each equation."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "most children need to arrange the pennies before they know the answer, and may try a few ways first. That's how it's meant to go."}]}
     ]},
     {"id": "24.3c", "title": "Use Pictures to Solve Subtraction Problems", "kind": "workbook", "format": "screen", "guide": "Guide p. 326", "workbook": "Workbook p. 95", "purpose": "Solving take-apart problems with pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some sevens. Say the number each time you trace it."}, {"do": "She traces each 7, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This says eight minus seven. There are eight butterflies. Seven are orange, and the rest are yellow. How many are yellow?"}, {"answer": "One."}, {"do": "She writes 1."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then the other three boxes."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "24.4", "title": "Draw Pictures to Solve Subtraction Problems", "parts": [
     {"id": "24.4a", "title": "Use Tallies to Show Numbers 11-20", "kind": "warm-up", "format": "screen", "guide": "Guide p. 327", "purpose": "Showing 11 to 20 as 10 and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put the tally cards in order, from the fewest tallies to the most?"}, {"do": "She drags them into a row."}, {"say": "How many tallies on each card?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to turn over a number card."}, {"say": "What number is this?"}, {"answer": "Seventeen."}, {"say": "Can you show it with tally cards?"}, {"do": "She drags the ten card and the seven card under it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the other numbers from eleven to twenty, in random order."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "every number from eleven to nineteen is the ten card and one more card. Twenty is two tens."}]}
     ]},
     {"id": "24.4b", "title": "Draw Pictures and Write Equations to Match Word Problems", "kind": "activity", "format": "screen", "guide": "Guide pp. 327–329", "purpose": "Drawing a picture and writing an equation for a story.", "lines": [
      {"kind": "step", "parts": [{"say": "Try to picture this story. There were five socks. Four had stripes, and the rest had polka dots. How many had polka dots?"}, {"do": "Point to the five sock outlines."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you put stripes on four socks?"}, {"do": "She draws them."}, {"say": "How many have polka dots?"}, {"answer": "One."}, {"do": "She draws polka dots on the last sock."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Write**. Five minus four equals one writes itself under the picture."}, {"say": "Which part of the picture is the five?"}, {"answer": "The five socks."}, {"say": "The four?"}, {"answer": "The striped socks."}, {"say": "The one?"}, {"answer": "The polka-dot sock."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Rachel had seven pieces of candy."}, {"do": "She draws seven candy outlines, or tap **Outlines**."}, {"say": "Five were grape, and the rest were lemon."}, {"do": "She colors five purple and the rest yellow."}, {"say": "How many were lemon?"}, {"answer": "Two."}, {"do": "She writes the equation."}, {"answer": "Seven minus five equals two."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Sam decorated eight cookies with his mom. He put green frosting on four and sprinkles on the rest. How many had sprinkles?"}, {"answer": "Four."}, {"do": "She draws, colors and writes."}, {"answer": "Eight minus four equals four."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "I checked out six books from the library. Four were about horses, and the rest were about dinosaurs. How many were about dinosaurs?"}, {"answer": "Two."}, {"do": "She draws an H or a horse on four, and a D or a dinosaur on the rest, and writes."}, {"answer": "Six minus four equals two."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "if writing is too slow today, she can build the equation with **Number cards**, or tell you and you write it. Drawing the story is the main thing."}]}
     ]},
     {"id": "24.4c", "title": "Use Pictures to Solve Subtraction Problems", "kind": "workbook", "format": "screen", "guide": "Guide p. 329", "workbook": "Workbook p. 96", "purpose": "Solving take-apart problems with pictures.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some eights. Say the number each time you trace it."}, {"do": "She traces each 8, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This says nine minus eight. There are nine cupcakes. Eight have chocolate frosting, and the rest have vanilla. How many have vanilla?"}, {"answer": "One."}, {"do": "She writes 1."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then the other three boxes."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 25, "title": "Subtraction Practice", "pages": "Guide pp. 331–341", "extras": "Look for small subtractions in your day. \"There were six shoes on the mat, and you put on two. How many are still on the mat?\" Picture book: _Subtraction Action_ by Loreen Leedy.", "lessons": [
    {"id": "25.1", "title": "Subtract on the Ten-Frame", "parts": [
     {"id": "25.1a", "title": "Make Symmetric Designs", "kind": "warm-up", "format": "screen", "guide": "Guide p. 333", "purpose": "Making designs that match on both sides.", "lines": [
      {"kind": "step", "parts": [{"say": "What do you remember about symmetric designs?"}, {"answer": "The two sides are mirror images."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Point to the fold."}, {"say": "Can you make a design with pattern blocks that's the same on both sides of the fold?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she needs a start, tap **Start a design**."}, {"say": "Can you make the right side match?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Again** to clear the mat and make another one."}], "n": 5}
     ]},
     {"id": "25.1b", "title": "Subtract on the Ten-Frame", "kind": "activity", "format": "screen", "guide": "Guide pp. 333–334", "purpose": "Taking away and taking apart give the same answer.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Write**. Eight minus three equals writes itself on the paper."}, {"say": "Here are eight blocks. We can solve this by taking apart or by taking away. Let's try both."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Drag the pencil so it splits three from five."}, {"say": "Now there are two groups. One has three. How many are in the other?"}, {"answer": "Five."}, {"say": "So what's eight minus three?"}, {"answer": "Five."}, {"do": "She writes 5 on the paper."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Move the pencil away."}, {"say": "Now let's take three away."}, {"do": "She taps three blocks off the right end."}, {"say": "How many are left?"}, {"answer": "Five."}, {"say": "The same answer, both ways."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for nine minus two."}, {"say": "You can use whichever way you like."}, {"do": "She fills the frame and solves it, then writes the answer."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for ten minus three, eight minus four, seven minus three, six minus five, seven minus seven and eight minus zero."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if she just knows an answer, she doesn't need the blocks."}]}
     ]},
     {"id": "25.1c", "title": "Use the Ten-Frame to Solve Subtraction Problems", "kind": "workbook", "format": "screen", "guide": "Guide p. 334", "workbook": "Workbook p. 97", "purpose": "Solving subtraction on the ten-frame.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some nines. Say the number each time you trace it."}, {"do": "She traces each 9, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This says nine minus three. Three blueberries are crossed out. How many are left?"}, {"answer": "Six."}, {"do": "She writes 6."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then ten minus four and eight minus four."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "25.2", "title": "Subtract 0, 1, and 2", "parts": [
     {"id": "25.2a", "title": "Find 1 or 2 Less with Number Cards", "kind": "warm-up", "format": "screen", "guide": "Guide p. 335", "purpose": "Finding 1 less and 2 less than a number.", "lines": [
      {"kind": "step", "parts": [{"say": "Turn over a card."}, {"do": "She taps one."}, {"say": "What number is one less?"}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "She turns over each card in turn and says one less."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick 2 under **Less by**. The one card is gone."}, {"say": "Now tell me two less."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she isn't sure, **Check** shows the number on the ten-frame with one or two blocks lifting off."}]}
     ]},
     {"id": "25.2b", "title": "Play Race to 0", "kind": "activity", "format": "screen", "guide": "Guide pp. 335–336", "purpose": "Subtracting 0, 1 and 2, and saying the equation.", "lines": [
      {"kind": "step", "parts": [{"say": "We've played Race to Zero before. This time we'll say minus and equals, and there are zero cards too. Which frame do you want?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap the pile to turn over a card. On your turn:"}, {"say": "I have ten, and I turned over a two. Ten minus two equals eight."}, {"do": "Tap two blocks off the right end."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Her turn. She turns a card, takes that many blocks off, and says the equation."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** to see the equation for that move."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep taking turns until one frame is empty. Play two games."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "blocks always come off from the right, so she can see how many are left at a glance."}]}
     ]},
     {"id": "25.2c", "title": "Subtract 0, 1, or 2", "kind": "workbook", "format": "screen", "guide": "Guide p. 336", "workbook": "Workbook p. 98", "purpose": "Practice subtracting 0, 1 and 2.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some tens. Write the one first, then the zero. Say the number each time."}, {"do": "She traces each 10, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This says nine minus two. How many jelly beans are left?"}, {"answer": "Seven."}, {"do": "She writes 7. She can X the two she subtracts if it helps."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then eight minus one and seven minus two."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the ten-frame and blocks are there if she wants them, but she doesn't need them if she knows."}]}
     ]}
    ]},
    {"id": "25.3", "title": "Subtraction War", "parts": [
     {"id": "25.3a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 337", "purpose": "Coin values, and amounts to 20 cents at a glance.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the dime and the penny."}, {"say": "What's this coin called? How much is it worth?"}, {"answer": "A dime, ten cents. A penny, one cent."}], "n": 1},
      {"kind": "step", "parts": [{"say": "I'll show you some coins for just a moment. Tell me how many cents they're worth."}, {"do": "Tap **Peek**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many cents?"}, {"answer": "Twelve cents."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts up to nineteen cents, in random order, then two dimes."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "from fifteen cents on, the pennies sit as five and some more. Make **Peek length** shorter as she gets quicker, but keep it a challenge, not a frustration."}]}
     ]},
     {"id": "25.3b", "title": "Play Subtraction War", "kind": "activity", "format": "screen", "guide": "Guide p. 338", "purpose": "Subtracting numbers to 5.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Subtraction War. Turn over two cards, and subtract the smaller number from the bigger one."}, {"do": "She taps her pile, and you tap yours."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What's your equation?"}, {"do": "She says it, such as"}, {"say": "Five minus two equals three."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Say yours."}, {"say": "Whose answer is more?"}, {"do": "The greater answer takes all four cards."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If your answers are the same, you each turn over two more cards, and the greater answer takes them all."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check** to see each problem on the ten-frame."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Keep playing until the piles are used up. Play two games if there's time."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she can take away or take apart, in her head or with blocks. If she isn't sure, she uses the ten-frame instead of guessing."}]}
     ]},
     {"id": "25.3c", "title": "Subtraction", "kind": "workbook", "format": "screen", "guide": "Guide p. 338", "workbook": "Workbook p. 99", "purpose": "Practice subtracting numbers to 5.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some elevens. Write a one, then another one. Say the number each time."}, {"do": "She traces each 11, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the ten-frame and blocks are there if she wants them, but she doesn't need them if she knows."}]}
     ]}
    ]},
    {"id": "25.4", "title": "Subtraction War", "parts": [
     {"id": "25.4a", "title": "\"10 and Some More\" Chant with Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 339", "purpose": "Counting to 20 and back, and 11 to 20 as ten and some more.", "lines": [
      {"kind": "step", "parts": [{"do": "Crouch down together. Count up to twenty, rising a little with each number until you're standing tall."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Count back down from twenty, crouching a little more with each number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Hold up all ten fingers. She holds up one."}, {"say": "Ten and one, eleven!"}, {"do": "She raises one more finger."}, {"say": "Ten and two, twelve!"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Keep going, one more finger each time, up to"}, {"say": "Ten and ten, twenty!"}], "n": 4},
      {"kind": "watch", "parts": [{"do": "a steady beat makes the chant easy to remember."}]}
     ]},
     {"id": "25.4b", "title": "Play Subtraction War", "kind": "activity", "format": "screen", "guide": "Guide pp. 339–340", "purpose": "Subtracting numbers to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Subtraction War again. This time the cards go up to ten."}, {"do": "She taps her pile, and you tap yours."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What's your equation?"}, {"do": "She says it, such as"}, {"say": "Nine minus five equals four."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Say yours. The greater answer takes all four cards. If your answers are the same, you each turn over two more."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** to see each problem on the ten-frame."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Keep playing until the piles are used up."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she isn't sure, she uses the ten-frame instead of guessing."}]}
     ]},
     {"id": "25.4c", "title": "Subtraction Practice", "kind": "workbook", "format": "screen", "guide": "Guide p. 340", "workbook": "Workbook p. 100", "purpose": "Subtracting numbers to 10, in pairs that go together.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace some twelves. Write the one, then the two. Say the number each time."}, {"do": "She traces each 12, saying its name."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you solve these? Write each answer."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "each box has two problems that go together. Ten minus six is four, so ten minus four is six. If she notices, wonderful. If she works each one out, that's fine too."}]}
     ]}
    ]}
   ]}
  ]},
  {"number": 9, "title": "Numbers to 100", "pages": "Guide pp. 343–382", "checkpoint": {"pages": "Guide p. 382", "text": "Most children at this point count to 100 by 1s, 5s and 10s and to 50 by 2s, though they may still need a hand where a new ten starts. They write numbers to 30 more and more accurately, even if one still comes out backward now and then, and read numbers to 50, using the 100 Chart's patterns for bigger ones. She doesn't need to master the numbers to 100 before Unit 10; its warm-ups keep practicing them, and first grade finishes the job."}, "weeks": [
   {"number": 26, "title": "Numbers to 30", "pages": "Guide pp. 344–357", "extras": "Count the socks in her drawer together by 2s, and add on the lone sock if there's one left over. Picture book: _How Many Feet in the Bed?_ by Diane Johnston Hamm. Afterward, count the feet in your own family by 2s.", "lessons": [
    {"id": "26.1", "title": "Count to 30", "parts": [
     {"id": "26.1a", "title": "\"Ten and Some More\" Chant with Fingers", "kind": "warm-up", "format": "card", "guide": "Guide p. 346", "purpose": "The numbers 11 to 20 as ten and some more.", "lines": [
      {"kind": "step", "parts": [{"do": "Hold up all ten fingers, and have her hold up one. Say it with a beat:"}, {"say": "Ten and one. Eleven!"}], "n": 1},
      {"kind": "step", "parts": [{"do": "She raises one more finger."}, {"say": "Ten and two. Twelve!"}, {"do": "Keep going together up to"}, {"say": "Ten and ten. Twenty!"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Now go back down. She puts one finger down each time."}, {"say": "Ten and nine. Nineteen!"}, {"do": "Keep going down to eleven."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "your ten fingers stay up the whole time. Hers show the \"some more.\""}]}
     ]},
     {"id": "26.1b", "title": "Count to 30", "kind": "activity", "format": "screen", "guide": "Guide pp. 346–347", "purpose": "Counting to 30, one number for each thing.", "lines": [
      {"kind": "step", "parts": [{"say": "You can already count to twenty. Today we'll count to thirty. Listen for a pattern after twenty."}, {"do": "Count slowly to thirty."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What did you notice?"}, {"answer": "Twenty-one, twenty-two, twenty-three… sounds like one, two, three."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now count with me. Say all the numbers you remember."}, {"do": "Count to thirty together."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Let's hop thirty times, and count each hop."}, {"do": "Then tap the table thirty times together."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Point to the pile of blocks."}, {"say": "How many blocks do you think are here?"}, {"do": "She guesses."}, {"say": "Let's count them. Slide each block over as you count it."}, {"do": "She drags each block to a new pile."}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two more piles. Ask for a guess each time before she counts."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "one number for each block. If she rushes, slow her down. Thirty often comes out \"firty,\" which is normal; it can make thirty and forty easy to mix up later."}]}
     ]},
     {"id": "26.1c", "title": "Introduce the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide p. 347", "purpose": "Getting to know the 100 Chart.", "lines": [
      {"kind": "step", "parts": [{"say": "This is a 100 Chart. It has all the numbers from one to one hundred. You'll learn to count all the way to one hundred soon."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's count to thirty, and the chart will show each number."}, {"do": "Tap **Count with me** and count together."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What patterns do you see on the chart?"}, {"do": "Press and hold a square to light its column if she wants to look closer."}, {"answer": "Answers will vary. The last column all ends in zero."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "it's fine if she doesn't see many patterns yet. Asking now helps her look for them later."}]}
     ]},
     {"id": "26.1d", "title": "Write Numbers in the Teens", "kind": "workbook", "format": "screen", "guide": "Guide p. 348", "workbook": "Workbook p. 101", "purpose": "Writing 13, and numbers to 20 from ten-frames.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace thirteen. Write the one first, then the three. Say the number each time."}, {"do": "Tap **Show me** if she wants to see it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many beans are on each pair of ten-frames? Write the number. The first one shows you how."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If a number comes out backward, tap **Number cards**."}, {"say": "Seventeen is ten and how many more?"}, {"answer": "Seven."}, {"do": "She slides the 7 card onto the 10 card's zero, then copies the number."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "the top frame is a full ten, so she only needs to count the bottom one."}]}
     ]}
    ]},
    {"id": "26.2", "title": "Count to 30 by 2s", "parts": [
     {"id": "26.2a", "title": "Measure with Repeating Units", "kind": "warm-up", "format": "screen", "guide": "Guide p. 349", "purpose": "Measuring length with squares, with no gaps.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you measure each line with the orange squares? Line them up from one end to the other, with no gaps."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She drags squares onto a line."}, {"say": "How many squares long is it?"}, {"do": "She writes the number in the box at its end."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same for each line."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Which line is the shortest?"}, {"answer": "The 2."}, {"say": "Which is the longest?"}, {"answer": "The 9."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5}
     ]},
     {"id": "26.2b", "title": "Count Out a Given Quantity", "kind": "activity", "format": "screen", "guide": "Guide p. 349", "purpose": "Counting out a set number of things, up to 30.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's count to thirty together."}, {"do": "Count with her."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's play restaurant. You're the server, and these blocks are cookies. I'm so hungry. May I have twenty-eight cookies, please?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "She drags blocks onto your plate, counting each one."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count with me**. Pretend to eat them up."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for twenty-three cookies, then thirty. Keep the thirty for the next activity."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she says one number for each block she moves."}]}
     ]},
     {"id": "26.2c", "title": "Count by 2s", "kind": "activity", "format": "screen", "guide": "Guide p. 350", "purpose": "Counting by 2s to 30.", "lines": [
      {"kind": "step", "parts": [{"say": "Counting thirty cookies takes a long time. A faster way is to count two at a time."}, {"do": "Slide two blocks at a time."}, {"say": "Two, four, six, eight…"}, {"do": "up to thirty."}], "n": 1},
      {"kind": "step", "parts": [{"say": "We still count every cookie, but we only say every other number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round**. Four blocks go away, leaving twenty-six. Count them by 2s again, and have her join in."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**. Two blocks come back, making twenty-eight."}, {"say": "Can you count these by 2s?"}, {"do": "She slides two at a time."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Count by 2s**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Chart**."}, {"say": "Let's count by 2s on the 100 Chart."}, {"do": "Tap **Count by 2s**, and count to thirty together."}], "n": 6},
      {"kind": "step", "parts": [{"say": "If I didn't know how, how would you tell me to count by 2s on the chart?"}, {"answer": "Skip every other number."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "all these piles are even, so nothing is left over. Leftovers come in Lesson 26.4."}]}
     ]},
     {"id": "26.2d", "title": "Count by 2s", "kind": "workbook", "format": "screen", "guide": "Guide p. 350", "workbook": "Workbook p. 102", "purpose": "Writing 14, and counting pairs by 2s.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace fourteen. Write the one first, then the four. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each picture is a pair of socks. Count the socks by 2s, and write how many."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she counts by 1s, ask her to count again by 2s."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If a number comes out backward, tap **Number cards** and build it as ten and some more."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5}
     ]}
    ]},
    {"id": "26.3", "title": "Combinations of \"20 and Some More\"", "parts": [
     {"id": "26.3a", "title": "\"10 and Some More\" Chant with Number Cards", "kind": "warm-up", "format": "screen", "guide": "Guide p. 351", "purpose": "Reading 11 to 20 as ten and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you put these cards in order, from eleven to twenty?"}, {"do": "She drags them into a row."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Say the chant with a beat while she taps each card:"}, {"say": "Ten and one. Eleven! Ten and two. Twelve!"}, {"do": "Go up to twenty, then back down to eleven."}], "n": 3}
     ]},
     {"id": "26.3b", "title": "Make Combinations of \"20 and Some More\" on Ten-Frames", "kind": "activity", "format": "screen", "guide": "Guide pp. 352–353", "purpose": "Seeing 21 to 30 as twenty and some more.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Pile under **Show**."}, {"say": "Can you count out thirty blocks?"}, {"do": "She counts them into a pile. Check with **Count with me**."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** while she isn't looking, and four blocks disappear."}, {"say": "How many do you think there are now?"}, {"do": "She guesses, then counts by 2s."}, {"answer": "Twenty-six."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick Ten-frames."}, {"say": "Ten-frames help us see how many without counting. Watch."}, {"do": "Tap to fill both top frames quickly, without counting."}, {"say": "That's twenty."}, {"do": "Point to the big 20 card."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap once to put a block on the bottom frame."}, {"say": "That's one more."}, {"do": "Slide the 1 card onto the 20 card's zero."}, {"say": "Twenty and one make twenty-one. This is twenty-one."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you find twenty-one on the 100 Chart?"}, {"do": "She taps it."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Let's add one more."}, {"do": "She taps to add a block, slides the matching card on, and finds the number on the chart. Keep going to thirty."}], "n": 6},
      {"kind": "step", "parts": [{"do": "At thirty:"}, {"say": "Now we have three tens. Three tens make thirty. Can you hear three in thirty?"}, {"do": "Tap **Write** to write the 30 card, and find thirty on the chart."}], "n": 7},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 8},
      {"kind": "watch", "parts": [{"do": "she doesn't need to count the full frames. Twenty is twenty."}]}
     ]},
     {"id": "26.3c", "title": "Match Quantities and Numbers", "kind": "workbook", "format": "screen", "guide": "Guide p. 353", "workbook": "Workbook p. 103", "purpose": "Writing 15, and matching twenty and some more to numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace fifteen. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many stars are in each set of frames? Draw a line to its number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she starts counting every star:"}, {"say": "What twenty and some more do you see?"}, {"answer": "Twenty and four."}, {"do": "Tap **Number cards** and slide the 4 onto the 20."}, {"say": "Now find that number."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "26.4", "title": "Written Numbers to 30", "parts": [
     {"id": "26.4a", "title": "Penny Riddles", "kind": "warm-up", "format": "screen", "guide": "Guide pp. 354–355", "purpose": "Take-apart subtraction with pennies.", "lines": [
      {"kind": "step", "parts": [{"say": "Here's a penny. This side is heads, and this side is tails."}, {"do": "Tap a penny to flip it."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Here's a riddle. I have six pennies. Two show heads, and the rest show tails. How many show tails?"}, {"do": "She flips pennies to match."}, {"answer": "Four."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you make a subtraction equation to match?"}, {"do": "She drags cards into place."}, {"answer": "6 − 2 = 4."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the next riddles: five pennies, three heads"}, {"answer": "2 tails"}, {"do": "; nine, five heads"}, {"answer": "4"}, {"do": "; seven, seven heads"}, {"answer": "0"}, {"do": "; ten, five heads"}, {"answer": "5"}, {"do": "; seven, no heads"}, {"answer": "7"}, {"do": "."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "most children need to set out the pennies before they know the answer. That's the point."}]}
     ]},
     {"id": "26.4b", "title": "Count by 2s with a Leftover", "kind": "activity", "format": "screen", "guide": "Guide p. 355", "purpose": "Counting by 2s when one is left over.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you count out thirty blocks?"}, {"do": "She counts them into a pile."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** while she isn't looking, and five disappear."}, {"say": "How many do you think are left?"}, {"do": "She guesses, then counts by 2s."}], "n": 2},
      {"kind": "step", "parts": [{"do": "At twenty-four, one block is left. If she knows:"}, {"say": "Yes! One more than twenty-four is twenty-five."}, {"do": "If not:"}, {"say": "That's twenty-four. There's one more, so we count on one. Twenty-four… twenty-five."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count by 2s**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for twenty-three, then twenty-nine. Count by 2s and add on the last one each time."}], "n": 5}
     ]},
     {"id": "26.4c", "title": "Use Counters to Model Written Numbers to 30", "kind": "activity", "format": "screen", "guide": "Guide pp. 355–356", "purpose": "Reading numbers to 30 and building them as twenty and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play chocolate store. The blocks are chocolates, and the ten-frames are the boxes. I'm the customer."}, {"do": "Slide the 9 card onto the 20 card."}, {"say": "May I have twenty-nine chocolates, please?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "She taps to fill the boxes. If she starts counting from one:"}, {"say": "The store is very busy today! Can you use twenty and some more so it's faster?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for twenty-three, twenty-five, twenty, and twenty-four. Say each order out loud as you show the cards."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Swap**."}, {"say": "Now you're the customer."}, {"do": "She builds an order with the cards and says it, and you fill the boxes."}], "n": 5}
     ]},
     {"id": "26.4d", "title": "Match Quantities and Numbers", "kind": "workbook", "format": "screen", "guide": "Guide p. 356", "workbook": "Workbook p. 104", "purpose": "Writing 16, and matching twenty and some more to numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixteen. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many dots are in each set of frames? Draw a line to its number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she starts counting every dot:"}, {"say": "What twenty and some more do you see?"}, {"answer": "Twenty and nine."}, {"do": "Build it with **Number cards**, then look for it."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 27, "title": "Numbers to 50", "pages": "Guide pp. 358–370", "extras": "Point out numbers from 31 to 50 when you see them, like a clock that says 3:35 or a scoreboard with 42 points. Picture book: _Eggs and Legs: Counting by Twos_ by Michael Dahl. Afterward, find the hidden numbers on its last page.", "lessons": [
    {"id": "27.1", "title": "Count to 50 by 1s and 2s", "parts": [
     {"id": "27.1a", "title": "Number Memory (11-20)", "kind": "warm-up", "format": "screen", "guide": "Guide p. 360", "purpose": "Reading the numbers 11 to 20.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play memory. Turn over two cards and say each number. If they match, you keep them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over two cards. If they don't match, they turn back over."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Then it's your turn. Take turns until all the pairs are found."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check** on a card to build it from the 10 card and a ones card."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she's stuck on a number, think \"ten and some more.\" Ten and seven is seventeen."}]}
     ]},
     {"id": "27.1b", "title": "Count to 50", "kind": "activity", "format": "screen", "guide": "Guide pp. 360–361", "purpose": "Counting to 50.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Chart under **Show**."}, {"say": "You can count to thirty. Today let's count to fifty."}, {"do": "Tap **Count with me** and count together, as much as she can."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What patterns did you hear?"}, {"answer": "Thirty-one, thirty-two… and forty-one, forty-two… go like one, two."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's clap fifty times, and count each clap."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Paper."}, {"say": "Can you draw fifty Xs? Count each one as you draw it."}, {"do": "If that's a lot of drawing, draw some yourself while she counts."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "39 to 40 and 49 to 50 are the hard spots. If she says \"thirty-ten,\" count on together."}]}
     ]},
     {"id": "27.1c", "title": "Count to 50 Scavenger Hunt", "kind": "activity", "format": "screen", "guide": "Guide p. 361", "purpose": "Counting out 50 by 1s and by 2s.", "lines": [
      {"kind": "step", "parts": [{"say": "What do we have at least fifty of?"}, {"answer": "Crayons, pasta, buttons, pennies, blocks…"}, {"say": "Let's pick three."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Open the first place."}, {"say": "Can you count out fifty, one at a time?"}, {"do": "She drags each one to a new pile. Check with **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Open the second place."}, {"say": "Watch me count these by 2s."}, {"do": "Count fifty by 2s, and she joins in. Check with **Count by 2s**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Open the third place."}, {"say": "Now you count these by 2s."}, {"do": "Check with **Count by 2s**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If you can, hunt at home for real things there are fifty of, and count them out the same three ways."}], "n": 5}
     ]},
     {"id": "27.1d", "title": "Count by 2s to 30", "kind": "workbook", "format": "screen", "guide": "Guide p. 361", "workbook": "Workbook p. 105", "purpose": "Writing 17, and counting pairs by 2s, with and without a leftover.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace seventeen. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each picture is a pair of mittens. Count the mittens by 2s, and write how many."}], "n": 2},
      {"kind": "step", "parts": [{"do": "In the last row, one mitten has no partner."}, {"say": "Count on one more."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If a number comes out backward, tap **Number cards** and build it before she writes."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5}
     ]}
    ]},
    {"id": "27.2", "title": "Count to 50 by 10s", "parts": [
     {"id": "27.2a", "title": "Play Subtraction War with Numbers to 10", "kind": "warm-up", "format": "screen", "guide": "Guide p. 362", "purpose": "Subtracting numbers to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Subtraction War. Turn over two cards and take the smaller number away from the bigger one."}], "n": 1},
      {"kind": "step", "parts": [{"do": "She turns over two cards."}, {"say": "Nine minus five equals four."}, {"do": "Then you do the same."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Whose answer is bigger?"}, {"do": "That player keeps all four cards. If they're the same, you each turn over two more."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Play until your piles run out. She can use the ten-frame below whenever she's unsure."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "no guessing. If she doesn't know, the ten-frame finds it."}]}
     ]},
     {"id": "27.2b", "title": "Count by 10s to 50", "kind": "activity", "format": "screen", "guide": "Guide pp. 362–363", "purpose": "Counting by 10s to 50.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Chart under **Show**."}, {"say": "Let's count to fifty together. Can you point to each number?"}, {"do": "Then count to fifty by 2s the same way."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Bags."}, {"say": "Let's play chocolate store again, but today the chocolates come in bags of ten. First we need to fill the bags."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you count out fifty chocolates?"}, {"do": "She counts out fifty blocks."}, {"say": "Now put ten in each bag."}, {"do": "Check each bag with **Count with me**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap one bag."}, {"say": "How many chocolates in one bag?"}, {"answer": "Ten."}, {"do": "The 10 card shows beside it."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap two bags."}, {"say": "How many in two bags?"}, {"answer": "Twenty."}, {"do": "Then three bags."}, {"answer": "Thirty."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap four bags."}, {"say": "Four bags hold forty. Can you hear four at the start of forty?"}, {"do": "Tap **Write** to make the 40 card."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap five bags."}, {"say": "Five bags hold fifty. Fifth and fifty begin alike, and five tens make fifty."}, {"do": "Tap **Write** to make the 50 card."}], "n": 7},
      {"kind": "step", "parts": [{"do": "Point to each bag."}, {"say": "Ten, twenty, thirty, forty, fifty."}, {"do": "Then count by 10s together."}], "n": 8},
      {"kind": "check", "parts": [{"do": "tap **Count by 10s**."}], "n": 9}
     ]},
     {"id": "27.2c", "title": "Identify Groups of 10", "kind": "activity", "format": "screen", "guide": "Guide pp. 363–364", "purpose": "Groups of ten make 10, 20, 30, 40 and 50.", "lines": [
      {"kind": "step", "parts": [{"say": "Now I'm the customer. May I have twenty chocolates, please?"}, {"do": "She drags bags to the counter."}, {"answer": "Two bags."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to put the bags back and order forty"}, {"answer": "four bags"}, {"do": ", ten"}, {"answer": "one bag"}, {"do": ", fifty"}, {"answer": "five bags"}, {"do": ", and thirty"}, {"answer": "three bags"}, {"do": "."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she may count by 10s, listen to the number's sound, or look at the first digit on the card. Any of these works."}]}
     ]},
     {"id": "27.2d", "title": "Count by 10s", "kind": "workbook", "format": "screen", "guide": "Guide p. 364", "workbook": "Workbook p. 106", "purpose": "Writing 18, and matching bags of ten to numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eighteen. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each bag has ten marbles. Draw a line from each number to the bags that make it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she starts counting marbles one by one:"}, {"say": "Each bag has ten. Can you count the bags by 10s?"}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "27.3", "title": "Read Numbers 31-50", "parts": [
     {"id": "27.3a", "title": "Identify Combinations of \"20 and Some More\"", "kind": "warm-up", "format": "screen", "guide": "Guide p. 365", "purpose": "Twenty and some more, with bags of ten.", "lines": [
      {"kind": "step", "parts": [{"say": "Here are two bags of chocolates and some loose ones. How many chocolates are there?"}, {"answer": "Twenty-four."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you make twenty-four with the cards?"}, {"do": "She slides the 4 card onto the 20 card."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If she isn't sure:"}, {"say": "The two bags have twenty. There are four more. Twenty and four make twenty-four."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for twenty-seven, twenty-one, and twenty-five."}], "n": 5}
     ]},
     {"id": "27.3b", "title": "Practice Counting by 10s", "kind": "activity", "format": "screen", "guide": "Guide pp. 365–366", "purpose": "Counting by 10s to 50.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Chart under **Show**."}, {"say": "Let's count by 10s to fifty. Can you point to each number?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Bags."}, {"say": "Can you put the big cards in order?"}, {"do": "She drags 10, 20, 30, 40 and 50 into a row."}, {"say": "Now count them by 10s."}, {"do": "She taps each one."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Point to the three bags."}, {"say": "How many chocolates in these bags?"}, {"answer": "Thirty."}, {"do": "If she starts counting by 1s:"}, {"say": "Let's count by 10s. Ten, twenty, thirty."}, {"do": "She taps the 30 card."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count by 10s**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two, five, one, and four bags."}], "n": 5}
     ]},
     {"id": "27.3c", "title": "Introduce Written Numbers to 50", "kind": "activity", "format": "screen", "guide": "Guide pp. 366–367", "purpose": "Reading the numbers 31 to 50.", "lines": [
      {"kind": "step", "parts": [{"say": "How many are in the four bags?"}, {"answer": "Forty."}, {"do": "She puts the 40 card below them."}, {"say": "How many loose ones?"}, {"answer": "Two."}, {"do": "She puts the 2 card below those."}], "n": 1},
      {"kind": "step", "parts": [{"say": "So how many in all?"}, {"answer": "Forty-two."}, {"do": "She slides the 2 onto the 40 card's zero."}, {"say": "This is forty-two. Can you find it on the 100 Chart?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for thirty-five, forty-eight, thirty-nine, and forty-one."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then the chart lights thirty-four."}, {"say": "Can you make this number with the cards? What is it?"}, {"answer": "Thirty-four."}, {"say": "Now make it with bags and loose ones."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for forty-five, forty, and twenty-seven."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she doesn't need to master numbers past thirty yet. Seeing them now helps her notice them around her."}]}
     ]},
     {"id": "27.3d", "title": "Recognize Quantities to 30", "kind": "workbook", "format": "screen", "guide": "Guide p. 367", "workbook": "Workbook p. 107", "purpose": "Writing 19, and writing ten and some more.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace nineteen. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each bag has ten cookies. How many cookies are in each box? Write the number."}], "n": 2},
      {"kind": "step", "parts": [{"do": "If a number comes out backward, tap **Number cards** and build it before she writes."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4}
     ]}
    ]},
    {"id": "27.4", "title": "Count Tallies by 5s to 50", "parts": [
     {"id": "27.4a", "title": "Tally War", "kind": "warm-up", "format": "screen", "guide": "Guide p. 368", "purpose": "Reading tallies and comparing numbers to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Tally War. Turn over your top card and tell me how many tallies."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Then turn over your top number card."}, {"say": "Which is greater?"}, {"do": "The greater one keeps both cards. If they're the same, you each turn over another."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Play until your piles run out."}], "n": 3}
     ]},
     {"id": "27.4b", "title": "Count Tallies by 5s", "kind": "activity", "format": "screen", "guide": "Guide pp. 368–369", "purpose": "Counting tallies by 5s to 50.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Chart under **Show**."}, {"say": "Can you count to fifty by 1s and point to each number?"}, {"do": "Then by 2s, then by 10s."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick Strip."}, {"say": "Today you'll learn to count by 5s. Tallies are in groups of five, so they'll help."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you draw fifty tallies on this strip, from left to right? Count each one. Remember, the fifth one goes across the other four."}], "n": 3},
      {"kind": "step", "parts": [{"do": "The paper covers all but the first group."}, {"say": "How many tallies can you see?"}, {"answer": "Five."}, {"do": "She writes 5 below, or tap **Write**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Slide**."}, {"say": "How many now?"}, {"answer": "Ten."}, {"do": "She writes 10. Keep going to fifty."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the fifth tally crosses the four before it, so each group is easy to see."}]}
     ]},
     {"id": "27.4c", "title": "Count by 5s on the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide p. 369", "purpose": "Counting by 5s to 50, and the pattern on the chart.", "lines": [
      {"kind": "step", "parts": [{"say": "We can count by 5s just like by 10s."}, {"do": "Point to each group on the strip, and count together:"}, {"say": "Five, ten, fifteen…"}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count by 5s**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you find each of these numbers on the 100 Chart?"}, {"do": "She taps 5, 10, 15 and on to 50."}], "n": 3},
      {"kind": "step", "parts": [{"say": "What pattern do they make?"}, {"answer": "Two straight lines. The fives are in the middle, and the tens are on the edge."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Now count by 5s to fifty and point to each number."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "keep her tally strip. It grows to one hundred in Lesson 28.3."}]}
     ]},
     {"id": "27.4d", "title": "Count Tallies by 5s", "kind": "workbook", "format": "screen", "guide": "Guide p. 369", "workbook": "Workbook p. 108", "purpose": "Writing 20, and counting tallies by 5s.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace twenty. Write the two first, then the zero. Say the number each time."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Count the tallies by 5s, and write how many."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "every answer is thirty or less, since she writes numbers only to thirty for now."}]}
     ]}
    ]}
   ]},
   {"number": 28, "title": "Numbers to 100", "pages": "Guide pp. 371–381", "extras": "Help her make a display of one hundred toys, like a block tower of 100 blocks or a zoo of 100 animals. Picture book: _Toasty Toes: Counting by Tens_ by Michael Dahl. Afterward, everyone takes off their socks and she counts the family's toes by 10s.", "lessons": [
    {"id": "28.1", "title": "Count to 100", "parts": [
     {"id": "28.1a", "title": "Practice Subtraction", "kind": "warm-up", "format": "screen", "guide": "Guide p. 373", "purpose": "Take-away subtraction on the ten-frame.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the seven blocks."}, {"say": "What's seven minus one?"}, {"answer": "Six."}, {"do": "If she isn't sure, she drags one block away."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for seven minus two"}, {"answer": "5"}, {"do": "and seven minus three"}, {"answer": "4"}, {"do": "."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Keep going: eight minus one, two and three"}, {"answer": "7, 6, 5"}, {"do": "; nine minus one, two and three"}, {"answer": "8, 7, 6"}, {"do": "; ten minus one, two and three"}, {"answer": "9, 8, 7"}, {"do": "."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she may just know some of these. That's fine. The blocks are there when she needs them."}]}
     ]},
     {"id": "28.1b", "title": "Count to 100 with the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide p. 373", "purpose": "Counting to 100.", "lines": [
      {"kind": "step", "parts": [{"say": "You can count to fifty. Today let's count all the way to one hundred!"}, {"do": "Tap **Count with me**."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Count together to fifty. After that,"}, {"say": "Listen for the pattern, and join in when you can."}], "n": 2},
      {"kind": "watch", "parts": [{"do": "she'll likely stop and listen each time a new ten starts, like sixty-nine to seventy. That's expected."}]}
     ]},
     {"id": "28.1c", "title": "How Far Is 100 Steps?", "kind": "activity", "format": "screen", "guide": "Guide p. 374", "purpose": "Feeling how big 100 is.", "lines": [
      {"kind": "step", "parts": [{"say": "We're going to take one hundred steps on this path. Where do you think we'll end up?"}, {"do": "She taps a spot, and a flag goes there."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's count each step."}, {"do": "She taps the path ahead for each step, or tap **Count with me**. Count together to one hundred."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Where did we end up? Was it near your guess?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "This time, tiny steps. Where do you think we'll stop?"}, {"do": "She taps a new guess. Count one hundred tiny steps."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Which trail is shorter? Why?"}], "n": 5},
      {"kind": "step", "parts": [{"do": "If you can, go outside and take one hundred real steps together, matching your steps to hers. Then try tiny steps. On a rainy day, do one hundred hops, jumping jacks, taps or claps instead."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she'll need help with the numbers past fifty, especially where a new ten starts."}]}
     ]},
     {"id": "28.1d", "title": "Count by 10s", "kind": "workbook", "format": "screen", "guide": "Guide p. 374", "workbook": "Workbook p. 109", "purpose": "Reviewing 1 to 5, and matching bags of ten to numbers.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace one, two, three, four and five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each bag has ten cookies. Draw a line from each number to the bags that make it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "28.2", "title": "Ten 10s Craft Project", "parts": [
     {"id": "28.2a", "title": "Shape Scavenger Hunt", "kind": "warm-up", "format": "screen", "guide": "Guide p. 375", "purpose": "Finding circles, squares, rectangles and triangles.", "lines": [
      {"kind": "step", "parts": [{"do": "Open the kitchen."}, {"say": "Can you find a circle? A square? A rectangle? A triangle?"}, {"do": "She taps each one."}], "n": 1},
      {"kind": "step", "parts": [{"say": "How many sides does a triangle always have?"}, {"answer": "Three."}, {"say": "What kind of corners do rectangles and squares have?"}, {"answer": "Right angles."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for the other places, or pick a place under **Place**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Then walk through your home together and look for the same shapes."}], "n": 5}
     ]},
     {"id": "28.2b", "title": "Count by 10s to 100 on the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide pp. 375–376", "purpose": "Counting by 10s to 100.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's count to one hundred. Can you point to each number?"}, {"do": "Tap **Count with me** and count together."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you point to ten? Twenty? Thirty? Forty? Fifty?"}, {"do": "She taps each."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What do you notice about these numbers?"}, {"answer": "They're in a line on the edge. They're the numbers we say when we count by 10s."}], "n": 3},
      {"kind": "step", "parts": [{"say": "The tens all line up on this edge. We can follow them all the way down."}, {"do": "Tap **Count by 10s**, and count by 10s to one hundred together."}], "n": 4}
     ]},
     {"id": "28.2c", "title": "Ten 10s Craft Project", "kind": "activity", "format": "screen", "guide": "Guide p. 376", "purpose": "What one hundred looks like, as ten tens.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's make a picture to see what one hundred looks like. Can you count out one hundred pompoms?"}, {"do": "She drags them to a pile, counting."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Lines** to divide the paper into ten boxes."}, {"say": "Can you put ten pompoms in each box?"}, {"do": "They stay glued where she puts them. She can draw ten Xs in a box instead."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Each box has ten, so we can count by 10s."}, {"do": "Tap **Count by 10s** and count together to one hundred."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many tens make one hundred?"}, {"answer": "Ten."}, {"do": "If she isn't sure, count the boxes."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Does one hundred look the way you thought it would?"}, {"answer": "Answers will vary. Often it looks smaller."}], "n": 6},
      {"kind": "step", "parts": [{"do": "If you like, make a real one with stickers, beans, beads or paper squares."}], "n": 7}
     ]},
     {"id": "28.2d", "title": "Count by 10s", "kind": "workbook", "format": "screen", "guide": "Guide p. 376", "workbook": "Workbook p. 110", "purpose": "Reviewing 6 to 10, and counting groups of ten.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace six, seven, eight, nine and ten. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Each box has ten. Count the boxes by 10s, and write how many."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "28.3", "title": "Count to 100 by 5s", "parts": [
     {"id": "28.3a", "title": "Extend an AAB Pattern", "kind": "warm-up", "format": "screen", "guide": "Guide p. 377", "purpose": "Continuing a pattern and finding a missing part.", "lines": [
      {"kind": "step", "parts": [{"say": "Hexagon, hexagon, square. Hexagon, hexagon, square. What comes next?"}, {"do": "She drags blocks to keep the pattern going."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Tap **Hide**."}, {"say": "Open! Which block is under the card?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the card to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Hide** again a few more times, so a different block is covered each time."}], "n": 4}
     ]},
     {"id": "28.3b", "title": "Count by 5s to 100 on the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide pp. 377–378", "purpose": "Counting by 5s to 100.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's count to one hundred by 1s and point to each number."}, {"do": "Tap **Count with me**. Then count by 10s with **Count by 10s**."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Set the end to fifty."}, {"say": "Now count by 5s to fifty."}, {"do": "Tap **Count by 5s**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Set the end to one hundred."}, {"say": "We can keep the same pattern all the way to one hundred."}, {"do": "Tap **Count by 5s** and count together, with her pointing."}], "n": 3}
     ]},
     {"id": "28.3c", "title": "Draw 100 Tallies", "kind": "activity", "format": "screen", "guide": "Guide p. 378", "purpose": "Drawing and counting 100 tallies.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to her strip of fifty tallies."}, {"say": "Let's add more, until there are one hundred."}, {"do": "The new paper is taped on below."}], "n": 1},
      {"kind": "step", "parts": [{"say": "We already have fifty, so start at fifty-one. Count each tally as you draw it. Remember, every fifth one goes across."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Slide** to show one more group at a time."}, {"say": "How many now?"}, {"do": "She writes the label, or tap **Write**."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count by 5s**."}], "n": 4}
     ]},
     {"id": "28.3d", "title": "Count by 5s Dot-to-Dot", "kind": "workbook", "format": "screen", "guide": "Guide p. 378", "workbook": "Workbook p. 111", "purpose": "Reviewing 11 to 15, and counting by 5s.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eleven, twelve, thirteen, fourteen and fifteen. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Connect the dots, counting by 5s. Start at five."}, {"do": "She says each number as she reaches it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "28.4", "title": "Read Numbers on the 100 Chart", "parts": [
     {"id": "28.4a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 379", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play Make 10 Go Fish. Pick a card in your hand, and ask me for the card that makes ten with it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "If you have it, give it to her. If not, say"}, {"say": "Go fish!"}, {"do": "and she takes a card from the pond."}], "n": 2},
      {"kind": "step", "parts": [{"do": "When she has a pair that makes ten, she lays it down. Take turns until all the cards are paired."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If she isn't sure what to ask for, she can put her card's number on the ten-frame and look at the empty boxes."}], "n": 4}
     ]},
     {"id": "28.4b", "title": "Identify Hidden Numbers on the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide p. 379", "purpose": "Reading numbers on the 100 Chart by their neighbors.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's count to one hundred by 1s, then 5s, then 10s."}, {"do": "Use **Count with me**, **Count by 5s** and **Count by 10s**, and she points."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Tap **Hide**, and a penny covers a number."}, {"say": "Which number is hiding?"}, {"answer": "Thirty-five."}, {"say": "How did you know?"}, {"answer": "It comes after thirty-four, or twenty-five is above it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps the penny to lift it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for fifty."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** again, and twelve pennies cover numbers all over the chart. She names them one at a time and taps each penny to check."}, {"answer": "3, 10, 11, 24, 34, 49, 50, 62, 75, 88, 93, 100."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "if she's stuck, count on from the number before it."}]}
     ]},
     {"id": "28.4c", "title": "Guess the Hidden Picture on the 100 Chart", "kind": "activity", "format": "screen", "guide": "Guide p. 380", "purpose": "Finding numbers on the 100 Chart.", "lines": [
      {"kind": "step", "parts": [{"say": "I'll read some numbers. Put a penny on each one, and a picture will appear."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Read them one at a time: 42, 43, 44, 45, 46, 47, 48, 53, 64, 75, 66, 57. She places a penny on each."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What shape did you make?"}, {"answer": "A triangle."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to clear the chart. Read: 28, 17, 16, 15, 14, 23, 32, 42, 52, 62, 73, 84, 85, 86, 87, 78."}, {"say": "What letter did you make?"}, {"answer": "C."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round**. Read: 74, 75, 76, 77, 68, 63, 34, 37."}, {"say": "What picture did you make?"}, {"answer": "A smiley face."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she can use the chart's patterns, like going down a column, instead of hunting from one."}]}
     ]},
     {"id": "28.4d", "title": "Count by 10s", "kind": "workbook", "format": "screen", "guide": "Guide p. 380", "workbook": "Workbook p. 112", "purpose": "Reviewing 16 to 20, and counting by 10s.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixteen, seventeen, eighteen, nineteen and twenty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Connect the dots, counting by 10s. Start at ten."}, {"do": "She says each number as she reaches it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]}
   ]}
  ]},
  {"number": 10, "title": "Time", "pages": "Guide pp. 383–420", "checkpoint": {"pages": "Guide p. 420", "text": "By now most children can say the months and the days of the week with a little prompting, read a date on a monthly calendar, and read time to the hour on a digital clock. Many are just starting to read a clock with hands and still mix up the hour hand and the minute hand. She doesn't need to have mastered time before Week 32, whose warm-ups keep practicing it."}, "weeks": [
   {"number": 29, "title": "Months and Days of the Week", "pages": "Guide pp. 384–394", "extras": "Hang a paper calendar where she can see it, and mark coming birthdays, holidays and appointments together. Talk about how many months away each one is. Picture book: _The Year at Maple Hill Farm_ by Alice and Martin Provensen.", "lessons": [
    {"id": "29.1", "title": "Months", "parts": [
     {"id": "29.1a", "title": "Count by 2s", "kind": "warm-up", "format": "screen", "guide": "Guide p. 386", "purpose": "Guessing a large amount, then counting it by 2s.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to the pile."}, {"say": "How many blocks do you think are here? Make a guess."}, {"do": "She writes her guess under Guess. Help with the digits if she needs it."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Let's count them by twos."}, {"do": "She taps blocks, and they slide away two at a time."}, {"say": "Two, four, six…"}], "n": 2},
      {"kind": "step", "parts": [{"do": "If one block is left over:"}, {"say": "There's one more. Let's count on one."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Help her write the real number under Actual."}, {"say": "Was your guess close? Was it more or less?"}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for two more piles."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "a leftover block still counts. She says the next number after the last pair."}]}
     ]},
     {"id": "29.1b", "title": "Introduce Months", "kind": "activity", "format": "screen", "guide": "Guide pp. 386–387", "purpose": "A year has 12 months, and each has a name.", "lines": [
      {"kind": "step", "parts": [{"say": "How old are you?"}, {"do": "If she says just the number, say it back with years, such as"}, {"say": "Yes, you're four years old."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Every year has twelve months."}, {"do": "Tap **Last month** until you reach January, then tap **Next month** through December, reading each month's name."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **This month**."}, {"say": "Right now, it's this month."}, {"do": "Say its name."}], "n": 3},
      {"kind": "step", "parts": [{"say": "What month is your birthday?"}, {"do": "Flip to it together. If her birthday has no cake yet, tap **Mark**, then the date."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many months until your birthday?"}, {"do": "Check: tap **Count with me**, which counts the pages from this month to hers."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "connecting months to things she knows, like her birthday or a holiday, gives the names meaning."}]}
     ]},
     {"id": "29.1c", "title": "Learn the Names of the Months", "kind": "activity", "format": "card", "guide": "Guide p. 387", "purpose": "Saying the months in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Listen while I say all the months, in order."}, {"do": "Say them from January to December."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Now say them after me, three at a time."}, {"do": "Say January, February, March, and she repeats them. Then April to June, July to September and October to December."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now four at a time."}, {"do": "January to April, May to August, September to December, and she repeats each group."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she doesn't need to know them yet, or that there are twelve. She'll keep practicing."}]}
     ]},
     {"id": "29.1d", "title": "Get to Know the Months", "kind": "workbook", "format": "screen", "guide": "Guide p. 387", "workbook": "Workbook p. 113", "purpose": "Linking each month to things the family does.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace twenty-one, twenty-two, twenty-three, twenty-four and twenty-five. Say each number as you trace it."}, {"do": "Tap **Show me** for any number she isn't sure of."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to January."}, {"say": "This box says January. What do we do in January?"}, {"do": "Talk about holidays, weather and things you do."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you draw a picture of something we do in January?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Do the same for February through June."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "her pictures don't need to be detailed. The talk is what makes the months mean something. You'll do July to December next lesson."}]}
     ]}
    ]},
    {"id": "29.2", "title": "Months, Part 2", "parts": [
     {"id": "29.2a", "title": "Measure with Repeating Units", "kind": "warm-up", "format": "screen", "guide": "Guide p. 388", "purpose": "Measuring length with squares laid end to end.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's measure these lines with square blocks."}, {"do": "She drags squares onto the first line."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Make sure the squares go from one end of the line to the other, with no gaps."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many squares long is it?"}, {"do": "She writes the number at the end of the line."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Do the same for the other four lines."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Which line is the shortest? Which is the longest?"}], "n": 5},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "gaps or overlaps between squares change the count. Slide them so they touch."}]}
     ]},
     {"id": "29.2b", "title": "Practice Naming Months", "kind": "activity", "format": "screen", "guide": "Guide pp. 388–389", "purpose": "Saying the months in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's say the months together."}, {"do": "Tap **Next month** as you say each one, January to December. She joins in as much as she can."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Say them after me, four at a time."}, {"do": "January to April, May to August, September to December."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now let's take turns. I'll go first."}, {"do": "You say January, she says February, and so on to December."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Now you go first."}, {"do": "She says January, you say February, and so on."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "if she gets stuck, say the month quietly with her and keep going."}]}
     ]},
     {"id": "29.2c", "title": "Put Months in Order", "kind": "activity", "format": "screen", "guide": "Guide p. 389", "purpose": "Putting the months in order, and finding missing ones.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's say the months, and I'll write each one on a card."}, {"do": "Tap **Write** as you say each month, January to December."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Mix up**."}, {"say": "Can you help me put them back in order?"}, {"do": "She drags cards into the row. Read each card's name when she needs it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Tap **Next round**, and three cards turn face down."}, {"say": "Open! Which months are hiding?"}, {"answer": "March, September and November."}], "n": 4},
      {"kind": "step", "parts": [{"do": "She can say the months in order, pointing to each card, to find the hidden ones. She taps a card to turn it up after she names it."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to hide three different months. Do this a few times."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "she isn't reading the names. She finds the hidden months from where they sit in the order. These cards come back in the next two lessons."}]}
     ]},
     {"id": "29.2d", "title": "Get to Know the Months", "kind": "workbook", "format": "screen", "guide": "Guide p. 389", "workbook": "Workbook p. 114", "purpose": "Linking each month to things the family does.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace twenty-six, twenty-seven, twenty-eight, twenty-nine and thirty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to July."}, {"say": "This box says July. What do we do in July?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you draw a picture of something we do in July?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Do the same for August through December."}], "n": 4}
     ]}
    ]},
    {"id": "29.3", "title": "Days of the Month", "parts": [
     {"id": "29.3a", "title": "Read and Write Numbers to 31", "kind": "warm-up", "format": "screen", "guide": "Guide p. 390", "purpose": "Reading and writing numbers up to 31, ready for dates.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick Read under **Show**. Tap **Write**."}, {"say": "What number is this?"}, {"answer": "Seventeen."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 7, 27, 30, 19, 12, 25 and 22."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Pick Write under **Show**."}, {"say": "Now I'll say a number, and you write it. Four."}, {"do": "She writes it."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 24, 14, 20, 21, 31, 11 and 13."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if the digits of a teen number come out backward, think of it as ten and some more: fourteen is ten and four."}]}
     ]},
     {"id": "29.3b", "title": "Introduce Days of the Month", "kind": "activity", "format": "screen", "guide": "Guide pp. 390–391", "purpose": "Every day of a month has a number, and that's its date.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Mix up**."}, {"say": "Can you put the month cards in order?"}, {"do": "Then she says the months, pointing to each card."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Tap **Next round**."}, {"say": "Which months are hiding?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Calendar**. Point to the month's name."}, {"say": "This month is called…"}, {"do": "Say it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Today**."}, {"say": "Today is…"}, {"do": "Say the month and date, like"}, {"say": "December twenty-second."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Yesterday**."}, {"say": "Yesterday was…"}, {"do": "Tap **Tomorrow**."}, {"say": "Tomorrow will be…"}], "n": 5},
      {"kind": "step", "parts": [{"do": "If you say dates like"}, {"say": "the twenty-second,"}, {"do": "tell her:"}, {"say": "Twenty-second and twenty-two sound almost the same. The twenty-second is the day with twenty-two on it."}], "n": 6},
      {"kind": "step", "parts": [{"say": "What date is your birthday?"}, {"do": "Flip to her month."}, {"say": "Can you find the day with the cake?"}], "n": 7},
      {"kind": "step", "parts": [{"do": "Back on this month, ask her to point to a few dates:"}, {"say": "Can you point to the eleventh?"}, {"do": "If you've marked events, tell her what's happening that day."}], "n": 8},
      {"kind": "step", "parts": [{"do": "Point to a few dates yourself."}, {"say": "What date is this?"}], "n": 9},
      {"kind": "watch", "parts": [{"do": "she uses the number order to find a date. If she's stuck, count along a row together."}]}
     ]},
     {"id": "29.3c", "title": "Identify Dates", "kind": "activity", "format": "screen", "guide": "Guide p. 391", "purpose": "Using number order to read dates on a calendar.", "lines": [
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Open the calendar to this month; three sticky notes cover the 9, 16 and 27."}, {"say": "Open! Which dates did I cover?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "If she's stuck:"}, {"say": "This one comes after eight and before ten. What number is between them?"}, {"answer": "Nine."}], "n": 2},
      {"kind": "check", "parts": [{"do": "she taps each note to lift it after she names it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** to cover three other dates. Do this a few times."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she can look left and right along the row, or at the number just above or below."}]}
     ]},
     {"id": "29.3d", "title": "Complete Dates on a Calendar", "kind": "workbook", "format": "screen", "guide": "Guide p. 391", "workbook": "Workbook p. 115", "purpose": "Filling in missing dates on a month page.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace thirty-one, thirty-two, thirty-three, thirty-four and thirty-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "This is a page for May. Some dates are missing. Can you write the missing ones?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the number before and after each blank tells her what goes there."}]}
     ]}
    ]},
    {"id": "29.4", "title": "Days of the Week", "parts": [
     {"id": "29.4a", "title": "Hidden Numbers on the 100 Chart", "kind": "warm-up", "format": "screen", "guide": "Guide p. 392", "purpose": "Reading numbers to 100 by where they sit on the chart.", "lines": [
      {"kind": "step", "parts": [{"say": "Some numbers are hiding under blocks. Which number is under this one?"}, {"answer": "Fourteen."}], "n": 1},
      {"kind": "check", "parts": [{"do": "she taps the block to lift it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same for each block."}, {"answer": "20, 35, 48, 67, 70, 71, 72, 84, 90, 96 and 100."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the number before it, or the one above it, is a good clue. Three in a row (70, 71, 72) count on from 69."}]}
     ]},
     {"id": "29.4b", "title": "Introduce Days of the Week", "kind": "activity", "format": "screen", "guide": "Guide pp. 392–393", "purpose": "A week has seven days, and each has a name.", "lines": [
      {"kind": "step", "parts": [{"do": "Tap **Mix up**. She puts the month cards in order and says the months, pointing to each. Tap **Next round** and she names the hidden ones."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Calendar**, then **Today**."}, {"say": "What's the date today?"}, {"do": "Tap **Yesterday**."}, {"say": "What was the date yesterday?"}, {"do": "Tap **Tomorrow**."}, {"say": "What will the date be tomorrow?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "Every week has seven days."}, {"do": "Tap **Days**, and read each name as it lights: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Today**."}, {"say": "Today is in this column, so today is…"}, {"do": "Say the day."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **This week**."}, {"say": "Each week is one row. This is our week. After Saturday, it starts again with Sunday."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the calendar shows the same seven days in every row."}]}
     ]},
     {"id": "29.4c", "title": "Learn the Names of the Days of the Week", "kind": "activity", "format": "card", "guide": "Guide p. 393", "purpose": "Saying the days of the week in order.", "lines": [
      {"kind": "step", "parts": [{"say": "Listen while I say the days of the week, in order."}, {"do": "Say Sunday to Saturday."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Say them after me."}, {"do": "Sunday, Monday, Tuesday, and she repeats. Then Wednesday, Thursday. Then Friday, Saturday."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's take turns. I'll go first."}, {"do": "You say Sunday, she says Monday, and so on."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Now you go first."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "she doesn't need to know them all today, or that there are seven. She'll keep practicing."}]}
     ]},
     {"id": "29.4d", "title": "Get to Know the Days of the Week", "kind": "workbook", "format": "screen", "guide": "Guide p. 393", "workbook": "Workbook p. 116", "purpose": "Linking each day to what the family does.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace thirty-six, thirty-seven, thirty-eight, thirty-nine and forty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to Sunday."}, {"say": "This box says Sunday. What do we usually do on Sunday?"}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you draw a picture of it?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Do the same for Monday through Saturday."}], "n": 4}
     ]}
    ]}
   ]},
   {"number": 30, "title": "Time of Day", "pages": "Guide pp. 395–406", "extras": "Each morning, write a short list of the day's plans with their times, put it where she can see it, and talk about it through the day: \"It's almost three o'clock, time to get ready for the park!\" Picture book: _What Time Is It, Mr. Crocodile?_ by Judy Sierra, illustrated by Doug Cushman.", "lessons": [
    {"id": "30.1", "title": "Times of Day", "parts": [
     {"id": "30.1a", "title": "Addition and Subtraction Word Problems", "kind": "warm-up", "format": "screen", "guide": "Guide pp. 397–398", "purpose": "Showing stories with blocks, and writing equations to match.", "lines": [
      {"kind": "step", "parts": [{"say": "I planted five flowers. Then I planted four more. How many flowers did I plant?"}, {"do": "She puts blocks on the ten-frame to show it."}, {"answer": "Nine."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you make an equation with the cards?"}, {"do": "She drags cards into the row."}, {"answer": "5 + 4 = 9."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "A mother bird brought six sticks for her nest. Then she brought two more. How many sticks did she have?"}, {"answer": "Eight. 6 + 2 = 8."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Tommy made six mud pies. Then he squished two of them. How many were left?"}, {"do": "She taps two blocks to take them away."}, {"answer": "Four. 6 − 2 = 4."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Sarah found six worms. Then four wiggled away. How many were left?"}, {"answer": "Two. 6 − 4 = 2."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "when things go away, the story uses minus. When more come, it uses plus."}]}
     ]},
     {"id": "30.1b", "title": "Introduce Morning, Afternoon, Evening, Night", "kind": "activity", "format": "screen", "guide": "Guide pp. 398–399", "purpose": "Naming the parts of the day by what she does in them.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}, {"do": "Help as needed."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Today**."}, {"say": "What's the date today? What day of the week is it?"}, {"do": "Then **Yesterday** and **Tomorrow**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Chart**. Read each column's name."}, {"say": "These are the parts of the day: morning, afternoon, evening and night."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Morning is from when you wake up until lunch. What do you do in the morning?"}, {"do": "She drags three or four pictures into Morning."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Afternoon is from lunch until dinner. What do you do in the afternoon?"}, {"do": "Three or four pictures."}], "n": 5},
      {"kind": "step", "parts": [{"say": "Evening is from dinner until bedtime. What do you do in the evening?"}, {"do": "Three or four pictures."}], "n": 6},
      {"kind": "step", "parts": [{"say": "Night is when it's dark and you sleep."}, {"do": "Put the sleeping picture under Night."}, {"say": "After night, morning comes again."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "change the times to fit your family's day. Some things, like brushing teeth, happen in more than one part."}]}
     ]},
     {"id": "30.1c", "title": "Times of Day Charades", "kind": "activity", "format": "card", "guide": "Guide p. 399", "purpose": "Matching everyday things to the part of the day they happen.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play charades. I'll act out something from our chart. Can you guess what I'm doing?"}, {"do": "Act one out without words."}], "n": 1},
      {"kind": "step", "parts": [{"do": "When she guesses:"}, {"say": "When do you usually do that? Morning, afternoon, evening or night?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Act out a few more."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Now you act one out, and I'll guess."}, {"do": "After each one:"}, {"say": "When do you usually do that?"}], "n": 4},
      {"kind": "watch", "parts": [{"do": "some things have more than one right answer. Brushing teeth can be morning or evening."}]}
     ]},
     {"id": "30.1d", "title": "Morning, Afternoon, Evening, Night", "kind": "workbook", "format": "screen", "guide": "Guide p. 399", "workbook": "Workbook p. 117", "purpose": "Showing something she does in each part of the day.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace forty-one, forty-two, forty-three, forty-four and forty-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Point to each part as you read it."}, {"say": "This part says morning. What's something you do in the morning? Can you draw it here?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same for afternoon, evening and night."}], "n": 3},
      {"kind": "step", "parts": [{"do": "If she isn't sure what to draw, look back at your chart together."}], "n": 4}
     ]}
    ]},
    {"id": "30.2", "title": "Hours, Minutes, and Seconds", "parts": [
     {"id": "30.2a", "title": "Count to 100 by 1s, 5s, and 10s on the 100 Chart", "kind": "warm-up", "format": "screen", "guide": "Guide p. 400", "purpose": "Counting to 100 three ways.", "lines": [
      {"kind": "step", "parts": [{"do": "Pick 1s under **Count by**."}, {"say": "Can you count to a hundred by ones? Touch each number as you say it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Pick 5s."}, {"say": "Now by fives."}, {"answer": "5, 10, 15… 100."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Pick 10s."}, {"say": "Now by tens."}, {"answer": "10, 20, 30… 100."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Count with me** for any count she wants to hear again."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "counting by fives touches every other number in the last two columns."}]}
     ]},
     {"id": "30.2b", "title": "Introduce Hours, Minutes, and Seconds", "kind": "activity", "format": "screen", "guide": "Guide pp. 400–401", "purpose": "About how long an hour, a minute and a second are.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Today**."}, {"say": "What's the date today? What day of the week?"}, {"do": "Then **Yesterday** and **Tomorrow**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Yesterday we learned four words for parts of the day. Do you remember them?"}, {"answer": "Morning, afternoon, evening, night."}, {"do": "If she needs a hint:"}, {"say": "What do we call the time after dinner and before bed?"}, {"answer": "Evening."}, {"say": "What's something you do in each part?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Board**."}, {"say": "We can also split the day into hours, minutes and seconds."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap Hour."}, {"say": "A day has twenty-four hours. An hour is pretty long."}, {"do": "Name things your family does that take about an hour, like baking, a game or two shows."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap Minute."}, {"say": "Each hour has sixty minutes. A minute is short."}, {"do": "Name things that take about a minute, like making toast or tying shoes."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap Second."}, {"say": "Each minute has sixty seconds. A second is very short. Say 'Mississippi.'"}, {"do": "She says it."}, {"say": "That took about one second!"}], "n": 7},
      {"kind": "watch", "parts": [{"do": "she doesn't need to remember twenty-four or sixty. A feel for long, short and very short is the goal."}]}
     ]},
     {"id": "30.2c", "title": "What Can You Do in a Minute?", "kind": "workbook", "format": "screen", "guide": "Guide p. 401", "workbook": "Workbook p. 118", "purpose": "Feeling how long a minute is.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace forty-six, forty-seven, forty-eight, forty-nine and fifty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "How many jumping jacks do you think you can do in one minute?"}, {"do": "She writes her guess."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Let's find out!"}, {"do": "Tap **One minute**. She does jumping jacks while you tap **Tally** for each one."}], "n": 3},
      {"kind": "step", "parts": [{"do": "When the sand runs out, count the tallies together. She writes the number under Actual."}], "n": 4},
      {"kind": "step", "parts": [{"say": "How many times can you say the alphabet in a minute?"}, {"do": "She guesses and writes it, then tries it while you keep tally."}], "n": 5},
      {"kind": "step", "parts": [{"say": "How many times can you write your name in a minute?"}, {"do": "She guesses, then tap **Name sheet** and **One minute**, and she writes her name over and over. Count them together, and she writes the number."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "guesses are just guesses. Comparing them with what really happened is the fun part."}]}
     ]}
    ]},
    {"id": "30.3", "title": "My Day", "parts": [
     {"id": "30.3a", "title": "Penny Riddles", "kind": "warm-up", "format": "screen", "guide": "Guide p. 402", "purpose": "Finding the missing part, and writing a subtraction equation.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to a penny."}, {"say": "This side is heads. The other side is tails."}], "n": 1},
      {"kind": "step", "parts": [{"say": "I have eight pennies. One shows heads, and the rest show tails. How many show tails?"}, {"do": "She taps one penny to show heads."}, {"answer": "Seven."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you make an equation with the cards?"}, {"answer": "8 − 1 = 7."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for each riddle: five pennies with two heads"}, {"answer": "3, 5 − 2 = 3"}, {"do": "; nine with six heads"}, {"answer": "3, 9 − 6 = 3"}, {"do": "; eight with eight heads"}, {"answer": "0, 8 − 8 = 0"}, {"do": "; ten with seven heads"}, {"answer": "3, 10 − 7 = 3"}, {"do": "; seven with no heads"}, {"answer": "7, 7 − 0 = 7"}, {"do": "."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "the heads and the tails together make all the pennies."}]}
     ]},
     {"id": "30.3b", "title": "My Day", "kind": "activity", "format": "screen", "guide": "Guide p. 403", "purpose": "Times can be written down, and they go with things she does.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}, {"do": "Tap **Today**, **Yesterday** and **Tomorrow** as she finds each date."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Last time we talked about hours, minutes and seconds. Today we'll write the times of things you do."}, {"do": "Tap **Chart**."}, {"say": "This says My Day."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Go through the starter day and change each row to fit your family, about eight to ten things: waking up, meals, bedtime and a few others. Use **Add** for new rows. Read each time aloud as **Write** writes it."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Keep some times on the hour, like 9:00, and some with minutes, like 3:30."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Read each row to her."}, {"say": "Is that in the morning, afternoon, evening or night?"}], "n": 5},
      {"kind": "watch", "parts": [{"do": "she isn't learning to read times yet. She's seeing that times can be written and that they go with her day. The chart comes back next lesson."}]}
     ]},
     {"id": "30.3c", "title": "My Day", "kind": "workbook", "format": "screen", "guide": "Guide p. 403", "workbook": "Workbook p. 119", "purpose": "Matching times of day to things she does.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace fifty-one, fifty-two, fifty-three, fifty-four and fifty-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Read the first box."}, {"say": "Eight o'clock in the morning. What do you usually do around then? Can you draw it?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same for three o'clock in the afternoon, six o'clock in the evening and nine o'clock at night."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she isn't expected to read the times herself yet."}]}
     ]}
    ]},
    {"id": "30.4", "title": "Read Written Times to the Hour", "parts": [
     {"id": "30.4a", "title": "Make 10 Go Fish", "kind": "warm-up", "format": "screen", "guide": "Guide p. 404", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"do": "Play Make 10 Go Fish, as in 7.3a."}, {"say": "Ask me for the card that makes ten with one of yours."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Take turns until all the cards are paired."}], "n": 2},
      {"kind": "watch", "parts": [{"do": "if she's not sure what to ask for, she can build her card's number on the ten-frame and look at the empty boxes."}]}
     ]},
     {"id": "30.4b", "title": "Read Written Times to the Hour", "kind": "activity", "format": "screen", "guide": "Guide pp. 404–405", "purpose": "Reading written times that end in two zeros as o'clock.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}, {"do": "Tap **Today**, **Yesterday** and **Tomorrow** as she finds each date."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **My Day**."}, {"say": "Here's the chart we made about your day."}, {"do": "Read each time and thing."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Today you'll learn to read times."}, {"do": "Tap **Paper**, then **Write**, and 9:00 writes itself."}, {"say": "A written time has three parts. Can you point to the two dots in the middle?"}, {"do": "She points."}, {"say": "Those dots are called a colon. They keep the hours and the minutes apart."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Parts**, and the 9 lights."}, {"say": "The number before the colon tells the hour. What hour is this?"}, {"answer": "Nine."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Parts** again."}, {"say": "The numbers after the colon tell how many minutes past the hour. Zero zero means zero minutes. When there are no minutes, we say o'clock. This is nine o'clock."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 10:00, 4:00 and 6:00."}, {"say": "Can you read this time?"}, {"answer": "Ten o'clock, four o'clock, six o'clock."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **My Day**. Point to each lit time."}, {"say": "Can you read this one?"}, {"do": "Talk about what she does then:"}, {"say": "One o'clock. That's rest time!"}], "n": 7},
      {"kind": "watch", "parts": [{"do": "she doesn't need to remember the word colon. It just helps her find the hour."}]}
     ]},
     {"id": "30.4c", "title": "Read Written Times to the Hour", "kind": "workbook", "format": "screen", "guide": "Guide p. 405", "workbook": "Workbook p. 120", "purpose": "Reading written times to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace fifty-six, fifty-seven, fifty-eight, fifty-nine and sixty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you read this time? Draw a line to the o'clock that matches."}, {"do": "Read the o'clock side to her if she needs it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the hour before the colon is the number she matches."}]}
     ]}
    ]}
   ]},
   {"number": 31, "title": "Read Clocks to the Hour", "pages": "Guide pp. 407–419", "extras": "Keep a digital clock and a clock with hands where she can see them, and talk about the time as you go: \"It's four o'clock, time for practice!\" Picture book: _Telling Time with Big Mama Cat_ by Dan Harper, illustrated by Barry Moser and Cara Moser.", "lessons": [
    {"id": "31.1", "title": "Read Digital Clocks to the Hour", "parts": [
     {"id": "31.1a", "title": "How Many Cents?", "kind": "warm-up", "format": "screen", "guide": "Guide p. 409", "purpose": "Seeing coin amounts from 11¢ to 20¢ quickly.", "lines": [
      {"kind": "step", "parts": [{"do": "Point to each coin."}, {"say": "What's this coin called? How much is it worth?"}, {"answer": "A dime, ten cents. A nickel, five cents. A penny, one cent."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Hide**."}, {"say": "I'll show you some coins for just a second. Tell me how many cents, as fast as you can."}, {"do": "Tap **Peek**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "How many cents?"}, {"answer": "Fifteen cents."}], "n": 3},
      {"kind": "check", "parts": [{"do": "she taps the paper to lift it."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for other amounts from 11¢ to 20¢, in random order."}], "n": 5},
      {"kind": "watch", "parts": [{"do": "a dime and a nickel make fifteen, and the pennies count on from there. **Peek length** makes the look longer."}]}
     ]},
     {"id": "31.1b", "title": "Introduce Digital Clocks", "kind": "activity", "format": "screen", "guide": "Guide pp. 409–410", "purpose": "Clocks tell the time, and digital clocks show the hour and minutes.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}, {"do": "Tap **Today**, **Yesterday** and **Tomorrow** as she finds each date."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Paper**, then **Write**, and 8:00 writes itself."}, {"say": "Can you read this time?"}, {"answer": "Eight o'clock."}, {"do": "Tap **Next round** for 5:00 and 11:00."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Clocks tell us what time it is. How many clocks do you think are in a house?"}, {"do": "She guesses."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Clocks**, and the kitchen opens."}, {"say": "Let's find the clocks."}, {"do": "She taps each clock she finds. Tap **Next round** for the other places."}], "n": 4},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Clock**."}, {"say": "This is a digital clock. There are two main kinds of clocks: digital clocks and clocks with hands. Can you find the colon?"}, {"do": "She points."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Parts**."}, {"say": "The number before the colon is the hour. The numbers after it are the minutes."}, {"do": "Read the time it shows and what it means, for example:"}, {"say": "It's nine forty-seven. That means forty-seven minutes have gone by since nine o'clock."}], "n": 7},
      {"kind": "step", "parts": [{"do": "Then walk around your home and count your real clocks, including the microwave, the oven and any watches."}], "n": 8}
     ]},
     {"id": "31.1c", "title": "Read Digital Numbers", "kind": "activity", "format": "screen", "guide": "Guide pp. 410–411", "purpose": "Reading numbers made only of straight lines.", "lines": [
      {"kind": "step", "parts": [{"say": "Numbers on digital clocks are made of straight lines. Let's make some with toothpicks."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round**, and the toothpicks make 1:00."}, {"say": "What's this number? And these?"}, {"answer": "One, zero, zero."}, {"say": "So what time does it say?"}, {"answer": "One o'clock."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 2:00, 3:00 and so on up to 12:00."}], "n": 4},
      {"kind": "step", "parts": [{"do": "If a number is hard, she traces it in the air above the toothpicks with her finger."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Clock**."}, {"say": "Now let's read a real digital clock. What time is it?"}, {"answer": "Four o'clock."}], "n": 6},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 10:00, 3:00, 5:00, 8:00 and 12:00."}], "n": 7},
      {"kind": "watch", "parts": [{"do": "in straight lines, 2 and 5 are mirror shapes, and 6 and 9 are upside-down twins. Let her look carefully."}]}
     ]},
     {"id": "31.1d", "title": "Read Digital Clocks to the Hour", "kind": "workbook", "format": "screen", "guide": "Guide p. 411", "workbook": "Workbook p. 121", "purpose": "Reading digital clocks to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixty-one, sixty-two, sixty-three, sixty-four and sixty-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "What time does this clock say? Write the hour by o'clock."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "31.2", "title": "Introduce Clocks with Hands", "parts": [
     {"id": "31.2a", "title": "Play Addition War", "kind": "warm-up", "format": "screen", "guide": "Guide p. 412", "purpose": "Adding small numbers.", "lines": [
      {"kind": "step", "parts": [{"do": "Play Addition War, as in 17.3b."}, {"say": "Turn over your two cards and add them."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Whoever has the greater total keeps all four cards."}], "n": 2},
      {"kind": "watch", "parts": [{"do": "the ten-frame and blocks are there if she isn't sure of a total. No guessing."}]}
     ]},
     {"id": "31.2b", "title": "Introduce Clocks with Hands", "kind": "activity", "format": "screen", "guide": "Guide pp. 412–413", "purpose": "A clock with hands has a short hour hand and a long minute hand.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}, {"do": "Tap **Today**, **Yesterday** and **Tomorrow** as she finds each date."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Digital**."}, {"say": "What time does this clock say?"}, {"answer": "Seven o'clock."}, {"do": "Tap **Next round** for 1:00, 2:00, 6:00 and 9:00."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Hands**."}, {"say": "This is a clock with hands. Watch the hands go around."}, {"do": "Drag the minute hand around."}, {"say": "Now you try."}, {"do": "She drags the hands."}], "n": 3},
      {"kind": "step", "parts": [{"say": "The hands are different lengths. Can you point to the shorter hand?"}, {"do": "She taps it."}, {"say": "That's the hour hand. It tells us the hour."}], "n": 4},
      {"kind": "step", "parts": [{"say": "Can you point to the longer hand?"}, {"do": "She taps it."}, {"say": "That's the minute hand. It tells us the minutes."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round**."}, {"say": "Which one is the hour hand? Which one is the minute hand?"}, {"do": "Do this a few times."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "short is for hours, long is for minutes. Many children mix them up for a while."}]}
     ]},
     {"id": "31.2c", "title": "Identify Numbers on a Clock with Hands", "kind": "activity", "format": "screen", "guide": "Guide pp. 413–414", "purpose": "Where the numbers sit on a clock with hands.", "lines": [
      {"kind": "step", "parts": [{"say": "The numbers around the edge tell the hour. Can you read them, from one to twelve?"}, {"do": "She points and reads."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Count with me**."}], "n": 2},
      {"kind": "step", "parts": [{"say": "The twelve is always at the top, and the six is always at the bottom."}], "n": 3},
      {"kind": "step", "parts": [{"say": "Close your eyes."}, {"do": "Tap **Next round**, and three notes cover numbers."}, {"say": "Open! Which numbers are hiding?"}, {"answer": "4, 7 and 11."}], "n": 4},
      {"kind": "step", "parts": [{"do": "She taps each note to lift it after she names it."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 3, 6, 9 and 12, then 1, 2, 4 and 8."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "if she's stuck, she can count around the clock from 1, pointing to each number."}]}
     ]},
     {"id": "31.2d", "title": "Complete the Numbers on a Clock", "kind": "workbook", "format": "screen", "guide": "Guide p. 414", "workbook": "Workbook p. 122", "purpose": "Where the numbers sit on a clock.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace sixty-six, sixty-seven, sixty-eight, sixty-nine and seventy. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Some numbers are missing from this clock. Can you write them in?"}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "31.3", "title": "Read Clocks with Hands to the Hour", "parts": [
     {"id": "31.3a", "title": "Hidden Numbers on the 100 Chart", "kind": "warm-up", "format": "screen", "guide": "Guide p. 415", "purpose": "Reading numbers to 100 by where they sit on the chart.", "lines": [
      {"kind": "step", "parts": [{"say": "Which number is under this block?"}, {"answer": "Eighteen."}], "n": 1},
      {"kind": "check", "parts": [{"do": "she taps the block to lift it."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Do the same for each block."}, {"answer": "27, 30, 45, 61, 74, 80, 81, 82, 93, 99 and 100."}], "n": 3}
     ]},
     {"id": "31.3b", "title": "Read a Clock with Hands to the Hour", "kind": "activity", "format": "screen", "guide": "Guide pp. 415–416", "purpose": "Reading a clock with hands when it's exactly on the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you point to the hour hand? Can you point to the minute hand?"}, {"do": "Remind her that the hour hand is the short one."}], "n": 1},
      {"kind": "step", "parts": [{"say": "What number is the hour hand pointing to?"}, {"answer": "Nine."}, {"say": "So the hour is nine."}], "n": 2},
      {"kind": "step", "parts": [{"say": "What number is the minute hand pointing to?"}, {"answer": "Twelve."}, {"say": "When the minute hand points to twelve, it's zero minutes past the hour. So it's nine o'clock."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**. Then tap **Write**, and 9:00 writes on the paper."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 10:00."}, {"say": "What time does the clock say now?"}, {"answer": "Ten o'clock."}, {"do": "Tap **Write**."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 3:00, 5:00, 6:00 and 8:00. She names each time, and you tap **Write**."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "today she only says the time. She'll write times next lesson."}]}
     ]},
     {"id": "31.3c", "title": "Tell Time to the Hour", "kind": "workbook", "format": "screen", "guide": "Guide p. 416", "workbook": "Workbook p. 123", "purpose": "Reading clocks with hands to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace seventy-one, seventy-two, seventy-three, seventy-four and seventy-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Where is the short hand pointing? What time is it? Write the hour by o'clock."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "she reads the short hand for the hour. The long hand points to twelve on every clock here."}]}
     ]}
    ]},
    {"id": "31.4", "title": "Read Clocks with Hands to the Hour, Part 2", "parts": [
     {"id": "31.4a", "title": "Touch the Shape", "kind": "warm-up", "format": "screen", "guide": "Guide p. 417", "purpose": "Naming shapes, and left and right.", "lines": [
      {"kind": "step", "parts": [{"say": "Put your hands flat on the table. Which one is your left hand? Which one is your right?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "Listen carefully. Touch the green triangle with your left hand."}, {"do": "She taps it with her left hand."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Touch the blue diamond with your right hand."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Give five more like these, each with a color, a shape and a hand."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "her left hand makes an L with her thumb and pointer finger when it's flat."}]}
     ]},
     {"id": "31.4b", "title": "Read a Clock with Hands to the Hour", "kind": "activity", "format": "screen", "guide": "Guide p. 418", "purpose": "Reading and writing times to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you point to the hour hand? Can you point to the minute hand?"}], "n": 1},
      {"kind": "step", "parts": [{"say": "Where is the hour hand pointing?"}, {"answer": "Seven."}, {"say": "Where is the minute hand pointing?"}, {"answer": "Twelve."}, {"say": "So what time is it?"}, {"answer": "Seven o'clock."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you write seven o'clock?"}, {"do": "She writes 7:00 on the lines."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 11:00."}, {"say": "What time does this clock say?"}, {"answer": "Eleven o'clock."}, {"do": "She writes it."}], "n": 5},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 1:00, 2:00, 5:00, 10:00 and 12:00. Each time, she says the time and writes it."}], "n": 6},
      {"kind": "watch", "parts": [{"do": "at twelve o'clock both hands point to twelve, one on top of the other."}]}
     ]},
     {"id": "31.4c", "title": "Write Times to the Hour", "kind": "workbook", "format": "screen", "guide": "Guide p. 418", "workbook": "Workbook p. 124", "purpose": "Reading clocks with hands and writing the time.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace seventy-six, seventy-seven, seventy-eight, seventy-nine and eighty. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "What time does this clock say? Write it on the lines. The two dots are already there."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "the hour goes before the colon and two zeros after it."}]}
     ]}
    ]}
   ]},
   {"number": 32, "title": "Review and Celebrate", "pages": "Guide pp. 421–429", "after": true, "extras": "Talk about length, weight and how much things hold as you go: which grocery bag is heavier, or which water bottle holds more. Picture books: reread her favorite math books from the year.", "lessons": [
    {"id": "32.1", "title": "Review Numbers to 10", "parts": [
     {"id": "32.1a", "title": "Months of the Year and Days of the Week", "kind": "warm-up", "format": "screen", "guide": "Guide p. 422", "purpose": "Months, days of the week and dates.", "lines": [
      {"kind": "step", "parts": [{"say": "Can you say the months? Now the days of the week?"}, {"do": "Help as needed."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Today**."}, {"say": "What's the date today? What day of the week is it?"}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Yesterday**."}, {"say": "What was yesterday?"}, {"do": "Tap **Tomorrow**."}, {"say": "What will tomorrow be?"}], "n": 3},
      {"kind": "watch", "parts": [{"do": "all this week's warm-ups review time, from Unit 10."}]}
     ]},
     {"id": "32.1b", "title": "Celebrate What Your Child Has Learned About Numbers to 10", "kind": "activity", "format": "screen", "guide": "Guide pp. 422–423", "purpose": "Looking back at how much she's learned about numbers to 10.", "lines": [
      {"kind": "step", "parts": [{"say": "You've learned so much math this year! This week we'll look back at it and celebrate."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Look back**. Turn through pages 1 to 16 together."}, {"say": "At the start of the year, you learned to write the numbers to ten and to see how many without counting."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Turn through pages 41 to 68 and 89 to 100."}, {"say": "Then you learned to compare numbers, and to add and take away."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Talk about something that was hard at first and is easy now."}, {"say": "Remember when eight fingers were tricky? Now you just know it!"}], "n": 4},
      {"kind": "watch", "parts": [{"do": "let her linger on pages she's proud of. This is a celebration, not a test."}]}
     ]},
     {"id": "32.1c", "title": "Review Numbers to 10 with Card Games", "kind": "activity", "format": "screen", "guide": "Guide p. 423", "purpose": "Practicing numbers to 10 with her favorite card games.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's play some of your favorite card games. Which ones would you like?"}, {"do": "She taps a few tiles: Make 10 Memory, Make 10 Go Fish, Least to Greatest, Greatest to Least, War, Addition War or Subtraction War."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Play each one she picks, following its own script."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Back to the list** between games."}], "n": 3}
     ]},
     {"id": "32.1d", "title": "Review Pairs That Make 10", "kind": "workbook", "format": "screen", "guide": "Guide p. 423", "workbook": "Workbook p. 125", "purpose": "The pairs of numbers that make 10.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eighty-one, eighty-two, eighty-three, eighty-four and eighty-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Draw a line between two numbers that make ten. The first one shows you how."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3}
     ]}
    ]},
    {"id": "32.2", "title": "Review Shapes, Patterns, Directions, and Measurement", "parts": [
     {"id": "32.2a", "title": "Read Time on a Digital Clock", "kind": "warm-up", "format": "screen", "guide": "Guide p. 424", "purpose": "Reading digital clocks to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "What time does this clock say?"}, {"answer": "Six o'clock."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 8:00, 11:00, 1:00 and 4:00."}], "n": 2}
     ]},
     {"id": "32.2b", "title": "Celebrate What Your Child Has Learned About Shapes and Measurement", "kind": "activity", "format": "screen", "guide": "Guide p. 424", "purpose": "Looking back at shapes, directions, measurement and time.", "lines": [
      {"kind": "step", "parts": [{"say": "Yesterday we looked at numbers to ten. Today let's look at shapes, directions and measuring."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Look back**. Turn through pages 17 to 40 together."}, {"say": "You learned about shapes, made designs, followed directions and kept patterns going."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Turn through pages 81 to 88."}, {"say": "You learned to compare and measure length, weight and how much things hold."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Turn through pages 113 to 124."}, {"say": "And you learned the calendar, and how to tell time to the hour."}], "n": 4},
      {"kind": "step", "parts": [{"do": "Talk about something that was hard at first."}, {"say": "Remember when left and right were tricky? You still think about it, but you're so much better now."}], "n": 5}
     ]},
     {"id": "32.2c", "title": "Review Shapes, Patterns, and Directions with Favorite Activities", "kind": "activity", "format": "screen", "guide": "Guide p. 425", "purpose": "Practicing shapes, patterns and directions with her favorite activities.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's do some of your favorite activities with shapes, patterns and directions. Which would you like?"}, {"do": "She taps a few tiles: Symmetric Designs, Copy Designs, Patterns, Simon Says, Touch the Shape, Secret Object, Shape Scavenger Hunt or Free Play."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do each one she picks, following its own script."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Back to the list** between activities."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "just making designs with pattern blocks counts too. For measuring, use the ideas under **This week, if you like**."}]}
     ]},
     {"id": "32.2d", "title": "Identify Shapes", "kind": "workbook", "format": "screen", "guide": "Guide p. 425", "workbook": "Workbook p. 126", "purpose": "Finding triangles, circles and rectangles in a picture.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace eighty-six, eighty-seven, eighty-eight, eighty-nine and ninety. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "There are shapes hiding in this park. Can you color the triangles green?"}, {"do": "She picks the green crayon."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Now color the circles red. And color the rectangles blue."}], "n": 3},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "a square is a special kind of rectangle, so squares are blue too."}]}
     ]}
    ]},
    {"id": "32.3", "title": "Review Numbers to 100", "parts": [
     {"id": "32.3a", "title": "Read Time on a Clock with Hands", "kind": "warm-up", "format": "screen", "guide": "Guide p. 426", "purpose": "Reading and writing times to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "What time does this clock say?"}, {"answer": "Five o'clock."}, {"do": "Remind her which hand is which if she needs it."}], "n": 1},
      {"kind": "step", "parts": [{"say": "Can you write it?"}, {"do": "She writes 5:00."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 7:00, 10:00, 11:00, 1:00 and 3:00. Each time, she says the time and writes it."}], "n": 4}
     ]},
     {"id": "32.3b", "title": "Celebrate What Your Child Has Learned About the Numbers to 100", "kind": "activity", "format": "screen", "guide": "Guide p. 426", "purpose": "Looking back at numbers to 100.", "lines": [
      {"kind": "step", "parts": [{"say": "Yesterday we looked at shapes and measuring. Today let's look at the big numbers."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Look back**. Turn through pages 69 to 80 together."}, {"say": "Earlier this year, you learned the numbers from eleven to twenty."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Turn through pages 101 to 112."}, {"say": "Then you learned to count all the way to a hundred, and to read and write numbers up to a hundred."}], "n": 3},
      {"kind": "step", "parts": [{"do": "Talk about something that was hard at first."}, {"say": "Remember when you couldn't remember what came after twenty-nine? Now it's easy!"}], "n": 4}
     ]},
     {"id": "32.3c", "title": "Review Numbers to 100 with Favorite Activities", "kind": "activity", "format": "screen", "guide": "Guide p. 427", "purpose": "Practicing numbers to 100 with her favorite activities.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's do some of your favorite activities with big numbers. Which would you like?"}, {"do": "She taps a few tiles: Hide and Seek, Hidden Numbers, Memory, Store, Scavenger Hunt or Ten Tens."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do each one she picks, following its own script."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Back to the list** between activities."}], "n": 3}
     ]},
     {"id": "32.3d", "title": "Count by 5s to 100", "kind": "workbook", "format": "screen", "guide": "Guide p. 427", "workbook": "Workbook p. 127", "purpose": "Counting by 5s to 100.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ninety-one, ninety-two, ninety-three, ninety-four and ninety-five. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**."}, {"say": "Can you connect the dots, counting by fives? Start at five. Say each number as you get to it."}], "n": 2},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if she loses her place, count by fives from five out loud together to find the next dot."}]}
     ]}
    ]},
    {"id": "32.4", "title": "What I Learned This Year", "parts": [
     {"id": "32.4a", "title": "Read Time on a Clock with Hands", "kind": "warm-up", "format": "screen", "guide": "Guide p. 428", "purpose": "Reading and writing times to the hour.", "lines": [
      {"kind": "step", "parts": [{"say": "What time does this clock say?"}, {"answer": "Six o'clock."}, {"say": "Can you write it?"}, {"do": "She writes 6:00."}], "n": 1},
      {"kind": "check", "parts": [{"do": "tap **Check**."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Next round** for 8:00, 9:00, 12:00, 2:00 and 4:00. Each time, she says the time and writes it."}], "n": 3}
     ]},
     {"id": "32.4b", "title": "Choice Review Activity", "kind": "activity", "format": "screen", "guide": "Guide p. 428", "purpose": "Her favorite activities from the year.", "lines": [
      {"kind": "step", "parts": [{"say": "This is our last math lesson of the year! You get to pick your favorite activities."}, {"do": "She taps a few tiles from the list."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Do each one she picks, following its own script."}], "n": 2},
      {"kind": "step", "parts": [{"do": "Tap **Back to the list** between activities."}], "n": 3},
      {"kind": "watch", "parts": [{"do": "if you can, celebrate with a special outing or treat."}]}
     ]},
     {"id": "32.4c", "title": "Reflect on the Year", "kind": "workbook", "format": "screen", "guide": "Guide p. 428", "workbook": "Workbook p. 128", "purpose": "Looking back on the year and ahead to next year.", "lines": [
      {"kind": "step", "parts": [{"say": "Let's trace ninety-six, ninety-seven, ninety-eight, ninety-nine and one hundred. Say each number as you trace it."}], "n": 1},
      {"kind": "step", "parts": [{"do": "Tap **Practice**. Read the first question."}, {"say": "What was your favorite math activity this year?"}, {"do": "Write her answer on the lines."}], "n": 2},
      {"kind": "step", "parts": [{"say": "Can you draw a picture of it?"}], "n": 3},
      {"kind": "step", "parts": [{"do": "Do the same for the other three: the most interesting thing she learned, something she worked hard to learn, and what she hopes to learn next year."}], "n": 4},
      {"kind": "watch", "parts": [{"do": "write her words just as she says them. These are fun to read back later."}]}
     ]}
    ]}
   ]}
  ]}
 ]
};
