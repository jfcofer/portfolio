---
title: Diapasón
label: The tuner I am building
description: An instrument tuner and metronome for Android, built by Juan Francisco Fernández around a single string.
sketches:
  note: Illustrations of the idea, not screenshots.
  captions:
    - At rest, a string trembles with the sound of the room.
    - A note bends it into a strobe. It drifts while you are sharp or flat.
    - In tune, everything stands still.
---

## Who it is for

Anyone with an instrument in their hands and a phone on the table. You should be able to read it from afar, without letting go of the strings.

## What was hard

A real string is not a clean tone. Its pitch wanders, it rings after you pluck it, and the room adds its own noise. Recordings of a real guitar, made on a real phone, showed problems that perfect test sounds had hidden.

## What I did

I wanted one object on the screen instead of a dial and a needle: a string that becomes the measuring instrument. The sound engine is written in Rust and the interface in Flutter. I work with AI coding agents. I make the decisions, play the guitar and judge the result on the phone.

It works offline, with no accounts and no tracking.

## Where it stands

In development, for Android first. It already reads a real guitar. It is not released yet.
