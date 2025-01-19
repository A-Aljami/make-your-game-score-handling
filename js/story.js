const storyContent = {
  intro: {
    title: "The Ghost Invasion",
    text: "In a peaceful digital world, mysterious ghosts have invaded, consuming all the energy pellets that power our civilization. You are Pac-Man, our last hope. Your mission: collect the stolen energy pellets and use the power pellets to fight back against the ghost invaders. Can you save our world before it's too late?",
  },
  midway: {
    title: "A Turn of Events",
    text: "The ghosts are weakening! Your collection of energy pellets is disrupting their control over our world. But beware - they're becoming more aggressive as they sense their power slipping away. Keep going, you're our only hope!",
  },
  victory: {
    title: "Victory!",
    text: "You did it! The ghosts have been driven back, and our world's power has been restored. Thanks to your bravery, our digital realm is safe once again. You truly are a hero!",
  },
  defeat: {
    title: "Game Over",
    text: "Despite your valiant efforts, the ghosts have prevailed. Our world's energy remains in their ghostly grasp. But don't give up - every hero faces setbacks. Will you try again to save our world?",
  },
  lifeLost: {
    title: "Ouch!",
    text: (lives) =>
      `A ghost got you! But don't worry - you still have ${lives} ${
        lives === 1 ? "life" : "lives"
      } remaining. Stay determined and keep fighting!`,
  },
};

export function showStoryModal(type, lives) {
  const modal = document.getElementById("story-modal");
  const title = document.getElementById("story-title");
  const text = document.getElementById("story-text");
  const continueBtn = document.getElementById("story-continue");

  title.textContent = storyContent[type].title;
  text.textContent =
    type === "lifeLost"
      ? storyContent[type].text(lives)
      : storyContent[type].text;
  modal.classList.remove("hidden");

  return new Promise((resolve) => {
    continueBtn.onclick = () => {
      modal.classList.add("hidden");
      resolve();
    };
  });
}
