export interface ShelfItem {
  id: string;
  label: string;
  hint: string;
  story: string;
}

export const topShelf: ShelfItem[] = [
  {
    id: "mustard",
    label: "Mustard, someone else's brand",
    hint: "left behind by a roommate, 2019",
    story:
      "Nobody who lives here bought this. It has survived three moves. Throwing it out feels like admitting he's not coming back for it.",
  },
  {
    id: "yoghurt",
    label: "Yoghurt, one spoon short of empty",
    hint: "the last one always goes back in",
    story:
      "You always leave exactly one spoonful. Not because you're full. Because finishing it means someone has to buy more, and today isn't the day.",
  },
  {
    id: "hot-sauce",
    label: "Hot sauce, three kinds",
    hint: "for the same three meals",
    story:
      "Each one was going to be the last bottle you needed. Each one was wrong. You kept all three anyway, in case tonight is the night you're proven wrong again.",
  },
  {
    id: "lemon",
    label: "Half a lemon, cling-wrapped",
    hint: "wrapped by someone who plans ahead",
    story:
      "Someone believed, wrapping this, that a future version of this household would need exactly half a lemon. That version hasn't shown up yet.",
  },
];

export const middleShelf: ShelfItem[] = [
  {
    id: "rice-container",
    label: "Rice, in a container that isn't its own",
    hint: "the lid doesn't match the base",
    story:
      "It was dinner two nights ago, dinner for one person who ate it standing at the counter because sitting down felt like admitting how late it was.",
  },
  {
    id: "soup-jar",
    label: "Soup, in a jar with someone's handwriting on it",
    hint: "\"eat this, don't argue\" — mum",
    story:
      "She dropped it off without coming in. You weren't ready to be seen that week. The soup was still warm through the glass, which is how you knew she'd only just left.",
  },
  {
    id: "curry-tupperware",
    label: "Curry, three days old, still good",
    hint: "you keep meaning to finish it",
    story:
      "You've reheated this twice and eaten maybe a third of it. Not because it's bad. Because finishing it means the week it came from is really over.",
  },
  {
    id: "unlabelled-white",
    label: "Something white, in a container with no label",
    hint: "rice? potatoes? nobody's sure anymore",
    story:
      "Whoever put this away trusted future-them to remember. Future-them did not. It sits there now, a small monument to a decision nobody can undo without opening it.",
  },
];

export const drawer: ShelfItem[] = [
  {
    id: "wilted-coriander",
    label: "Coriander, gone soft at the stems",
    hint: "bought for a dish you didn't make",
    story:
      "You had a plan. The plan involved being the kind of person who cooks after work. The coriander is evidence the plan existed, briefly, in good faith.",
  },
  {
    id: "carrots-bendy",
    label: "Carrots, starting to bend",
    hint: "still fine, technically",
    story:
      "They're not spoiled. They're just further along than you are. Every week you decide they've got one more week in them, and so, it turns out, do you.",
  },
  {
    id: "ginger-shriveled",
    label: "Ginger, shriveled to half its size",
    hint: "bought in bulk, used once",
    story:
      "You bought enough ginger for the person you'd be if you cooked three times a week. That person shows up sometimes. Not this month.",
  },
  {
    id: "bagged-salad",
    label: "Bagged salad, one day past the date",
    hint: "the date is a suggestion, mostly",
    story:
      "You bought it on a good day, meaning to keep being the kind of person who buys salad. The date passing isn't really about the lettuce.",
  },
];

export const freezer: ShelfItem[] = [
  {
    id: "wedding-cake",
    label: "A slice of wedding cake, frostbitten",
    hint: "from a wedding four years ago",
    story:
      "You were told to save it for the first anniversary. You didn't, and then it was the second, and now it's just there — a slice of a day you remember fine without needing the cake to prove it, and can't bring yourself to throw out anyway.",
  },
  {
    id: "breast-milk",
    label: "Breast milk, labelled with a date and a name",
    hint: "the name isn't a baby anymore",
    story:
      "He's fourteen now. Nobody needs this. It stays because throwing it out is a decision about a version of him that only exists in a freezer bag, and some decisions you just don't make today.",
  },
  {
    id: "last-batch",
    label: "A container of her last batch of dumplings",
    hint: "she made these every Sunday for thirty years",
    story:
      "There will not be a next batch. Everyone in the family has one of these containers somewhere, and nobody has eaten from theirs, and nobody has said why out loud.",
  },
  {
    id: "soup-cubes",
    label: "Stock, frozen flat in freezer bags",
    hint: "made in a good week, for a bad one",
    story:
      "Someone made this for a future that was tired and couldn't cook. That future arrived. The stock is still here because using the last bag means admitting the good week is over too.",
  },
];

export const hiddenJar: ShelfItem = {
  id: "grandmothers-jar",
  label: "A jar, pushed all the way to the back",
  hint: "you have to move two things to reach it",
  story:
    "It's her handwriting on the tape, not a printed label. Inside is a broth she made the week before she went into hospital, for a day she must have known she might not be there for. You're standing in a cold room at 2 a.m. holding the last thing she ever made for you on purpose, and it is, of course, exactly enough for one bowl.",
};
