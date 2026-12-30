// Edit the captions and dates below. Empty dates are hidden.
const STORY = [
  { key: "met", title: "The day we met", date: "", note: "This isn’t the first, but the second time I went back home with you." },
  { key: "firstChat", title: "Our first conversation", date: "", note: "One conversation, and now you’re the first person I want to tell when something funny happens." },
  { key: "official", title: "The day we became official", date: "20 June 2026", note: "Here’s to many more flowers together." },
  { key: "firstDate", title: "Our first date", date: "", note: "If I could go on that first date all over again, I’d still be nervous." },
  { key: "favourite", title: "My favourite memory with you", date: "", note: "Our first long trip together, and a memory I want to keep just the way it was." },
  { key: "sixMonths", title: "Six months later", date: "18 December 2026", note: "Six months together, but we celebrated two days earlier. I still haven’t settled on just one name for you." }
];

// The second line of each memory is the little message behind the picture.
const GALLERY = [
  { key: "memory01", caption: "Our first morning walk", note: "Our first brisk walk or morning walk, and I already love the memories we’re making together." },
  { key: "memory02", caption: "Our first picnic", note: "Our first picnic together, and one of my favourite kinds of perfect days." },
  { key: "memory03", caption: "Our first time golfing", note: "Our first time golfing together, and one I hope we keep laughing through again and again." },
  { key: "memory04", caption: "Dessert Run", note: "Our first dessert run, because ordinary dates are sweeter when they’re with you." },
  { key: "memory05", caption: "Earlier than everyone else", note: "Our first time going to class earlier than everyone else together, and somehow even that felt special with you." },
  { key: "memory06", caption: "Many more selfies together", note: "Here’s to many more selfies together, silly poses and all." },
  { key: "memory07", caption: "More photobooths together", note: "Here’s to more photobooths together, silly poses and all." },
  { key: "memory08", caption: "More parking dates together", note: "Here’s to more parking dates together, more late nights and one more picture every time." }
];

const NICKNAMES = [
  ["Baby", "Because you’ll always be my baby, no matter how old we get."],
  ["Sayang", "One simple word that carries so much of what I feel for you."],
  ["Manja", "My favourite version of you, especially when you want attention."],
  ["My Love", "Because loving you has become one of my favourite things to do."],
  ["My Everything", "Because somehow, you’ve become a little part of everything I do."],
  ["My Favourite Person", "When something good happens, you’re the first person I want to tell."],
  ["Kesayangan", "Ramai orang panggil awak Hanah. Saya panggil awak kesayangan saya."],
  ["My Pretty Girl", "Especially when you’re trying very hard not to smile at me."],
  ["Hanah", "The prettiest name belonging to my favourite person."]
];

const REASONS = [
  ["Your smile", "Sometimes I’m already thinking of the next silly thing to say just so I can see it again."],
  ["The way you understand me", "Even when my words come out all wrong, you give me time to try again."],
  ["How comfortable I feel around you", "I can be quiet, loud, sleepy or completely ridiculous with you."],
  ["Your little habits", "I catch myself smiling at the little things you probably don’t even realise you do."],
  ["The way you make ordinary days special", "Even a quick ‘dah makan?’ from you makes my day a little softer."],
  ["Being loved by you feels like home", "At the end of a long day, it’s still your voice I want to hear."]
];

// correct is the answer number, starting at 1. You can change all five questions.
const QUIZ = [
  { q: "When did we officially become us?", options: ["20 May 2026", "20 June 2026", "20 July 2026"], correct: 2, yes: "Of course you remember, sayang!", no: "It was 20 June 2026. My favourite date." },
  { q: "Which name could I call you today?", options: ["Baby", "Manja", "Both, and about a hundred more"], correct: 3, yes: "Exactly. Aiyoo, too many names already.", no: "True, but I couldn’t possibly pick just one!" },
  { q: "When did we turn six months old?", options: ["20 December 2026", "20 November 2026", "20 January 2027"], correct: 1, yes: "Six whole months of us!", no: "20 December 2026, baby. That’s why I made you this." },
  { q: "What was I hoping to see when you opened this?", options: ["A serious face", "Your smile", "A very confused look"], correct: 2, yes: "And there it is, hopefully.", no: "I was hoping to see that smile of yours." },
  { q: "When do we celebrate our first year together?", options: ["20 July 2027", "20 December 2027", "20 June 2027"], correct: 3, yes: "Save the date, my love.", no: "20 June 2027. I’m already looking forward to it." }
];

const LETTER = `Dear Hanah,

Or baby, or sayang, or manja… honestly, I have too many names for you at this point.

Can you believe it’s already been six months since 20 June 2026?

Six months of getting to know each other, laughing at the most random things, being clingy, having our little disagreements and learning how to love each other better.

I know sometimes I can be annoying, stubborn and difficult to understand. There are probably moments when I make you wonder what goes on inside my head. But one thing I hope you never have to question is how much I love you.

Thank you for choosing me, for being patient with me and for allowing me to be part of your life.

I love the little things about you. The way you talk, the way you get excited, the way you become manja and all those little things you probably don’t even realise I notice.

I don’t expect us to have a perfect relationship. I just hope that whenever things get difficult, we remember why we chose each other in the first place.

I want to grow with you, experience new things with you and create more memories that one day we can look back on together.

Six months down, and hopefully a lifetime more to go.

Happy six months, sayang.

I love you so much, Hanah. More than I could ever fit into this little website.

Always yours,
Adam ♡`;

const SECRET = `Hi sayang, you found my little secret.

I could’ve just sent you a long paragraph, but somehow that didn’t feel enough. So I made you an entire website instead.

I hope you’re smiling right now, because that was the whole point of making this.

I love you, my manja girl.

— Adam ♡`;
