"use client";

import { createContext, useContext } from "react";

// True when the learner has already watched this card and has come back to it:
// the diagram is frozen in its finished state, so the narration must not replay
// from the beginning either.
export const InstantLesson = createContext(false);

export const useInstantLesson = () => useContext(InstantLesson);
