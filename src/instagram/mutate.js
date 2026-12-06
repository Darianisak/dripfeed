"use strict";

import { removeNodeCaller } from "../helpers/removeNodeCaller.js";

export const Targets = {
  DRAWER_REELS: 0,
  FEED_VIDEOS: 1,
};

export const Pages = {
  HOME: [Targets.DRAWER_REELS, Targets.FEED_VIDEOS],
};

function removeVideos() {
  const feedArticles = Array.from(
    document.querySelectorAll("article[data-interactable='|click|']"),
  );
  const activeVideoNode = feedArticles.find((article) =>
    article.querySelector(
      "article:not(.hidden) div[aria-label='Video player']",
    ),
  );

  if (activeVideoNode) {
    activeVideoNode.classList.add("hidden");
    activeVideoNode.hidden = true;
  }
}

export function operate(pageTargets) {
  if (!(pageTargets instanceof Array)) {
    throw new TypeError(
      `operate expected pageTargets to be Array, was '${typeof pageTargets}'`,
    );
  }

  pageTargets.forEach((target) => {
    switch (target) {
      case Targets.DRAWER_REELS:
        removeNodeCaller("a[href='/reels/']");
        break;

      case Targets.FEED_VIDEOS:
        removeVideos();
        break;

      default:
        throw new TypeError(`Unexpected target, '${target}', received.`);
    }
  });
}
