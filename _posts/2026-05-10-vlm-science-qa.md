---
layout: post
title: "Fine-Tuning a Vision-Language Model for Science QA"
date: 2026-05-10 00:00:00
description: fine-tuning a small vision-language model to answer multiple-choice science questions about diagrams
tags: fine-tuning qlora vision-language-models
categories: course-projects
---

For my Deep Learning class at NYU, a teammate and I competed in a Kaggle challenge to answer multiple-choice science questions about images like diagrams, charts and maps. We fine-tuned SmolVLM-500M with QLoRA on free-tier T4 GPUs, under a cap of 5M trainable parameters.

Our accuracy was stuck around 46% until we found that the loss was also being computed on the prompt, so the model was mostly learning to repeat the question. Masking the prompt tokens lifted validation accuracy to 61%. From there, one-variable ablations showed that higher-rank LoRA on only the attention layers, with a simple prompt, beat the more common setups (adding the MLP layers, DoRA, or extra metadata in the prompt).

Our final model scored 80.7% on the Kaggle leaderboard, against a 34.3% random baseline. Check out the code on [GitHub](https://github.com/agoluoglu/Pixels-to-Predictions).
