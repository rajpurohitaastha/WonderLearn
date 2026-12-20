
import React, { useState } from "react";
import PandaCharacter from "./PandaCharacter";
const stories = [
  {
    title: "The Little Brave Rabbit",
    category: "Adventure",
    emoji: "🐰",
    expression: "surprised",
    content:
      "Once upon a time, there was a little rabbit named Ruby. One day, Ruby heard a tiny bird crying in the forest. The bird had fallen from its nest. Ruby bravely climbed a small tree and helped the bird return home. The bird was very happy. Ruby learned that even small friends can do big things. The end!"
  },
  {
    title: "The Thirsty Crow",
    category: "Moral Story",
    emoji: "🐦",
    expression: "happy",
    content:
      "Once upon a time, a thirsty crow was searching for water. At last, it found a pot with a little water inside. The crow dropped small stones into the pot. Slowly, the water came up. The clever crow drank the water happily. The moral of the story is: where there is a will, there is a way. The end!"
  },
  {
    title: "The Sleepy Little Star",
    category: "Bedtime",
    emoji: "⭐",
    expression: "sleepy",
    content:
      "High up in the sky lived a little star named Twinkle. Every night, Twinkle shone brightly to make children smile. One night, Twinkle felt sleepy. The moon gave Twinkle a soft hug and sang a gentle lullaby. Twinkle closed its eyes and dreamed beautiful dreams. Good night, little friends!"
  }
];

function StoryWorld() {
  const [selectedStory, setSelectedStory] = useState(null);
  const [expression, setExpression] = useState("happy");
  const [speaking, setSpeaking] = useState(false);

  const speakStory = (story) => {
    if (!("speechSynthesis" in window)) {
      alert("Sorry! Your browser does not support voice narration.");
      return;
    }

    window.speechSynthesis.cancel();

    setSelectedStory(story);
    setExpression(story.expression);
    setSpeaking(true);

    const speech = new SpeechSynthesisUtterance(story.content);
    speech.lang = "en-IN";
    speech.rate = 0.85;
    speech.pitch = 1.2;

    speech.onend = () => {
      setSpeaking(false);
      setExpression("happy");
    };

    speech.onerror = () => {
      setSpeaking(false);
      setExpression("happy");
    };

    window.speechSynthesis.speak(speech);
  };

  const stopStory = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setExpression("happy");
  };

  const chooseStory = (story) => {
    stopStory();
    setSelectedStory(story);
    setExpression(story.expression);
  };

  const expressions = {
    happy: "😊",
    surprised: "😲",
    laughing: "😂",
    sleepy: "😴"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 p-4 md:p-8">

      <div className="mx-auto max-w-6xl">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-purple-800">
              📖 WonderLearn
            </h1>
            <p className="text-purple-600">
              Welcome to Panda's Story World!
            </p>
          </div>

          <button
            onClick={() => window.location.href = "/dashboard"}
            className="rounded-full bg-white px-5 py-3 font-bold text-purple-700 shadow hover:bg-purple-50"
          >
            ← Dashboard
          </button>
        </header>

        <main className="grid items-center gap-8 md:grid-cols-2">

          <section className="rounded-3xl bg-white p-6 text-center shadow-xl md:p-10">

           <div className="w-full max-w-sm mx-auto">
  <PandaCharacter
    expression={expression}
    speaking={speaking}
  />
</div>

            <div className="mb-4 inline-block rounded-full bg-yellow-100 px-5 py-2 text-2xl">
              {expressions[expression]}
              <span className="ml-2 text-lg font-bold text-purple-800">
                {expression === "happy" && "Happy Panda"}
                {expression === "surprised" && "Surprised Panda"}
                {expression === "laughing" && "Funny Panda"}
                {expression === "sleepy" && "Sleepy Panda"}
              </span>
            </div>

            <h2 className="text-3xl font-extrabold text-purple-800">
              Hi, Little Friend!
            </h2>

            <p className="mt-3 text-lg text-gray-600">
              I'm Panda! Let's explore magical stories together.
            </p>

            {speaking && (
              <p className="mt-4 animate-pulse font-bold text-green-600">
                🔊 Panda is telling your story...
              </p>
            )}

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
  onClick={() => {
    if (selectedStory) {
      speakStory(selectedStory);
    } else {
      alert("Please select a story first!");
    }
  }}
  className="rounded-full bg-purple-600 px-6 py-3 font-bold text-white shadow hover:bg-purple-700 transition"
>
  🔊 Tell Story
</button>

              <button
                onClick={stopStory}
                className="rounded-full bg-red-100 px-6 py-3 font-bold text-red-700 hover:bg-red-200"
              >
                ⏹ Stop
              </button>
            </div>

          </section>

          <section className="rounded-3xl bg-white p-6 shadow-xl md:p-8">

            <h2 className="mb-2 text-2xl font-extrabold text-purple-800">
              ✨ Choose Your Story
            </h2>

            <p className="mb-6 text-gray-500">
              Pick a story and let Panda read it to you!
            </p>

            <div className="space-y-4">
              {stories.map((story, index) => (
                <button
                  key={index}
                  onClick={() => chooseStory(story)}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition hover:scale-[1.02] ${
                    selectedStory?.title === story.title
                      ? "border-purple-500 bg-purple-50"
                      : "border-purple-100 bg-white hover:bg-purple-50"
                  }`}
                >
                  <span className="text-5xl">{story.emoji}</span>

                  <span>
                    <span className="block font-bold text-purple-800">
                      {story.title}
                    </span>
                    <span className="text-sm text-gray-500">
                      {story.category}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            {selectedStory && (
              <div className="mt-6 rounded-2xl bg-yellow-50 p-5">
                <h3 className="mb-3 text-xl font-bold text-orange-700">
                  📚 {selectedStory.title}
                </h3>

                <p className="leading-7 text-gray-700">
                  {selectedStory.content}
                </p>

                <button
                  onClick={() => speakStory(selectedStory)}
                  className="mt-4 rounded-full bg-orange-500 px-5 py-2 font-bold text-white hover:bg-orange-600"
                >
                  ▶ Listen Again
                </button>
              </div>
            )}

          </section>

        </main>

        <footer className="mt-8 text-center text-purple-700">
          <p className="font-semibold">
            🌈 Learn, Imagine and Grow with WonderLearn!
          </p>
        </footer>

      </div>
    </div>
  );
}

export default StoryWorld;
