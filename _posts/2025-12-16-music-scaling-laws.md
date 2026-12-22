---
layout: post
title: "Scaling Laws for Symbolic Music Language Models"
date: 2025-12-16 00:00:00
description: training transformers and lstms on 3.7 billion tokens of sheet music to see if scaling laws hold outside of text
tags: scaling-laws transformers pytorch
categories: course-projects
---

For my Machine Learning class at NYU, I tested whether neural scaling laws (a language model's loss falling as a predictable power law as the model gets bigger) also hold for music.

I converted 178K MIDI files from the Lakh MIDI Dataset into ABC notation, a text format for sheet music, which produced a 3.7B-token corpus. I then trained 5 GPT-style transformers (0.8M–85M parameters) and 4 LSTMs from scratch.

The transformers followed a clean power law (R² = 0.999). The LSTMs were about 7.7x faster to train but leveled off at a higher loss. The largest transformers also ended up close together, which suggests better data and tokenization would help more than bigger models.

Check out the project on [GitHub](https://github.com/mdblanchette/CSGY6923-Project).
